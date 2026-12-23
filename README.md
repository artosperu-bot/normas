# S-TECH — Normas de investigación de productos

**Versión operativa 2.0 | 23/12/2026.** Investigación de atributos e imágenes con destino al catálogo técnico SQL existente.

## Empezar
- [AGENTS.md](AGENTS.md): reglas obligatorias.
- [Flujo directo a SQL](docs/INVESTIGACION_SQL_DIRECTA_V2.0.md): procedimiento, controles y verificación.
- [Fuentes masivas por marca y multimarca](docs/FUENTES_MASIVAS_MULTIMARCA.md): rutas reutilizables.
- [Investigador](skills/manufacturer-research/SKILL.md) · [Imágenes oficiales](skills/official-images/SKILL.md) · [Verificador puntual](skills/verify-product-info/SKILL.md).
- [Manifiesto](agents/manifest.json): investigador y verificador opcional.

**Flujo:** pendientes SQL → banco local → fuente masiva → validar PN/variante → consumidor autorizado → comprobar escritura SQL. Nada de documentos o JSON repetidos por producto; únicamente transporte compatible cuando el runtime lo requiera.

Se mantienen las reglas de [elegibilidad](docs/ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md), [identidad](docs/IDENTIDAD_VARIANTES_Y_DUPLICADOS.md) y [seguridad](docs/SEGURIDAD_PRIVACIDAD_Y_OPERACION.md). El Excel de fuentes es un índice externo, no el catálogo ni una barrera para reutilizar información local autorizada.

Los contratos v1.x y sus schemas se conservan para runtimes anteriores. El nuevo flujo exige comprobar la interfaz real del consumidor y sus permisos; este repositorio no despliega el motor ni habilita acceso SQL por sí mismo. No cambia precios, stock, imágenes públicas ni publicaciones.

El manifiesto conserva los campos de v1.5 para consumidores legacy y agrega `operating_policy` v2.0. Los runtimes que lo soportan usan esa política; no se cambian los IDs de agentes, schemas ni contratos existentes.
