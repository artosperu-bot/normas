import { taskKey, plan, gtinValid, validatePatch } from "../orchestration/reference.mjs";
const tests=[];
function check(name,fn){try{if(fn()!==true)throw Error("false");tests.push({name,pass:true})}catch(e){tests.push({name,pass:false,error:String(e)})}}

function rejects(fn){try{fn();return false}catch{return true}}

function runTests(){
 const r={request_id:"A",brand:"KINGSTON",part_number:"KCP556SS8-16",master_id:"M1",identity_confirmed:true,variant_signature:"16GB DDR5",fields:["attributes","identifiers","images"]};
 const key=taskKey(r);const state=(phase,x={})=>({key,phase,...x});
 check("1: cinco distribuidores comparten clave confirmada",()=>["DELTRON","INGRAM","INTCOMEX","IGARASHI","COMPUDISKETT"].every((provider,i)=>taskKey({...r,provider,request_id:String(i)})===key));
 check("1: sin maestro confirmado no fusionar",()=>taskKey({...r,identity_confirmed:false})!==taskKey({...r,identity_confirmed:false,request_id:"B"}));
 check("1: conservar sufijo PN",()=>taskKey({...r,part_number:"KCP556SS8-16-B"})!==key);
 check("1: variante distinta no fusionar",()=>taskKey({...r,variant_signature:"32GB DDR5"})!==key);
 check("1: Excel ausente bloquea",()=>plan(r,null,false).action==="BLOCKED");
 check("1: nuevo trabajo investigador",()=>plan(r,null,true).agent==="manufacturer_research");
 check("1: tarea activa se comparte",()=>plan(r,state("INVESTIGATING"),true).action==="JOIN_EXISTING");
 check("1: caché completa reutilizada",()=>plan(r,state("COMPLETE",{attempted_fields:r.fields}),true).action==="REUSE");
 check("1: parcial no repite faltantes",()=>plan(r,state("PARTIAL",{attempted_fields:r.fields}),true).action==="RETURN_STORED");
 check("1: conflicto específico activa verificador",()=>plan(r,state("REVIEW",{verifier_used:false,trigger:"explicit_conflict",review_fields:["identifiers"]}),true).fields.join()==="identifiers");
 check("1: sin tercer agente",()=>plan(r,state("REVIEW",{verifier_used:true,trigger:"explicit_conflict",review_fields:["identifiers"]}),true).action==="RETURN_PARTIAL");
 check("1: verificación en curso se comparte",()=>plan(r,state("VERIFYING"),true).action==="JOIN_EXISTING");
 check("2: muestra sin campos no activa verificador",()=>plan(r,state("REVIEW",{verifier_used:false,trigger:"requested_sample",review_fields:[]}),true).action==="RETURN_PARTIAL");
 check("2: faltante normal no activa verificador",()=>plan(r,state("REVIEW",{verifier_used:false,trigger:"missing_normal",review_fields:["identifiers"]}),true).action==="RETURN_PARTIAL");
 check("2: nuevo campo autorizado solo ese campo",()=>plan({...r,fields:[...r.fields,"weight"],allow_reopen:true},state("PARTIAL",{attempted_fields:r.fields}),true).fields.join()==="weight");
 check("2: nuevo campo sin autorización no abre",()=>plan({...r,fields:[...r.fields,"weight"]},state("PARTIAL",{attempted_fields:r.fields}),true).action==="RETURN_STORED");
 check("2: cambio stock/precio no altera clave",()=>taskKey({...r,stock:0,price:100})===key);
 check("2: rechazo de estado ajeno",()=>rejects(()=>plan(r,{key:"other",phase:"COMPLETE"},true)));
 check("2: GTIN válido con cero inicial",()=>gtinValid("036000291452"));
 check("2: GTIN inválido",()=>!gtinValid("036000291453")&&!gtinValid(36000291452));
 const exp={request_id:"A",result_revision:"rev1",fields:["identifiers"]};
 const patch={request_id:"A",result_revision:"rev1",writes_performed:false,checks:[{field:"identifiers",status:"CONFIRMED",reason:"evidencia existente",source_ids:["s1"]}]};
 check("2: parche puntual válido",()=>validatePatch(patch,exp));
 check("2: rechazo revisión obsoleta",()=>rejects(()=>validatePatch({...patch,result_revision:"rev0"},exp)));
 check("2: rechazo campos no asignados",()=>rejects(()=>validatePatch({...patch,checks:[...patch.checks,{field:"images",status:"CONFIRMED",reason:"extra"}]},exp)));
 check("2: rechazo corrección sin evidencia",()=>rejects(()=>validatePatch({...patch,checks:[{field:"identifiers",status:"CORRECTED",reason:"sin fuente",value:"x"}]},exp)));
 check("2: rechazo escritura",()=>rejects(()=>validatePatch({...patch,writes_performed:true},exp)));
 check("2: caso sin resolver termina",()=>plan(r,state("UNRESOLVED",{attempted_fields:r.fields,verifier_used:true}),true).action==="RETURN_STORED");
}
runTests(); console.log(JSON.stringify(tests,null,2)); if(tests.some(t=>!t.pass))process.exitCode=1;
