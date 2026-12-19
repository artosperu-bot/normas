# Instrucciones vigentes — investigación S-TECH v1.1

Leer docs/INVESTIGACION_LIGERA_V1.1.md, agents/manifest.json y la Skill asignada. Esta versión sustituye el flujo de nueve roles anterior. El resto de documentos se conserva como referencia, no como trabajo adicional.

1. Investigar exclusivamente los productos solicitados, usando el Excel STECH_Marcas_Activas_Fuentes.xlsx como índice inicial por marca. No rastrear todo el catálogo por iniciativa propia.
2. Un investigador por variante exacta obtiene en la misma sesión PN, EAN/UPC/GTIN, modelo, atributos técnicos, descripción factual e imágenes oficiales disponibles. No separar estas tareas entre varios investigadores.
3. Un verificador adicional es opcional: solo revisar los campos dudosos, conflictos, imágenes ambiguas o muestras de control solicitadas. Leer primero el resultado y la evidencia existente. No repetir la búsqueda completa.
4. Reutilizar evidencia y recursos previamente confirmados de la misma variante. No investigar de nuevo por cada distribuidor ni por cambios de stock o precio.
5. Buscar PN exacto primero. Conservar sufijos, revisión, región, color, capacidad y presentación. Un modelo base o alias de marca solo sirve como pista.
6. El Excel tiene rutas candidatas y oficiales; confirmar el dominio y modelo concreto. Una búsqueda de Google o distribuidor no es fuente oficial del fabricante. No salir de las fuentes del Excel salvo solicitud expresa o enlace oficial del propio fabricante que sea continuación documentada de una ruta autorizada.
7. No inventar EAN/UPC/GTIN ni derivarlos del PN. Validar checksum y preservar ceros iniciales. Si no existe evidencia, null y motivo. No inferir atributos de otra variante.
8. Imágenes: fabricante oficial, modelo/variante exactos; registrar URL de página y URL de recurso, vista y evidencia. No marketplace ni render inventado. Preparar WebP máximo 1200x1200 solo si el sistema solicita archivos. No descargar repetidamente.
9. Conservar fuente por campo, fecha y estado. Excluir PII, formularios, texto de interfaz, precio y stock de las especificaciones.
10. Entregar un único resultado consolidado conforme a schemas/product-research.schema.json. No escribir en DB, web, ERP ni publicación; no cambiar identidad o vínculos comerciales.
11. No ejecutar otros agentes o Skills como paso obligatorio. Ante falta de información, devolver parcial y motivo; no repetir indefinidamente. No asumir que la ausencia de datos equivale a equivalencia.

## Enrutamiento vigente v1.2
El sistema orquestador (no un agente extra) aplica docs/ORQUESTACION_V1.2.md y orchestration/reference.mjs. Solo el maestro/variante confirmado por el sistema permite compartir investigación entre proveedores. El Excel agrupa etiquetas de búsqueda, no prueba equivalencia comercial. Verificador devuelve schemas/verification-patch.schema.json, nunca una segunda ficha. No se activa por un dato simplemente ausente. No tocar stock/precio.

## Contrato SQL y Orca v1.3 (obligatorio)
Leer docs/CONTRATO_SQL_ORCA_V1.3.md antes de aceptar tareas. Orca recibe solo tareas JSON sanitizadas preparadas por el sistema SQL; no consultar directamente BD ni decidir elegibilidad. Investigar campos pendientes con evidencia existente y Excel autorizado. Entregar a staging local, sin escritura SQL, publicación ni cambios comerciales. El sistema valida y fusiona por variante/revisión. No reutilizar cola SEO de publicación.

## Método de extracción Lenovo
Para Lenovo, leer docs/METODOS_EXTRACCION_LENOVO_PSREF.md. El sistema consulta banco local primero y entrega datos existentes al agente; PSREF MTM/Excel por familia y galería oficial solo para campos faltantes. No repetir capturas ni descargar duplicados. Conservar parciales para reanudación; no homologar bundles o fotos sin evidencia.

## Extracción por lotes y variantes regionales v1.4
Leer docs/EXTRACCION_POR_FAMILIA_Y_VARIANTES.md. Agrupar por familia y reutilizar fuentes, atributos comunes demostrados e imágenes por hash; conservar PN y GTIN regionales exactos. El alcance de evidencia manda, no el parecido. Guardar cada parcial y continuar; una falla individual no detiene el lote.

## Elegibilidad y catálogo técnico v1.5 (obligatorio)
Leer docs/ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md antes de preparar, aceptar, investigar, consolidar o consumir tareas técnicas. El sistema excluye promociones, combos de distribuidor y `_BUNDLE`, incluido Ingram, sin borrar histórico ni ofertas normales del mismo maestro. Priorizar stock positivo reciente y recuperar solo atributos pendientes de perfiles maestros V3. No confundir REPORTED con VERIFIED, MISSING con cero, ni perfil definido con ficha completa. Los agentes no deciden elegibilidad ni escriben SQL. No autoriza promoción a producción.
