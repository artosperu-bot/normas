# Orquestación ligera v1.2

> **Actualización 23/12/2026 (v2.0):** El flujo vigente es [Investigación directa a SQL](INVESTIGACION_SQL_DIRECTA_V2.0.md). Las instrucciones de salida JSON obligatoria, bloqueo por Excel y staging de v1.x se aplican solo al runtime legacy. El destino preferido es el consumidor técnico autorizado existente, no SQL arbitrario desde el agente; se mantienen identidad, permisos, validaciones, reservas y restricciones comerciales. No eliminar contratos anteriores.


Sin agente coordinador adicional. El código del sistema principal asigna trabajos; solo existen dos roles de IA. El archivo Excel entregado debe verificarse contra el SHA-256 del manifiesto al cargarlo; si falta o cambia, bloquear y solicitar versión autorizada. Su hoja Fuentes provee rutas por marca y las búsquedas son mecanismos de descubrimiento, no evidencia. Alias de la hoja Marcas activas sirven para encontrar rutas, no para confirmar identidad.

## Asignación y deduplicación
- El sistema entrega request_id estable, brand, part_number, fields solicitados, y si dispone de identidad confirmada, master_id (texto), identity_confirmed=true y variant_signature. Si no está confirmada, no compartir entre solicitudes distintas. No quitar guiones, sufijos, región o revisión.
- taskKey y plan de orchestration/reference.mjs son una referencia determinista sin acceso a BD ni red. Excluir proveedor, precio y stock de la clave. master_id debe provenir exclusivamente del sistema principal, no de una afirmación del investigador.
- En el runtime, adquirir una reserva atómica y persistente por clave antes de ejecutar; si existe una investigación o verificación activa, adherir solicitud al trabajo existente. La referencia no implementa concurrencia real. Usar lease con expiración y token/revisión para rechazar resultados atrasados. Reintentos limitados, nunca ejecutar un segundo investigador en paralelo por el mismo trabajo. Si se pierde el worker, reanudar evidencia y campos pendientes.
- Guardar intentos, fuentes, revisión, campos buscados incluso ausentes y resultado. Reusar ficha parcial sin relanzar solo porque falte un UPC. Reabrir únicamente campo nuevo solicitado con autorización, nueva evidencia, revisión de fuente o vencimiento según política del sistema. No reabrir por stock/precio. Una muestra QA explícita puede pedir revisión puntual sin repetir investigación.
- Si se reutiliza un resultado, devolver al consumidor su request_id y conservar el identificador de la investigación original como metadato del sistema.

## Estados
INVESTIGATE -> INVESTIGATING -> COMPLETE/PARTIAL/NOT_FOUND/BLOCKED, o REVIEW -> VERIFYING -> COMPLETE/PARTIAL/UNRESOLVED. El verificador se invoca exclusivamente con trigger permitido y campos concretos, una vez por revisión. Si queda incertidumbre, finalizar pendiente; nunca tercer agente. Verificación puede consultar la misma evidencia sin buscar otra fuente. El presupuesto normal del investigador es tres rutas pertinentes, un reintento transitorio por ruta; registrar expansión justificada. No exigir las tres si basta una.

## Contratos
Investigador: schemas/product-research.schema.json. Verificador: schemas/verification-patch.schema.json. El sistema valida ambos con JSON Schema Draft 2020-12 y validaciones semánticas adicionales: existencia de source_ids, dominio autorizado, variante, GTIN checksum, atributos aplicables; no admitir datos inventados ni fuentes externas sin autorización. Para parches usar validatePatch y comprobar referencias a evidencia previa o nueva y tipos de valores antes de aplicar exclusivamente los campos permitidos mediante CAS de result_revision. Un parche no es una ficha completa. No modificar datos comerciales ni escribir producción desde Skills.

## Pruebas
node tests/orchestration.test.mjs ejecuta dos grupos: flujo normal y bordes/adversarial. Casos sintéticos; no equivalen a agentes desplegados ni a garantía de concurrencia distribuida. Integración pendiente: conectar Excel al runtime, reserva atómica, validación completa de schemas y evidencias, y prueba de ejecución real con workers. No alterar sistemas de producción ni Deltron.
