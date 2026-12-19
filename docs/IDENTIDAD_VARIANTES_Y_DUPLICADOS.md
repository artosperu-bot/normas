# Identidad, variantes y duplicados

## 1. Unidad de identidad

El maestro representa una unidad de venta identificable por fabricante y configuración exacta. No es:
- una categoría;
- una marca;
- una familia comercial;
- una oferta de distribuidor;
- una publicación de canal;
- un grupo de productos similares.

## 2. Identificadores y normalización

Guardar siempre:
- raw_value: valor tal como llegó;
- normalized_value: normalización conservadora;
- comparison_key: clave auxiliar de búsqueda;
- type: PART_NUMBER, GTIN, EAN, UPC, MODEL, SUPPLIER_CODE, MINI_CODE, FAMILY_CODE;
- issuer/owner: fabricante, distribuidor o sistema interno;
- validation_status;
- source/evidence;
- observed_at.

### Part Number

- Convertir a mayúsculas para comparación sin alterar el raw.
- Normalizar Unicode y espacios duplicados.
- Preservar guiones, barras, puntos, #, sufijos y letras finales en la identidad normalizada.
- Crear una clave compacta auxiliar para encontrar candidatos, no para aprobar equivalencias.
- No quitar sufijos regionales como #ABM o #AC3.
- No asumir que dos PN parecidos o con un guion distinto son equivalentes.
- Los códigos de distribuidor se guardan en supplier_code, no en manufacturer_part_number.

### GTIN

Aceptar solo longitudes estándar 8, 12, 13 o 14, dígitos ASCII y checksum válido. Conservar valor original y representación normalizada GTIN-14. Los ceros iniciales son significativos para conservar el valor fuente. Un GTIN inválido no se utiliza como ancla.

### Marcas

Mantener brand_raw, brand_canonical y brand_alias_id. El alias debe estar aprobado, tener fuente y fecha. No unir HPE con HP. No transformar una marca de componente en marca del fabricante del equipo. Si el distribuidor pone "Intel" en una placa ASUS, conservar el dato bruto y marcar conflicto para revisión.

## 3. Reglas de coincidencia

### Nivel A: confirmación fuerte

- GTIN validado idéntico;
- fabricante compatible;
- variante no contradictoria;
- identificador no ambiguo en ese proveedor;
- evidencia verificable.

O:
- marca canónica y Part Number de fabricante exactos;
- el Part Number es único en el contexto;
- atributos críticos no contradicen;
- no hay duplicidad de códigos ni conflicto de fabricante.

### Nivel B: candidato

- coincidencia de Part Number después de normalización de formato;
- código/modelo de familia coincidente;
- nombre y especificaciones altamente similares;
- falta GTIN o fuente oficial que cierre la variante.

Nunca auto-vincular por este nivel solamente.

### Nivel C: no vincular / conflicto

- GTIN diferentes y ambos válidos sin explicación;
- fabricante incompatible;
- capacidad, color, revisión, región, idioma o configuración incompatible;
- Part Number ambiguo o reutilizado;
- pack/bundle diferente;
- producto nuevo frente a reacondicionado;
- producto individual frente a pack;
- accesorio compatible con modelo confundido con el propio equipo.

## 4. Atributos de variante críticos por clase

| Clase | Diferencias que exigen maestros distintos o revisión |
|---|---|
| Laptop/desktop | Part Number de configuración, CPU, RAM instalada, almacenamiento, pantalla, GPU, región/teclado, condición |
| Tablet/móvil | Part Number regional, RAM/ROM, color, conectividad, región y SIM |
| RAM | capacidad por módulo/kit, DDR, DIMM/SODIMM, velocidad, ECC/registered, latencia |
| SSD/HDD | capacidad, interfaz, formato, familia/modelo y presentación |
| GPU | modelo de GPU, VRAM, modelo de tarjeta, revisión/OC cuando cambie SKU |
| Placa madre | socket, chipset, formato, DDR, revisión y conectividad integrada |
| Monitor | tamaño, resolución, frecuencia, panel, variante y revisión |
| Impresora | modelo, región, tecnología y funciones; consumibles compatibles no identifican la impresora |
| Tinta/tóner | PN, color, rendimiento, presentación/pack y región |
| Red | modelo, revisión, velocidad, puertos, PoE, bandas |
| UPS/estabilizador | VA, W, topología, tensión, salida y configuración |
| Audio/periférico | modelo, conexión, interfaz USB, certificación, layout/idioma, color si es SKU distinto |
| Cámara/seguridad | modelo, resolución, sensor, lente, conectividad, región |
| Cable/adaptador | tipo, conectores, longitud, potencia y estándar |

Los atributos de identidad se determinan por subcategoría. La lista no autoriza inventar datos cuando el proveedor no los informa.

## 5. Familias, bundles y compatibilidad

- Familia: agrupa modelos relacionados.
- Variante: producto comercial exacto.
- Bundle: SKU propio cuya composición se documenta.
- Pack: unidad comercial con cantidad definida.
- Compatible con: relación entre dos productos, no equivalencia.
- Repuesto: identidad propia y relaciones de compatibilidad explícitas.

Un kit de dos módulos RAM no se confunde con un módulo individual. Una impresora y su botella de tinta nunca comparten maestro. Un dock no es el laptop al que se conecta.

## 6. Duplicados del mismo proveedor

Cuando varias ofertas del mismo distribuidor parecen apuntar al mismo maestro:
1. conservar cada registro y código externo;
2. comparar Part Number, GTIN, código de proveedor, ubicación, presentación y precio;
3. revisar si son alias, duplicado, oferta separada, pack o almacenes;
4. no sumar stock;
5. no borrar la oferta;
6. marcar DUPLICADO_PENDIENTE o OFERTA_DISTINTA;
7. resolver con evidencia y guardar auditoría.

La selección de una oferta preferida es una decisión comercial, no una decisión de identidad.

## 7. Firma de variante

La firma debe construirse con los atributos críticos de la categoría, usando valores normalizados y un orden estable. No debe incluir stock, precio, ubicación, fecha de captura, descripción comercial ni datos de canal.

La firma facilita detectar cambios, pero no sustituye GTIN/PN ni la evidencia oficial.

## 8. Casos de prueba obligatorios

- mismo PN y mismo GTIN en dos proveedores;
- mismo PN con marca incompatible;
- mismo modelo de laptop con RAM diferente;
- mismo PN con GTIN distinto;
- PN con sufijo regional;
- PN con guion/espacio distinto;
- PN reutilizado por dos ofertas del mismo proveedor;
- pack de tres frente a unidad;
- nuevo frente a reacondicionado;
- accesorio que menciona modelo compatible;
- oferta sin PN ni GTIN;
- GTIN con checksum incorrecto;
- conflicto entre título y ficha oficial.

Cada caso debe generar una decisión explicada y reproducible.

## 9. Elegibilidad técnica (v1.5)
Distinguir identidad de elegibilidad: las promociones y bundles del distribuidor se conservan en origen pero no pertenecen al catálogo técnico utilizable ni a tareas de investigación; ver [norma vigente](ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md). Un kit de fabricante con PN propio oficial puede ser candidato independiente; jamás homologar a su unidad individual. Mantener elegible un maestro si tiene una oferta normal de la misma variante confirmada.
