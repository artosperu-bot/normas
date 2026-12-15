# Normas del catálogo maestro S-TECH

Repositorio normativo central para los agentes, Skills y procesos de catálogo y abastecimiento de S-TECH.

**Versión documental:** 1.0-draft  
**Línea base de datos:** DB_DISTRIBUIDORES en PC020, consulta de solo lectura del 15-12-2026.  
**Estado operativo:** SOLO LECTURA / DRY-RUN. No se autorizan cambios en producción.

## Alcance

Solo los distribuidores conectados:
- Deltron
- Compudiskett
- Intcomex
- Ingram
- Igarashi

No mezclar marketplaces, canales de venta, inventario propio del ERP, facturación ni precios finales de la tienda.

## Principio central

**Un producto maestro representa una variante comercial exacta. Cada distribuidor conserva su oferta y sus códigos. Precio, stock, ubicación, evidencia e imágenes son dimensiones separadas y trazables.**

El stock cero no elimina identidad. El nombre parecido no demuestra equivalencia. La falta de evidencia no se interpreta como coincidencia.

## Lectura obligatoria para agentes

1. [AGENTS.md](AGENTS.md)
2. [Especificación funcional integral](docs/ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md)
3. [Modelo actual y brechas](docs/ARQUITECTURA_DATOS_ACTUAL_Y_BRECHAS.md)
4. [Seguridad, privacidad y operación](docs/SEGURIDAD_PRIVACIDAD_Y_OPERACION.md)
5. Skill especializada indicada en [agents/manifest.json](agents/manifest.json)

## Documentación normativa

- [Identidad, variantes y duplicados](docs/IDENTIDAD_VARIANTES_Y_DUPLICADOS.md)
- [Taxonomía y atributos v1.0](docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md)
- [Ofertas, stock, precios y abastecimiento](docs/OFERTAS_STOCK_PRECIOS_Y_ABASTECIMIENTO.md)
- [Fuentes, evidencia, imágenes y SEO](docs/FUENTES_EVIDENCIA_IMAGENES_Y_SEO.md)
- [Arquitectura de agentes y Skills](docs/ARQUITECTURA_AGENTES_SKILLS.md)
- [QA, gobernanza y plan](docs/QA_GOBERNANZA_Y_PLAN.md)
- [Filtros inteligentes por categoría](docs/PLAN_FILTROS_INTELIGENTES.md)
- [Arquitectura API y consumo web](docs/ARQUITECTURA_API_Y_CONSUMO_WEB.md)
- [Decisiones base v1.0](docs/DECISIONES_BASE_V1.0.md)
- [Auditoría DB 15-12-2026](docs/AUDITORIA_DB_2026-12-15.md)

## Contratos para agentes

- [Taxonomía JSON](data/taxonomy_v1.json)
- [Mapeo de categorías de origen](data/source_category_map_v1.json)
- [Diccionario de atributos](data/attribute_dictionary_v1.json)
- [Alias candidatos de marcas](data/brand_aliases_v1.json)
- [Perfiles de filtros por subcategoría](data/filter_profiles_v1.json)
- [Reglas de identidad](data/identity_rules_v1.json)
- [Reglas de stock y precio](data/stock_price_rules_v1.json)
- [Política de imágenes](data/image_policy_v1.json)
- [Esquema de decisiones](schemas/agent-decision.schema.json)
- [Esquema de atributos](schemas/attribute-value.schema.json)
- [Esquema de producto maestro](schemas/product-master.schema.json)
- [Esquema de oferta de distribuidor](schemas/supplier-offer.schema.json)
- [Esquema de observación de stock](schemas/stock-observation.schema.json)
- [Esquema de observación de precio](schemas/price-observation.schema.json)
- [Esquema de evidencia](schemas/source-evidence.schema.json)
- [Esquema de imagen](schemas/image-asset.schema.json)
- [Ejemplo de salida](examples/agent-decision-example.json)
- [Manifiesto de agentes](agents/manifest.json)

## Skills

- catalog-orchestrator
- product-identity
- variant-validation
- category-taxonomy
- manufacturer-research
- technical-specs
- official-images
- stock-price-integrity
- catalog-qa

Ver [skills/README.md](skills/README.md).

## Seguridad y cambios

Los documentos del repositorio definen reglas; no activan automáticamente agentes. Cada runtime debe cargar AGENTS.md y su SKILL.md. Toda ejecución inicial es dry-run. Cualquier escritura requiere diseño físico, réplica/staging, pruebas, respaldo, plan de reversión y autorización expresa.

Los cambios de normas deben versionarse, explicar impacto y actualizar contratos y pruebas.