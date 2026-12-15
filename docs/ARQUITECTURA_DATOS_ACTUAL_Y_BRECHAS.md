# Modelo de datos actual y brechas

**Fuente:** consultas de solo lectura en PC020, DB_DISTRIBUIDORES, 15-12-2026.  
**Importante:** los conteos son fotografías de ejecución y pueden variar durante los ciclos.

## 1. Inventario de ofertas

| Distribuidor | Ofertas activas |
|---|---:|
| Deltron | 4,177 |
| Compudiskett | 3,928 |
| Intcomex | 3,357 |
| Ingram | 1,376 |
| Igarashi | 634 |
| **Total** | **13,472** |

Son ofertas/registros de distribuidores, no 13,472 productos maestros únicos.

## 2. Tablas principales existentes

### dbo.PRD_PRODUCTO_MAESTRO

Columnas observadas:
- producto_maestro_id
- part_number
- ean
- upc
- marca
- nombre
- activo
- created_at / updated_at

Brecha: no contiene categoría, subcategoría, familia, atributos técnicos normalizados, firma de variante, evidencia por campo ni imágenes comunes.

### dbo.PRD_PRODUCTO_DISTRIBUIDOR

Columnas observadas:
- producto_distribuidor_id, distribuidor_id
- familia_id, producto_maestro_id
- codigo_externo
- part_number, ean, upc, mini_codigo
- marca, nombre
- identity_status, identity_confidence, identity_source
- match_method, match_confidence, matched_at
- atributos_json
- activo, primera_observacion, ultima_observacion
- categoria, subcategoria
- created_at / updated_at

Es la oferta de los cuatro proveedores gestionados en el esquema dbo. No convertir su registro en maestro.

### Ingram

ingram.PRODUCTO conserva una estructura independiente con:
- ingram_producto_id y codigo_externo
- familia_codigo, familia_nombre
- marca, nombre, part_number, ean, upc, mini_codigo
- identity_status, identity_confidence, identity_source
- atributos_json, activo, primera_observacion, ultima_observacion
- categoria, subcategoria
- clasificacion_status, clasificacion_fuente, clasificacion_confianza, clasificacion_motivo, clasificacion_updated_at

No contiene producto_maestro_id en la estructura consultada. La futura capa unificada debe integrar Ingram sin borrar ni duplicar su modelo de origen.

## 3. Identificadores y evidencias

### dbo.PRD_IDENTIFICADOR

Vinculado a producto_distribuidor_id. Registros observados:
- PART_NUMBER validado: 12,372 registros en 12,025 ofertas.
- MINI_CODIGO validado: 7,131 registros en 7,114 ofertas.
- MINI_CODIGO no validado: 55 registros en 55 ofertas.
- EAN validado: 260 registros.
- UPC validado: 208 registros.

El campo validado/confianza/fuente debe revisarse por origen y significado antes de considerarlo prueba de equivalencia entre proveedores.

### dbo.PRD_PRODUCTO_FUENTE_VALIDACION

Tiene URL, tipo de fuente, nombre, indicador es_oficial, prioridad, estado_consulta, título, atributos, texto extraído y fecha.

En la consulta del 15-12 se encontraron 399 registros, todos tipo_fuente DELTRON, es_oficial=0 y estado_consulta OK. Por tanto, esa tabla no demuestra todavía que existan 399 fuentes oficiales de fabricante.

### dbo.PRD_PRODUCTO_CONTROL

Se observaron 74 controles activos; 2 tienen producto_maestro_id y 74 tienen producto_distribuidor_id. Sus reglas funcionales deben auditarse antes de reutilizar la tabla para otro propósito.

## 4. Imágenes existentes

- dbo.PRD_DELTRON_IMAGEN: 1,305 registros de imagen; los registros agrupados consultados aparecen con calidad MEDIA y principalmente formato JPEG.
- dbo.PRD_LENOVO_PSREF_IMAGEN: 1,486 registros; 1,441 AVIF, 36 JPEG y 9 WEBP.

Son estructuras vinculadas a ofertas/productos de origen específico. No equivalen todavía a una biblioteca multimedia universal del producto maestro. El formato AVIF/JPEG histórico debe convertirse/servirse según la política de salida WebP sin destruir el original.

## 5. Enriquecimiento y familias

- dbo.ENR_PRODUCTO_TAREA registra tareas por producto_distribuidor_id.
- dbo.PRD_PRODUCTO_FAMILIA_HISTORICO conserva asignaciones históricas de familia.
- PRD_PRODUCTO_DISTRIBUIDOR dispone de familia_id.
- No se debe asumir que familia_id identifica una variante exacta.
- El significado y ciclo de vida de las familias deben documentarse antes de usarlos para identidad.

## 6. Precios y stock

En dbo:
- PRC_PRECIO_ACTUAL: precio por producto_distribuidor_id, tipo_precio, moneda, monto, tratamiento tributario y fecha.
- INV_STOCK_ACTUAL: stock bruto, operador, estado de parseo, mínimo confirmado, exactitud, umbral y fecha.
- HST_PRODUCTO_OBSERVACION: historial de estado, stock, precio USD sin IGV, ubicaciones, identificadores y datos observados.

Ingram:
- ingram.PRECIO_ACTUAL
- ingram.STOCK_ACTUAL
- estructuras históricas propias.

No unificar borrando las diferencias de captura. La capa de lectura debe conservar fuente, semántica y timestamp.

## 7. Clasificación actual de Ingram

De 1,376 productos activos:
- 492 con clasificacion_status OK;
- 269 con OK_INFERIDO;
- 615 con estado nulo y sin categoría/subcategoría.

OK_INFERIDO debe mantenerse separado de clasificación verificada. No elevarlo a OK automáticamente.

## 8. Identidad actual: qué significa y qué no

Estados de ofertas dbo:
- Compudiskett: 16 PENDIENTE, 3,912 VALIDADO_DETALLE.
- Deltron: 57 PENDIENTE, 4,008 VALIDADO_DETALLE, 114 VALIDADO_FILA.
- Igarashi: 634 VALIDADO_FILA.
- Intcomex: 3,357 VALIDADO_FILA.
- Ingram: 1,376 VALIDADO_FILA.

Estos estados reflejan el nivel de validación de una fila/oferta. No son equivalentes a vínculo confirmado entre dos distribuidores.

La auditoría de maestros registró 655 maestros, 1,441 ofertas vinculadas y 12,031 ofertas activas sin vínculo en esa fotografía. Se encontraron 37 pares maestro/proveedor con más de una oferta, máximo tres ofertas para un mismo par. Esos casos deben revisarse para evitar sumar duplicados.

## 9. Calidad de categorías

En la consulta consolidada se encontraron 61 valores de categoría originales, contando registros sin categoría. El valor nulo aparece en 3,471 ofertas activas.

Ejemplos de categorías y subcategorías reales:
- COMPUTADORAS / NOTEBOOK
- MONITORES / MONITOR
- COMPONENTES / PLACA MADRE
- ALMACENAMIENTO / MEMORIA RAM
- IMPRESION / TINTA-CARTUCHO
- REPUESTOS / COMPONENTE INTERNO
- Redes / Puentes y Enrutadores
- Vigilancia de Video / Cámaras de Red
- Audio y Video / Auriculares
- ACC. DE COMPUTO / MOUSE
- SERVICIOS / GARANTIA-SOPORTE
- CELULARES / SMARTPHONE

Se encontraron contradicciones semánticas: memoria RAM clasificada en almacenamiento, power banks dentro de celulares, accesorios de audio dentro de accesorios de cómputo y otras categorías amplias. La categoría original no puede tomarse como categoría canónica.

## 10. Problemas detectados en atributos_json

La propiedad especificaciones contiene:
- especificaciones técnicas reales;
- marca/modelo/Part Number repetidos;
- datos de ubicación de almacenes;
- mensajes de disponibilidad;
- garantía y datos comerciales;
- campos de interfaz y formularios;
- textos que no son atributos del producto.

Se detectaron incluso claves correspondientes a datos de contacto/formulario. Los agentes deben excluir y proteger datos personales; nunca convertirlos en atributos, filtros, títulos, descripciones o evidencia pública.

La extracción debe clasificar cada campo antes de normalizarlo: identidad, técnico, comercial, logística, stock/ubicación, interfaz/ruido o dato sensible.

## 11. Código existente que debe preservarse y delimitarse

- web_supply_identity.py: resolución de productos del canal WEB_STECH frente a ofertas proveedoras. Es un flujo de identidad de canal, no un motor universal de producto maestro.
- web_supply_variants.py: extracción conservadora de un conjunto de atributos de título/especificaciones. Es una base reutilizable, pero no cubre toda la taxonomía.
- product_tax.py: normalización de precios USD e IGV. Mantener su contrato y probar cualquier cambio.
- Los conectores de cada proveedor son responsables de preservar sus datos de origen y semántica de captura.

## 12. Brechas que requieren diseño

1. Identidad maestra para las 13,472 ofertas, incluyendo Ingram.
2. Taxonomía única y mapeo de categorías de origen.
3. Diccionario de atributos tipados y filtros por subcategoría.
4. Evidencia por campo y vínculo con maestro.
5. Registro multimedia independiente del proveedor.
6. Familia y variante claramente separadas.
7. Historial/auditoría de decisiones de identidad.
8. Detección de duplicados por proveedor.
9. Contrato común de stock/precio con frescura y ubicación.
10. Higiene de atributos_json y eliminación de ruido/PII de las salidas.

No se ha modificado ninguna tabla ni registro en esta auditoría.
