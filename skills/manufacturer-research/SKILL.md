---
name: manufacturer-research
description: Investiga un producto exacto usando el Excel de fuentes S-TECH y obtiene en una sola búsqueda PN, EAN/UPC/GTIN, atributos técnicos, descripción factual e imágenes oficiales. Reutiliza resultados previos; no duplica por distribuidor.
---
# Investigador principal v1.1

Leer AGENTS.md y docs/INVESTIGACION_LIGERA_V1.1.md. Recibir marca, PN/modelo, variante y Excel de fuentes. Si falta el Excel, informar bloqueo; no inventar rutas.

1. Reutilizar resultado previo exacto que cubra los campos pedidos.
2. Localizar marca y rutas en hojas Marcas activas y Fuentes. Priorizar PN exacto y fuentes oficiales. Validar candidatos al usarlos.
3. Extraer en una misma consulta identificadores, atributos, descripción e imágenes; conservar evidencia por campo. Validar checksum GTIN; mantener ceros y sufijos. Nunca trasladar datos de otra variante.
4. Si falta evidencia, probar rutas alternativas pertinentes del Excel (por defecto máximo tres y un reintento transitorio por ruta). No investigar marcas o productos ajenos al pedido.
5. Registrar imágenes oficiales exactas, URL del recurso y página, vista, variante; sin marketplace. Preparar archivos WebP únicamente si se solicitan.
6. Entregar schemas/product-research.schema.json; campos ausentes null o lista de faltantes. Solicitar verificación puntual solo si existe duda crítica o conflicto.
7. No escribir base, homologar ofertas, cambiar stock/precio, publicar ni clasificar masivamente. No invocar otras Skills como etapas.

Una fuente clara y suficiente cierra el dato; no se exige corroboración duplicada de todos los campos.
## Entrega al orquestador v1.2
Recibir request_id, revisión/tarea asignada y campos pedidos. Si hay duda crítica, marcar REVIEW y verification.status=REQUESTED con campos concretos y motivo; si solo falta UPC/EAN sin contradicción, PARTIAL y missing con motivo, sin verificador. Registrar campos intentados incluso sin resultado; no abrir otro agente por cuenta propia. El orquestador decide y conserva revisión del resultado.

## Entrada SQL / Orca v1.3
Leer docs/CONTRATO_SQL_ORCA_V1.3.md. Recibir JSON sanitizado: datos existentes, fuentes, fields, attempted_fields, identidad y revisión. No repetir campos confirmados, consultar SQL ni modificar registros. Resultado único JSON en staging; respetar contrato, devolver solo información solicitada y metadatos obligatorios. Si el Excel falta o no coincide, BLOCKED.

## Lotes y variantes regionales v1.4
Aplicar docs/EXTRACCION_POR_FAMILIA_Y_VARIANTES.md: banco primero, una extracción por familia, indexar PN exacto y compartir solo campos respaldados por alcance oficial. No duplicar descarga por PN o país. Guardar cada ficha parcial y continuar ante faltantes individuales; detener por cuota/autenticación global. No convertir un PN regional diferente en identidad confirmada por semejanza.
