# Registro de agentes S-TECH

El manifiesto agents/manifest.json define los roles previstos y la Skill que debe cargar cada uno.

## Requisito de activación

El repositorio no activa agentes por sí solo. Cada entorno de ejecución debe tener acceso a este repositorio y cargar:
1. AGENTS.md;
2. la especificación funcional;
3. la norma de dominio;
4. el SKILL.md asignado en manifest.json.

Antes de automatizar, probar que cada agente puede leer las normas, devolver el contrato schemas/agent-decision.schema.json y respetar dry-run.

## Regla de ejecución

Todos los roles se mantienen en solo lectura/dry-run hasta que el usuario apruebe un plan específico. El coordinador no puede elevar permisos por su cuenta.
