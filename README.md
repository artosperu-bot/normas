# Normas del catálogo maestro S-TECH

Repositorio normativo para definir cómo los agentes y Skills identifican, clasifican, enriquecen y auditan los productos de los distribuidores de S-TECH.

**Estado:** borrador de diseño v0.1.  
**Fecha de línea base:** 15-12-2026.  
**Producción:** no autorizada por estos documentos.

## Alcance

El catálogo de abastecimiento considera exclusivamente los distribuidores conectados:

- Deltron
- Compudiskett
- Intcomex
- Ingram
- Igarashi

No mezclar estos datos con publicaciones de marketplaces, canales de venta ni el inventario propio del ERP. Esas fuentes pueden tener procesos separados, pero no forman parte de este catálogo de ofertas mayoristas.

## Principio central

**Un producto maestro representa una variante comercial exacta. Cada distribuidor mantiene su propia oferta vinculada al producto maestro.**

Producto, oferta, precio y stock son entidades distintas. El stock cero no elimina la identidad del producto.

## Documentos

- [AGENTS.md](AGENTS.md): instrucciones obligatorias para agentes.
- [Propuesta de catálogo maestro v0.1](docs/PROPUESTA_CATALOGO_MAESTRO_V0.1.md): modelo, identidad, variantes, taxonomía y flujo.
- [Auditoría de la base de datos](docs/AUDITORIA_DB_2026-12-15.md): fotografía de los datos consultados en PC020.
- [Skills previstas](skills/README.md): responsabilidades que se convertirán en Skills.

## Regla de cambios

Los documentos de este repositorio son la norma. Los agentes pueden proponer cambios, pero no modificar la base de datos ni publicar cambios comerciales por iniciativa propia. Toda escritura requiere diseño aprobado, pruebas en réplica/staging y autorización expresa.
