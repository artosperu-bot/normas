function taskKey(r) {
 if(!r || typeof r.request_id!=="string" || !r.request_id.trim() || typeof r.brand!=="string" || !r.brand.trim()) throw Error("INVALID_REQUEST");
 const norm=s=>s.normalize("NFC").trim().toUpperCase();
 // Only trusted, confirmed upstream master identity may share work. Never infer by stripped PN.
 if(r.identity_confirmed===true && typeof r.master_id==="string" && r.master_id.trim() && typeof r.part_number==="string" && r.part_number.trim())
  return JSON.stringify(["master",r.master_id,norm(r.brand),norm(r.part_number),r.variant_signature??null]);
 return JSON.stringify(["request",r.request_id]);
}

function plan(r,state,sourceReady) {
 const key=taskKey(r);
 if(sourceReady!==true) return {action:"BLOCKED",key,reason:"SOURCE_FILE_MISSING_OR_INVALID"};
 if(!state) return {action:"INVESTIGATE",key,agent:"manufacturer_research"};
 if(state.key!==key) throw Error("STATE_KEY_MISMATCH");
 if(["INVESTIGATING","VERIFYING"].includes(state.phase)) return {action:"JOIN_EXISTING",key};
 if(state.phase==="REVIEW") {
  const triggers=new Set(["explicit_conflict","uncertain_critical_field","ambiguous_image","requested_sample"]);
  const fields=Array.isArray(state.review_fields)?[...new Set(state.review_fields.filter(f=>typeof f==="string"&&f.trim()))]:[];
  if(state.verifier_used===false && triggers.has(state.trigger) && fields.length) return {action:"VERIFY",key,agent:"verify_product_info",fields};
  return {action:"RETURN_PARTIAL",key,reason:"NO_FURTHER_AGENT"};
 }
 if(["COMPLETE","PARTIAL","NOT_FOUND","BLOCKED","UNRESOLVED"].includes(state.phase)) {
  // Fields already looked up, including missing fields, are not automatically retried.
  const asked=Array.isArray(r.fields)?r.fields:[], attempted=new Set(state.attempted_fields||[]);
  const newFields=asked.filter(f=>!attempted.has(f));
  if(newFields.length && r.allow_reopen===true) return {action:"INVESTIGATE_MISSING_ONLY",key,agent:"manufacturer_research",fields:[...new Set(newFields)]};
  if(r.allow_reopen===true && ["new_evidence","expired_evidence","source_revision"].includes(r.reopen_reason)) return {action:"INVESTIGATE_TARGETED",key,agent:"manufacturer_research",fields:[...new Set(asked)]};
  return {action:state.phase==="COMPLETE"?"REUSE":"RETURN_STORED",key};
 }
 throw Error("UNKNOWN_PHASE");
}

function gtinValid(v) {
 if(typeof v!=="string" || !/^(?:[0-9]{8}|[0-9]{12}|[0-9]{13}|[0-9]{14})$/.test(v)) return false;
 let sum=0; for(let i=v.length-2,w=3;i>=0;i--,w=4-w)sum+=Number(v[i])*w;
 return (10-sum%10)%10===Number(v.at(-1));
}

function validatePatch(p,expected) {
 if(!p||p.request_id!==expected.request_id||p.result_revision!==expected.result_revision||p.writes_performed!==false||!Array.isArray(p.checks)||!p.checks.length) throw Error("INVALID_PATCH");
 const allowed=new Set(expected.fields),seen=new Set();
 for(const c of p.checks){
  if(!allowed.has(c.field)||seen.has(c.field)||!["CONFIRMED","CORRECTED","UNRESOLVED"].includes(c.status)||typeof c.reason!=="string"||!c.reason.trim()) throw Error("INVALID_FIELD_CHECK");
  seen.add(c.field);
  if(c.status==="CORRECTED"&&(!Object.hasOwn(c,"value")||!Array.isArray(c.source_ids)||!c.source_ids.length))throw Error("UNSUPPORTED_CORRECTION");
  if(c.status!=="CORRECTED"&&Object.hasOwn(c,"value"))throw Error("UNREQUESTED_MUTATION");
 }
 if(seen.size!==allowed.size)throw Error("MISSING_FIELD_CHECK");
 return true;
}
export { taskKey, plan, gtinValid, validatePatch };
