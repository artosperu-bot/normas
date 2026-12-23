# S-TECH — Investigación directa a SQL v2.0 (23/12/2026)

**Objetivo único:** encontrar información precisa de productos y sus imágenes, validarla y dejarla guardada en el catálogo técnico SQL existente. No producir informes, carpetas o JSON por producto como entregable habitual.

Leer [flujo vigente](docs/INVESTIGACION_SQL_DIRECTA_V2.0.md), [fuentes masivas](docs/FUENTES_MASIVAS_MULTIMARCA.md) y la Skill asignada. v2.0 prevalece sobre instrucciones de investigación/staging anteriores; los esquemas, contratos y pruebas anteriores se conservan para compatibilidad.

1. El sistema asigna PN exactos, campos faltantes y reservas. Priorizar stock positivo reciente; excluir promociones y bundles de proveedor. No investigar fuera del lote.
2. Consultar SQL/banco local y evidencia ya capturada antes de internet. Agrupar por marca y familia; extraer una tabla, catálogo, Excel o PDF una vez y cruzarlo con todos los PN asignados. Usar IA para excepciones, no para repetir extracción.
3. Confirmar marca + PN completo + variante/región/revisión. No adivinar códigos ni URL. Validar GTIN como texto preservando ceros; desconocido no es cero.
4. Extraer solo lo que falta: atributos P0 aplicables, identificadores, descripción factual breve e imágenes oficiales exactas si solicitadas. Mantener valor original, código canónico, unidad, estado y fuente por campo. Distinguir REPORTED, VERIFIED y CONFLICT.
5. Las imágenes siguen el mismo flujo: reutilizar banco, encontrar originales oficiales y asociar por PN/variante, validar hash, dimensiones, formato, permisos y vista; registrar metadatos y referencia al archivo validado en SQL. No subir a web/R2 ni cambiar almacenamiento sin autorización.
6. Guardar cada resultado válido mediante el consumidor técnico autorizado existente, por transacción y revisión. SQL es la fuente persistente; JSON solo si el contrato técnico del runtime lo exige como transporte temporal o recuperación ante fallo. No duplicar entregables ni mantener un segundo catálogo.
7. El investigador no obtiene credenciales de escritura ni ejecuta SQL arbitrario. El consumidor valida y escribe solo tablas técnicas y campos permitidos. Si no hay consumidor habilitado, usar el contrato legacy compatible, registrar pendiente y no afirmar insertado.
8. No tocar DB_ST, stock, costo, precios, ofertas, identidad comercial, ERP, esquema productivo, publicación ni archivos existentes. No exponer secretos ni información interna.
9. Un investigador por variante; verificador opcional solo para conflicto crítico. Guardar parciales útiles sin repetir búsquedas. Respetar límites y licencias.

**Resultado al usuario:** PN procesados, atributos e imágenes efectivamente insertados/actualizados, reutilizados, rechazados o pendientes, conflictos y motivo. Verificar SQL después de guardar; no contar candidatos como inserciones.

Normas de elegibilidad [v1.5](docs/ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md), identidad y privacidad siguen vigentes. Esta actualización documental no activa servicios, cambia permisos ni autoriza una migración/publicación.
