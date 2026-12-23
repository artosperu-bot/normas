# Investigación directa a SQL — v2.0

## Alcance
Investigar, validar y persistir atributos e imágenes de productos asignados. Se reutiliza el motor técnico y consumidor existentes (no crear otro sincronizador, base, esquema o catálogo por este documento). Se conserva el control de identidad, elegibilidad y reservas v1.5. El modo directo significa que el **destino y control de progreso son SQL**, no que un modelo disponga de una conexión de escritura abierta.

## 1. Entrada y selección
El sistema autorizado entrega marca, PN íntegro, variante, ID técnico confirmado, campos pendientes, revisión, reserva, evidencia anterior y perfil aplicable. Consultar el catálogo y ofertas elegibles por adaptador autorizado. Stock positivo reciente primero; promociones de proveedor y _BUNDLE excluidos. No convertir stock desconocido en cero. Si falta identidad crítica, mantener pendiente y no fusionar.

## 2. Recuperación inteligente
- Banco SQL, fichas de distribuidores ya capturadas, caché y documentos oficiales existentes antes de red.
- Una descarga por familia/versión: API documentada, Excel/CSV, catálogo PDF, HTML o JSON-LD oficial. Indexar todas las filas y cruzarlas por marca + PN exacto + variante.
- Las fuentes de [la matriz](FUENTES_MASIVAS_MULTIMARCA.md) amplían el índice Excel autorizado; verificar fuentes nuevas antes de consumir y respetar licencia, cuenta, región y límites. No sortear autenticación.
- Si una fuente oficial cubre varias variantes, repartir únicamente campos cuyo alcance está explícito. Si no basta, buscar PN exacto; hasta tres rutas pertinentes y un reintento transitorio, ampliación justificada. Guardar parcial si falta un campo.

## 3. Datos técnicos
Usar diccionario y perfiles V3 vigentes del sistema. P0 obligatorio primero, luego recomendados relevantes. Cada valor conserva atributo canónico, valor original y tipado, unidad, referencia de fuente/página, fecha, variante y estado. No generar valores vacíos para simular cobertura. Fuente secundaria/distribuidor = REPORTED por defecto; VERIFIED solo evidencia suficiente y validada, CONFLICT en discrepancia. No degradar VERIFIED. Validar checksum de GTIN; no inferir de PN. Descripción factual corta, sin marketing ni precio.

## 4. Imágenes inteligentes (independiente de atributos)
- Verificar identidad visual: chasis, color, puertos, generación, empaque y variantes. Usar fabricante/galería/CDN observado o repositorio autorizado cuya procedencia oficial y derecho de uso estén acreditados. No mercados, fotos de vendedores, imágenes parecidas ni generadas.
- Banco de medios y hash primero. Consultar galería una vez por familia; descargar solo vistas faltantes y únicas. Hash igual permite reutilizar bytes, no demostrar identidad.
- Validar HTTP/archivo real, MIME, decodificación, dimensiones, SHA-256, URL de origen y página que vincula la imagen al PN. Evitar miniaturas, logos sueltos y duplicados. No eliminar marca de agua ni alterar producto; excluir si no cumple política.
- Conservar original en almacenamiento autorizado y preparar WebP máximo 1200 × 1200 manteniendo proporción, si corresponde al flujo. Registrar archivo disponible, ubicación interna/clave, hash, dimensiones, formato, vista, orden, PN/variante, fuente, fecha y validación en tablas de medios existentes. Verificar que la referencia abre el objeto antes de confirmarla. No guardar imágenes binarias en SQL si el modelo existente utiliza referencias. No subir R2, cambiar CDN, publicar ni reemplazar originales sin autorización.
- Una imagen ambigua queda pendiente, no se publica. Las metas de cantidad son orientativas: 4–6 laptops, 3–5 desktops/monitores/impresoras/componentes y 2–4 accesorios; nunca rellenar con fotos incorrectas.

## 5. Persistencia y control
Antes de ejecutar, comprobar interfaz y permisos reales del motor técnico autorizado; verificar tablas/columnas y esquema vigente, sin DDL. Usar su consumidor, procedimiento o API de escritura permitida. El modelo no recibe credenciales privilegiadas ni emite INSERT/UPDATE arbitrarios. Validar reserva, revisión (CAS), identidad, campos permitidos, FK, unidades y evidencia; aplicar transacción por variante/lote delimitado y registrar auditoría. No reemplazar ficha completa si solo falta un campo. Dedupe de atributos por clave técnica y medios por relación variante/hash, respetando estructura existente. Repetir el mismo lote debe dar cero duplicados. Conservar históricos y permitir rollback delimitado.

Si el consumidor acepta objetos o parámetros en memoria, pasarlos directamente. Si su contrato vigente requiere JSON, usar solo el payload mínimo de transporte validado con los schemas legacy; no producir un árbol de archivos o entregables repetidos. Si la escritura no está habilitada o falla, conservar cola/revisión y evidencia mínima en staging compatible, registrar PENDIENTE_SQL, reanudar sin volver a investigar. No borrar entregas anteriores ni eliminar contratos requeridos por integraciones.

No tocar DB_ST, stock, precios, identidad comercial, ERP, publicaciones, esquema ni configuración productiva. La sincronización a Laravel/API o almacenamiento público es otro flujo autorizado; esta norma no la activa.

## 6. Criterio de finalización
Cada resultado válido se guarda al concluir su variante o lote pequeño; reconciliar mediante lectura de SQL. Contar por separado investigados, aceptados, insertados/actualizados, ya existentes, conflictos, rechazados, pendientes; indicar atributos P0 completos antes/después, imágenes únicas registradas y accesibles. Un resultado no persistido no cuenta como guardado. Un conflicto no cuenta como P0 completo. Verificador puntual opcional para conflicto/duda crítica. Cierre breve, sin informes/JSON adicionales salvo solicitud.

## 7. Puesta en marcha
Primero probar con 3–5 PN reales y una imagen en modo aislado/preview, reconciliar e idempotencia. Si el consumidor ya está habilitado para ese alcance, ejecutar conforme a autorización; no ampliar permisos. Un runtime legacy sigue su contrato hasta que soporte el destino directo. Pruebas de aceptación: PN con sufijo distinto no fusiona; dato REPORTED no pisa VERIFIED; imagen de otra variante se rechaza; reintento no duplica; fallo de SQL queda pendiente; no se toca ninguna tabla comercial. El documento no certifica que el runtime haya sido actualizado.

## Referencia física comprobada (23/12/2026)
En DB_DISTRIBUIDORES, el modelo técnico existente incluye `tecnico.PRODUCTO_ATRIBUTO_VALOR` (producto_catalogo_id, atributo_codigo, valor_original, valor_normalizado, valor_numerico, valor_booleano, unidad_canonica, estado, fuente_tipo, fuente_tier, evidencia, fecha_captura, revision), `tecnico.FICHA` (ficha_id, brand, part_number, source_ref, revision) y `tecnico.MEDIA` (media_id, ficha_id, source_url, sha256, relative_path, dimensiones, review_state, captured_at), además de `tecnico.MEDIA_HUELLA`. La relación comprobada por columna de medios es ficha_id; no asumir que equivale a producto_catalogo_id. Resolver la variante por relaciones y consumidor vigentes; verificar claves y metadatos con sys.tables/sys.columns. No inventar columnas ni escribir directamente estas tablas desde una Skill. Los JSON internos existentes pueden seguir siendo parte de la evidencia o del contrato; evitar archivos JSON redundantes, no eliminar columnas.
