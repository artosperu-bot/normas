# Auditoría de DB_DISTRIBUIDORES — 15/12/2026

Consulta de solo lectura ejecutada en PC020 sobre la base DB_DISTRIBUIDORES. Los números son una fotografía de la base en la fecha indicada; pueden cambiar con los ciclos de los proveedores.

## 1. Registros activos

| Distribuidor | Ofertas activas |
|---|---:|
| Deltron | 4,181 |
| Compudiskett | 3,928 |
| Intcomex | 3,357 |
| Ingram | 1,376 |
| Igarashi | 634 |
| **Total** | **13,476** |

Los 13,476 son registros/ofertas de distribuidores, no productos maestros únicos.

## 2. Estado del maestro actual

| Indicador | Cantidad |
|---|---:|
| Productos maestros existentes | 655 |
| Productos maestros activos | 655 |
| Ofertas activas vinculadas | 1,441 |
| Maestros con al menos una oferta vinculada | 655 |
| Ofertas activas sin vincular en tablas dbo | 10,659 |
| Ofertas activas de Ingram sin vinculación directa | 1,376 |
| **Ofertas activas sin vincular en total** | **12,035** |

Los estados VALIDADO_DETALLE y VALIDADO_FILA describen la validación de una fila/oferta. No garantizan que dos ofertas de distribuidores distintos representen la misma variante.

## 3. Calidad de marcas y categorías

- 161 cadenas de marca originales distintas.
- 61 categorías originales distintas.
- 3,473 ofertas activas sin categoría asignada.

Las marcas originales incluyen alias, familias y etiquetas que deben revisarse. Ejemplos: HP, HEWLETT PACKARD, HP COMERCIAL, Lenovo - IDEA, Lenovo - THINKPAD, Logitech G, Logitech VC, ADATA TECHNOLOGY, A-DATA y TEAM GROUP.

No unificar cadenas solo por similitud textual.

### Categorías de origen con más registros

| Categoría original | Registros |
|---|---:|
| Sin categoría | 3,473 |
| Almacenamiento | 1,139 |
| Componentes | 1,105 |
| Computadoras | 873 |
| Redes | 790 |
| Monitores | 681 |
| Impresión | 561 |
| Repuestos | 459 |
| Accesorios de cómputo | 417 |
| Audio y Video | 399 |
| Vigilancia de Video | 364 |
| Celulares | 338 |
| Accesorios | 336 |
| Consumibles y Media | 313 |
| Accesorios Gaming | 253 |

Son categorías originales de los proveedores; no representan todavía la taxonomía normalizada S-TECH.

## 4. Marcas con más registros (texto original)

| Marca original | Registros |
|---|---:|
| ASUS | 859 |
| MI | 837 |
| HP | 703 |
| EPSON | 608 |
| LENOVO | 537 |
| GIGABYTE | 536 |
| TP-LINK | 519 |
| TEROS | 483 |
| KINGSTON | 411 |
| HEWLETT PACKARD | 367 |
| HIKVISION | 362 |
| SAMSUNG | 313 |
| MSI | 284 |
| ADVANCE | 275 |
| LOGITECH | 257 |
| BROTHER | 240 |
| KLIP XTREME | 220 |
| XTECH | 211 |
| HPE | 187 |
| LG | 183 |

El conteo es por cadena original de marca. Por ejemplo, HP y HEWLETT PACKARD aparecen separados; la normalización se debe auditar.

## 5. Ejemplos de productos reales encontrados

| Área | Producto | Part Number |
|---|---|---|
| Laptops | HP 15-fd0257la | B9TX5LA#ABM |
| Computadoras | ASUS NUC 15 Pro | 90AR00Q2-M00270 |
| Laptops | Dynabook Satellite Pro C40-K | SATELLITE PRO C40-K |
| Almacenamiento | Acer SSD SA100 480 GB | BL.9BWWA.103 |
| Almacenamiento | Acer FA100 512 GB NVMe | BL.9BWWA.119 |
| Almacenamiento | ADATA SU650 1 TB | ASU650SS-1TT-R |
| Componentes | AMD Ryzen 3 3200G | YD3200C5M4MFH |
| Componentes | Gigabyte B550M DS3H AC R2 | B550M DS3H AC R2 |
| Impresión | Epson EcoTank L5590 | C11CK57301 |
| Escáneres | Epson WorkForce DS-870 | B11B250201 |
| Monitores | ASUS ProArt PA27JCV | PA27JCV |
| Redes | ASUS RT-AX52 | RT-AX52 |
| Energía | UPS Omega 650 VA | 461652 |
| Seguridad | Axis IP Intercom Station | 01353-001 |
| Móviles | iPhone 15 Black 128 GB | MTP03BE/A |

Los ejemplos ilustran variedad y calidad de los datos; no constituyen una confirmación de stock vigente.

## 6. Hallazgos que requieren atención

### Marca incompatible dentro de un vínculo existente

El maestro ID 1 está registrado como ASUS PRIME H610M-F D4 R2.0. Una oferta vinculada de Compudiskett conserva la misma cadena de Part Number, pero informa la marca INTEL y no presenta EAN/UPC en ese registro. El nombre contiene ASUS, pero eso no basta para cerrar el caso automáticamente.

**Acción propuesta:** marcar el vínculo para revisión de identidad y fabricante. No corregirlo mediante una actualización masiva sin evidencia.

### Múltiples ofertas del mismo proveedor

Se encontraron 37 pares producto maestro/proveedor con más de una oferta vinculada; el máximo observado es 3 ofertas para un mismo maestro y proveedor.

**Acción propuesta:** revisar códigos repetidos, promociones, bundles y registros duplicados antes de sumar existencias.

### Part Number inválido o ausente

Se observan registros con Part Number vacío o valores que son etiquetas, por ejemplo “Marca:”. No deben usarse como identificador de fabricante.

## 7. Observaciones de stock

Ofertas con stock positivo observado en las últimas 24 horas:

| Distribuidor | Ofertas con stock positivo |
|---|---:|
| Compudiskett | 729 |
| Deltron | 1,305 |
| Igarashi | 433 |
| Ingram | 677 |
| Intcomex | 1,658 |
| **Total** | **4,802** |

La captura puede ser exacta o por umbral. En las tablas consultadas, 372 registros de Compudiskett y 841 de Deltron tenían marca de stock por umbral dentro de esa ventana. No tratar un umbral como cantidad exacta.

Última observación registrada en cada tabla de stock:

- Compudiskett: 10:29:30
- Deltron: 10:09:54
- Igarashi: 10:11:42
- Ingram: 10:47:09
- Intcomex: 10:49:43

Las observaciones no tienen que ser simultáneas. La disponibilidad debe mostrar su fecha y frescura.

## 8. Estructura física observada

- PRD_PRODUCTO_MAESTRO contiene identidad básica: Part Number, EAN, UPC, marca y nombre.
- PRD_PRODUCTO_DISTRIBUIDOR contiene la oferta de cuatro distribuidores, su identidad de fila, atributos y vínculo opcional al maestro.
- Ingram mantiene sus productos en ingram.PRODUCTO, sin producto_maestro_id directo en la tabla revisada.
- Stock y precios están separados del producto maestro.
- Ingram mantiene tablas propias para stock y precio, incluidas ingram.STOCK_ACTUAL e ingram.PRECIO_ACTUAL.

El modelo actual requiere una capa de taxonomía, atributos, evidencias, imágenes y auditoría para llegar al catálogo maestro enriquecido deseado.

## 9. Alcance de esta auditoría

Consulta de lectura. No se insertaron, actualizaron ni eliminaron productos, vínculos, precios, stock ni estructuras.


## 10. Ampliación de auditoría de estructura — consulta posterior del mismo día

Se revisaron también las columnas de las tablas de identidad, evidencia, imágenes, clasificación y enriquecimiento.

### Tablas y brechas confirmadas

- PRD_PRODUCTO_MAESTRO contiene identidad básica, sin categoría/subcategoría ni atributos técnicos normalizados.
- PRD_PRODUCTO_DISTRIBUIDOR conserva categoría/subcategoría, familia_id, producto_maestro_id, atributos_json y estados de identidad.
- ingram.PRODUCTO conserva clasificación, confianza y motivo, pero no tiene producto_maestro_id en la estructura revisada.
- PRD_IDENTIFICADOR está asociado a la oferta, no directamente al maestro.
- PRD_PRODUCTO_FUENTE_VALIDACION está asociado a la oferta.
- PRD_DELTRON_IMAGEN y PRD_LENOVO_PSREF_IMAGEN son registros multimedia específicos por origen, no una biblioteca universal del maestro.
- ENR_PRODUCTO_TAREA también está asociado a producto_distribuidor_id.
- PRC_PRECIO_ACTUAL e INV_STOCK_ACTUAL separan precio y stock en dbo; Ingram conserva sus tablas propias.

### Conteos complementarios

- PRD_PRODUCTO_CONTROL: 74 controles activos; 2 con producto_maestro_id y 74 con producto_distribuidor_id. Su semántica debe revisarse antes de reutilizarla.
- PRD_PRODUCTO_FUENTE_VALIDACION: 399 registros revisados, todos DELTRON, es_oficial=0 y estado_consulta=OK. No constituyen evidencia oficial del fabricante.
- PRD_DELTRON_IMAGEN: 1,305 registros de imagen; los grupos consultados reportan calidad MEDIA y formatos JPEG/PNG.
- PRD_LENOVO_PSREF_IMAGEN: 1,486 registros; 1,441 AVIF, 36 JPEG y 9 WEBP.
- PRD_IDENTIFICADOR: 12,372 registros PART_NUMBER validados en 12,025 ofertas; 7,131 MINI_CODIGO validados en 7,114 ofertas; 55 MINI_CODIGO no validados; 260 EAN validados y 208 UPC validados.
- Clasificación Ingram: 492 OK, 269 OK_INFERIDO y 615 sin estado/categoría.

### Limpieza de atributos

La inspección de atributos_json encontró que el bloque especificaciones mezcla datos técnicos con:
- ubicación de almacenes;
- mensajes de stock y disponibilidad;
- textos de interfaz/formularios;
- datos de contacto.

No deben convertirse en atributos técnicos, filtros, descripciones ni SEO. Los datos personales deben filtrarse de toda salida de agente.

### Código existente

- web_supply_identity.py resuelve ofertas de distribuidores para productos del canal WEB_STECH; no es por sí solo el motor universal del catálogo maestro.
- web_supply_variants.py realiza extracción conservadora de ciertos atributos; debe ampliarse por taxonomía.
- product_tax.py contiene lógica tributaria específica, incluida una regla acotada para Ingram. Debe preservarse y probarse.

Esta ampliación fue de lectura. No se modificaron tablas, registros, precios, stock, imágenes ni vínculos.
