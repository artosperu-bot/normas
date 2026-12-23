# Contrato SQL y Orca — v1.3

> **Actualización 23/12/2026 (v2.0):** El flujo vigente es [Investigación directa a SQL](INVESTIGACION_SQL_DIRECTA_V2.0.md). Las instrucciones de salida JSON obligatoria, bloqueo por Excel y staging de v1.x se aplican solo al runtime legacy. El destino preferido es el consumidor técnico autorizado existente, no SQL arbitrario desde el agente; se mantienen identidad, permisos, validaciones, reservas y restricciones comerciales. No eliminar contratos anteriores.

Vigente para PC020 / DB_DISTRIBUIDORES. Complementa INVESTIGACION_LIGERA_V1.1 y ORQUESTACION_V1.2. No añade roles. Basado en la auditoría SQL del 15/12/2026; comprobar metadatos reales antes de integrar. La publicación de este contrato no implica despliegue.

## Responsabilidades
Orca distribuye tareas preparadas por el sistema principal, no decide stock, precio, elegibilidad ni vínculos comerciales. Los agentes no tienen credenciales SQL ni acceso directo general a la BD: reciben JSON sanitizado de una única variante. Solo el adaptador local autorizado consulta SQL mediante cuenta de lectura; un consumidor separado y autorizado valida y guarda resultados. No escribir en DB_ST, DB_DISTRIBUIDORES, Laravel, ERP, ni ejecutar recorridos desde Orca. Prueba inicial: archivos JSON locales aislados, sin escritura SQL ni publicación.

## Mapeo de lectura existente
| Origen físico | Columnas conocidas / uso |
|---|---|
| dbo.PRD_PRODUCTO_MAESTRO | producto_maestro_id, marca, part_number, nombre, ean, upc, activo: identidad candidata; vínculo confirmado por sistema, no inferido por agente |
| dbo.PRD_PRODUCTO_DISTRIBUIDOR | producto_distribuidor_id, distribuidor_id, producto_maestro_id, marca, part_number, nombre, ean, upc, mini_codigo, categoria, subcategoria, atributos_json, identity_status, identity_confidence, identity_source, activo: ofertas dbo |
| ingram.PRODUCTO | ingram_producto_id, codigo_externo, marca, part_number, nombre, ean, upc, categoria, subcategoria, atributos_json, identity_status, activo: ofertas Ingram sin maestro directo; IDs de espacio separado |
| dbo.PRD_IDENTIFICADOR | producto_distribuidor_id: códigos existentes, comprobar columnas/tipos y evidencia antes de uso |
| dbo.PRD_PRODUCTO_FUENTE_VALIDACION | evidencia por oferta; validar origen, oficialidad, PN y variante |
| dbo.PRD_DELTRON_IMAGEN / dbo.PRD_LENOVO_PSREF_IMAGEN | imágenes por origen; reutilizar solo las oficiales de variante exacta con evidencia |
| dbo.ENR_PRODUCTO_TAREA | tareas por oferta; no reutilizar automáticamente como cola por maestro |
| dbo.INV_STOCK_ACTUAL / ingram.STOCK_ACTUAL | elegibilidad y frescura calculadas solo por sistema; nunca pasar cantidad al agente |

Verificar columnas auxiliares por sys.tables/sys.columns y tipos reales; no asumir nombres de joins no documentados. No unir por mini_codigo, familia, nombre parecido ni alias del Excel. Separar Ingram de dbo; clave de fila namespace + ID. Las etiquetas VALIDADO_FILA/DETALLE no prueban equivalencia entre proveedores.

## Secuencia de preparación (código, no agente)
1. Leer ofertas activas y maestro mediante LEFT JOIN cuando existe vínculo. Incluir Ingram mediante UNION ALL con espacio de ID separado. Filtrar elegibles según docs/ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md: excluir promociones y bundles de distribuidor (incl. Ingram); priorizar stock positivo reciente; no investigar productos con >30 días de cero confirmado; desconocido no equivale a cero. Conservar registros de origen y evaluar ofertas normales separadamente.
2. Consolidar solo por variante confirmada por el sistema: master_id + fabricante + PN íntegro + variant_signature. Si no hay firma confirmada, mantener solicitud separada y no fusionar automáticamente. No eliminar guiones, sufijos, revisión, región, color o capacidad.
3. Recuperar evidencia técnica previa, identificadores e imágenes; distinguir confirmado, reportado, conflictivo y faltante. Sanitizar atributos_json mediante lista de campos técnicos permitidos: excluir stock, precios, almacenes, contactos, formularios y cualquier dato personal. No pasar JSON bruto ni credenciales.
4. Determinar categoría orientativa mediante taxonomía y mapeo de origen; usar taxonomía, diccionario y perfiles técnicos maestros V3 versionados del sistema; los archivos v1 del repositorio son referencia histórica para conciliación, no sustitutos del perfil vigente. No forzar atributos no aplicables. Si categoría incierta, pedir identidad técnica y devolver sugerencia, sin reclasificar SQL.
5. Preparar una tarea con campos realmente faltantes/contradictorios, referencias existentes y campos intentados. Una ficha parcial se reutiliza: UPC ausente sin evidencia no provoca nueva búsqueda automática. Cambio stock/precio no reabre. Priorizar campos nuevos explícitos y conflictos críticos.
6. Reserva atómica persistente por clave, lease, revisión y token, unir solicitudes concurrentes y conservar sus campos pendientes. Reanudar bloqueo si Excel válido reaparece. El código de referencia v1.2 no implementa estas garantías de producción.
7. Validar SHA-256 de STECH_Marcas_Activas_Fuentes.xlsx conforme al manifiesto; si falta o es distinto, bloquear, nunca sustituir por una búsqueda masiva. El Excel indica dónde buscar; no contiene la cola ni demuestra equivalencias.

## Entrada a Orca (envoltorio del sistema)
request_id (estable), result_revision, brand, part_number, model, category_hint, master_id (solo si confirmado), identity_confirmed, variant_signature, fields (lista de rutas concretas), existing_data (solo datos técnicos sanitizados con estado y source_ids), sources (evidencia previa autorizada), attempted_fields, allow_reopen (solo sistema). El sistema retiene IDs físicos de oferta y datos comerciales, no los envía al agente. No inventar datos si SQL no los proporciona. Una ruta concreta de campo identifica el atributo/identificador/imagen, no todo el catálogo.
El investigador recibe únicamente la tarea, Excel y normas/Skill; consulta fuentes autorizadas y devuelve schemas/product-research.schema.json con evidencia, faltantes, conflictos, writes_performed=false. Si investigación incremental, devuelve solo campos solicitados y los requeridos por schema, sin reinterpretar información confirmada. El sistema conserva la revisión y fusiona selectivamente, no reemplaza toda la ficha. El verificador recibe ficha y campos concretos señalados, devuelve schemas/verification-patch.schema.json. Nunca segunda investigación completa.
## Destino de resultados
Primero staging JSON local por request_id y revision; validar estructura Draft 2020-12, source_ids reales, dominio autorizado, PN/variante, tipos/unidades, checksum GTIN, imágenes oficiales y exactitud. No aplicar automáticamente valores sin respaldo. Solo consumidor del sistema escribe, con transacción/auditoría y CAS de revisión, a estructuras de maestro existentes o aprobadas. No se crean aquí tablas ni se cambian columnas. Los nombres PRD_MAESTRO_ATRIBUTO, PRD_MAESTRO_IDENTIFICADOR, PRD_MAESTRO_IMAGEN, PRD_MAESTRO_EVIDENCIA y PRD_MAESTRO_INVESTIGACION son propuestas, no tablas confirmadas; decidir reutilización mediante auditoría física. No tocar stocks/precios ni publicar.
## Inicio seguro en Orca
Usar un workspace nuevo de investigación (no la cola SEO/publicación anterior). Cargar AGENTS.md, manifiesto, las dos Skills y este contrato; distribuir lotes disjuntos de variantes (no un lote por proveedor). Comenzar con 3–5 productos reales elegibles, una investigación por variante y verificador solo por conflicto. Comprobar resultado estructurado, reutilización, ausencia de escrituras y tiempos; ampliar después del piloto. El usuario hará la prueba; no activar lotes masivos ni procesos comerciales automáticamente.
