# Investigación ligera de productos — v1.1

> **Actualización 23/12/2026 (v2.0):** El flujo vigente es [Investigación directa a SQL](INVESTIGACION_SQL_DIRECTA_V2.0.md). Las instrucciones de salida JSON obligatoria, bloqueo por Excel y staging de v1.x se aplican solo al runtime legacy. El destino preferido es el consumidor técnico autorizado existente, no SQL arbitrario desde el agente; se mantienen identidad, permisos, validaciones, reservas y restricciones comerciales. No eliminar contratos anteriores.


## Objetivo
El sistema principal entrega productos concretos. Los agentes únicamente investigan datos técnicos, identificadores e imágenes en fuentes de fabricante. No administran la base, no construyen catálogos paralelos y no deciden la equivalencia entre ofertas.

## Archivo de fuentes
Entrada externa: STECH_Marcas_Activas_Fuentes.xlsx, revisión 14/12/2026, SHA-256 a21a221cdbd1841b3a22e824c44e75627417dc396434e0264b0bf1d43fd7fc7e. El archivo debe proporcionarse al runtime; no está incorporado a este repositorio.

Hojas:
- Resumen: 95 marcas agrupadas, 146 etiquetas originales, 231 recorridos activos, 297 rutas directas candidatas/oficiales, 73 rutas oficiales o representante localizadas; 12 marcas con tres o más rutas localizadas.
- Marcas activas: localizar marca, etiquetas originales, Fuente 1/2/3, búsqueda adicional y notas.
- Fuentes: 398 filas de rutas y búsquedas; consultar todas las rutas pertinentes por marca según Orden y Validación, no solo las tres primeras. Incluye 95 búsquedas que no son fuente de datos. Las etiquetas de validación no demuestran por sí solas el PN exacto.
- Recorridos SQL: contexto de marcas/distribuidores activos; no es una cola de productos ni autoriza recorridos.

Los enlaces candidatos deben verificarse al utilizarlos. Una ruta marcada representante oficial debe comprobar su alcance; distinguir fabricante y representante. Para imágenes se exige procedencia oficial del fabricante. Una ruta de búsqueda solo descubre recursos de los dominios autorizados. Un enlace oficial enlazado desde una ruta autorizada puede seguirse registrando el origen; cualquier búsqueda fuera de ese alcance requiere autorización. No auditar masivamente todas las rutas antes de comenzar.

## Entrada mínima
request_id, marca original, PN fabricante original si existe, modelo/nombre, categoría orientativa si existe y referencias previas (opcional). El sistema entrega la lista de productos elegibles y resuelve reglas comerciales, por ejemplo exclusión de nuevos productos que llevan más de 30 días con cero confirmado. El agente no aplica esa política ni consulta stock, no modifica maestro ni vincula proveedores. Si hay varios distribuidores para una variante confirmada, una sola investigación reutilizable; si no está confirmada la variante, mantener resultados separados.

## Flujo, máximo dos roles
1. Consultar caché/resultados previos por fabricante + PN exacto + variante/región comprobadas; si el resultado vigente cubre los campos pedidos, devolverlo sin nueva búsqueda. Nunca usar el PN compacto como equivalencia automática.
2. Investigador: resolver marca en Excel, buscar PN exacto en la ruta priorizada, abrir ficha técnica/página oficial, extraer en una pasada modelo, PN, EAN/UPC/GTIN, atributos técnicos, descripción factual, imágenes y evidencia. HTTP/HTML o JSON-LD público primero, PDF oficial después, navegador solo si necesario. Respetar límites y permisos.
3. Si no basta, probar otra ruta del Excel de la misma marca; reutilizar documento/página para todos los campos. Por defecto máximo tres rutas pertinentes y un reintento transitorio por ruta; ampliar solo si hay evidencia de utilidad o instrucción. No repetir consultas idénticas. Si no hay datos, devolver parcial.
4. Verificador opcional: leer resultado y URLs ya usadas; comprobar solo campos señalados, conflicto de PN/GTIN/variante, imagen ambigua, o muestra de QA solicitada. Si se obtiene evidencia clara, basta un investigador. No hay tercer agente ni investigación independiente completa obligatoria.
5. Entregar un resultado consolidado al sistema principal. Un estado parcial es válido; informar faltantes y motivos.

## Qué buscar
- Identidad documental: fabricante, modelo, PN exacto, EAN-8/EAN-13, UPC-A, GTIN-14 cuando estén documentados. Mantener códigos como texto, fuente, checksum y ceros iniciales. No inventar o convertir un código de proveedor en PN.
- Atributos relevantes para la clase (CPU, RAM instalada, SSD, pantalla, color, voltaje, interfaces, capacidad, dimensiones, compatibilidad, etc.). Usar diccionario de atributos existente como referencia, sin obligar a completar todos sus campos. No confundir máximo con instalado, compatible con incluido ni familia con variante.
- Descripción factual breve, sin SEO comercial ni precio.
- Imágenes oficiales: todas las vistas útiles disponibles, sin repetir, con URL de página y recurso; no marketplace. Objetivos orientativos 4–6 laptops, 3–5 componentes/monitores/impresoras, 2–4 accesorios, nunca inventar para cumplir cuota. Si se solicitan archivos: WebP máximo 1200x1200, mantener proporción y hash.
- Evidencia: URL exacta, fecha de consulta, campos respaldados y alcance regional. Si solo existe evidencia secundaria permitida, marcarla como tal; no etiquetarla oficial.

## Salida única
schemas/product-research.schema.json: request_id, identidad solicitada, identidad encontrada, identificadores, atributos, descripción, imágenes, fuentes, faltantes/conflictos, estado y verificación. El sistema integra los datos con sus propias reglas. No publicar, no escribir producción, no tocar stock/precio ni cambiar SKU/UUID.

## Control de repetición
Una tarea por variante confirmada, deduplicación de tareas en el sistema, reutilización de evidencia por campo y caché de páginas/documentos. No repetir por distribuidor, por stock/precio, por falta de datos ya registrada o por revisión rutinaria. Reabrir solo si hay nueva evidencia, cambio de variante, información faltante solicitada o evidencia vencida conforme a política del sistema. El investigador puede corregir un error claro usando la misma fuente; escalar únicamente incertidumbre real. Registrar motivo de reconsulta.

## Estado
Norma operativa vigente, no agente desplegado. Las Skills de identidad, variantes, taxonomía, especificaciones, imágenes, stock/precio, coordinador y QA de v1.0 se conservan como referencias históricas; no se ejecutan como agentes independientes. El sistema principal conserva esas responsabilidades fuera de este flujo.

## Complemento operativo v1.2
Para la asignación, deduplicación, caché y salida puntual del verificador, rige docs/ORQUESTACION_V1.2.md. No añadir agentes. El agrupamiento del Excel sirve para buscar fuentes y no demuestra identidad comercial.
