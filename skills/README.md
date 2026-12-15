# Skills previstas para agentes

Las Skills se crearán después de validar la propuesta funcional de catálogo maestro. Esta lista no activa agentes ni autoriza escrituras.

## Skills previstas

1. **product-identity** — identificar fabricante y Part Number; encontrar ofertas equivalentes sin fusionar variantes.
2. **variant-validation** — comparar atributos críticos, GTIN, región, color, capacidad, revisión y presentación.
3. **category-taxonomy** — asignar categoría, subcategoría y tipo de artículo de S-TECH.
4. **manufacturer-research** — consultar páginas y documentación oficial del fabricante.
5. **technical-specs** — extraer atributos técnicos con fuente por campo.
6. **official-images** — localizar y validar imágenes oficiales del modelo exacto.
7. **catalog-qa** — auditar duplicados, conflictos, campos faltantes y trazabilidad.
8. **stock-price-integrity** — revisar observaciones comerciales sin alterar identidad ni inventar disponibilidad.

## Contrato común de una Skill

Cada SKILL.md deberá definir:

- nombre y descripción de activación;
- alcance y exclusiones;
- entradas y fuentes autorizadas;
- procedimiento paso a paso;
- reglas de identidad y evidencia;
- criterios de decisión;
- formato de salida estructurado;
- casos de conflicto y escalamiento;
- prohibiciones de escritura.

Todas las Skills deben obedecer AGENTS.md y docs/PROPUESTA_CATALOGO_MAESTRO_V0.1.md.
