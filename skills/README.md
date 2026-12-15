# Skills del catálogo S-TECH

Todas las Skills obedecen AGENTS.md y docs/ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md. El contrato de salida está en schemas/agent-decision.schema.json.

## Skills implementadas en el repositorio

| Skill | Archivo | Uso |
|---|---|---|
| Coordinador | [catalog-orchestrator](catalog-orchestrator/SKILL.md) | Distribuye lotes, dependencias y controla cobertura |
| Identidad | [product-identity](product-identity/SKILL.md) | Fabricante, PN, GTIN y candidatos de maestro |
| Variantes | [variant-validation](variant-validation/SKILL.md) | RAM, capacidad, color, región, revisión, pack y configuración |
| Taxonomía | [category-taxonomy](category-taxonomy/SKILL.md) | Categoría, subcategoría y tipo de artículo |
| Fabricante | [manufacturer-research](manufacturer-research/SKILL.md) | Evidencia oficial por modelo y campo |
| Especificaciones | [technical-specs](technical-specs/SKILL.md) | Extracción tipada, normalización y limpieza |
| Imágenes | [official-images](official-images/SKILL.md) | Galerías oficiales de la variante exacta |
| Integridad comercial | [stock-price-integrity](stock-price-integrity/SKILL.md) | Stock, ubicación, frescura, precio e impuestos |
| QA | [catalog-qa](catalog-qa/SKILL.md) | Duplicados, conflictos, cobertura y aceptación |

## Reglas

- Leer la Skill completa; el nombre no basta.
- Usar solo el alcance y herramientas autorizadas.
- No aceptar como oficial una fuente del distribuidor.
- No usar marketplace para imágenes.
- No convertir stock desconocido en cero.
- No escribir producción.
- Registrar skill_version y run_id.

## Activación

La existencia de SKILL.md en GitHub no conecta automáticamente una Skill a un agente. Cada runtime debe leer AGENTS.md, consultar agents/manifest.json y cargar el archivo SKILL.md asignado. Verificar este comportamiento antes de ejecutar lotes masivos.