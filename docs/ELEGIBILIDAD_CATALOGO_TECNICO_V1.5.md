# Elegibilidad y catálogo técnico — v1.5 (19/12/2026)

> **Actualización 23/12/2026 (v2.0):** El flujo vigente es [Investigación directa a SQL](INVESTIGACION_SQL_DIRECTA_V2.0.md). Las instrucciones de salida JSON obligatoria, bloqueo por Excel y staging de v1.x se aplican solo al runtime legacy. El destino preferido es el consumidor técnico autorizado existente, no SQL arbitrario desde el agente; se mantienen identidad, permisos, validaciones, reservas y restricciones comerciales. No eliminar contratos anteriores.


Norma obligatoria para el sistema principal, adaptadores, investigaciones, consolidación y consumo técnico S-TECH. Complementa AGENTS.md y el contrato SQL v1.3; prevalece respecto de la elegibilidad de promociones. No autoriza despliegues ni escrituras comerciales.

## 1. Exclusión de promociones del distribuidor
- Excluir SKU promocionales, `_BUNDLE` (incluido Ingram, sin distinción de mayúsculas), combos comerciales, regalos y paquetes armados por el distribuidor que no representen un producto individual del fabricante.
- Excluir de nuevas investigaciones, colas, catálogo técnico utilizable, búsquedas, filtros, comparativas, evaluación P0 y sincronización técnica hacia Laravel/API. Aplicar a los cinco distribuidores y futuras incorporaciones.
- No homologar el PN promocional al de un componente ni copiar especificaciones del componente al combo. No descomponer automáticamente el combo para crear productos.
- Una rebaja de precio de un producto normal no convierte su PN en SKU promocional. Un kit/pack genuino del fabricante con PN propio exacto y evidencia oficial de su configuración puede ser candidato independiente si no es promoción del distribuidor; no confundirlo con la unidad individual. Los casos dudosos quedan en revisión, no en el catálogo elegible.
- La detección considera código de oferta, PN, tipo/presentación, descripción y evidencia estructurada; no usar solo una palabra genérica como KIT o PACK. La marca `_BUNDLE` de distribuidor es exclusión explícita.
- Decidir por oferta con evidencia; si un maestro tiene otra oferta normal de la misma variante confirmada, conservar su elegibilidad. Si todas son promociones, excluir el maestro del consumo técnico. Preservar registros originales, fuente, historial y motivos: no borrar ofertas ni modificar sus precios, stock, publicación o estado comercial por esta regla.

## 2. Stock e investigación incremental
- El sistema autorizado calcula elegibilidad y prioridades; el agente no consulta SQL directamente ni modifica stock.
- Priorizar productos con stock positivo confirmado en 24h, después 7d y hasta 30d; no iniciar investigación nueva de productos con más de 30 días de cero confirmado. Stock desconocido, error o dato vencido no equivale a cero ni a disponibilidad actual.
- Conservar fichas existentes aunque un producto salga de la prioridad; reusar solo evidencia de variante exacta. No reabrir una tarea por cambios de precio/stock ni repetir por proveedor. Reservar una tarea por variante, buscar exclusivamente atributos faltantes o conflictos concretos.
- Usar datos locales, staging, especificaciones autorizadas de distribuidores y fabricante, cachés y perfiles existentes antes de consultar externamente. Datos de distribuidor, títulos explícitos y fuentes secundarias permitidas son REPORTED, no VERIFIED por defecto. Respetar permisos y límites; no eludir 403/429 ni barreras de acceso. Si una fuente falla, guardar parcial/motivo y continuar con otros candidatos autorizados.

## 3. Taxonomía, perfiles y cobertura
- Usar la taxonomía maestra homologada y los perfiles técnicos V3 versionados del sistema, con códigos canónicos, equivalencias contextuales y fuente de cada valor. Los diccionarios históricos sirven para conciliación, no para crear catálogos paralelos.
- Mantener perfiles uniformes por subcategoría; para familias técnicas complejas como laptops, impresoras, monitores, servidores, componentes y red, definir al menos 15 características relevantes cuando aplique (o el mínimo superior documentado en el perfil). Para productos sencillos, usar los campos pertinentes y justificar excepciones. No inventar ni rellenar atributos irrelevantes para alcanzar una cuota.
- Distinguir P0 obligatorio, recomendado y opcional. Un perfil con muchos campos no significa ficha llena. Un valor ausente es MISSING / Sin información (no cero, no falso y no cumplimiento); NOT_APPLICABLE exige justificación; CONFLICT queda para revisión y no se usa como valor confirmado.
- Conservar valores originales, tipados, unidades, fuente, fecha, alcance de variante, estados VERIFIED/REPORTED/CONFLICT. No degradar VERIFIED con REPORTED; no resolver discrepancias técnicas por mayoría. No confundir capacidad instalada con máxima ni potencia nominal con consumo.
- Medir por marca, PN exacto/variante, categoría, subcategoría y distribuidor y por ventanas de stock. Separar productos únicos de ofertas y valores técnicos; distinguir alguna información, P0 completo con datos utilizables, P0 completamente verificado y perfil completo. Recalcular denominadores tras exclusiones y reportar pendientes por atributo individual, no solo por producto.

## 4. Integración y control de cambios
- Reutilizar el catálogo técnico y su modelo relacional tipado ya probado en desarrollo, sin añadir tablas redundantes ni migraciones innecesarias. MISSING puede proyectarse comparando perfil con valores almacenados, sin materializar valores vacíos.
- Los agentes mantienen salida JSON validada y no escriben SQL. Solo el consumidor del sistema autorizado puede importar; probar en entorno aislado, reconciliar origen/destino, comprobar idempotencia, auditoría, rendimiento y rollback delimitado.
- API privada y Laravel consumen únicamente la proyección técnica elegible del sistema; no realizan consultas directas a mayoristas/fabricantes. Mantener última instantánea válida si el backend no responde. La exclusión se aplica al consumo técnico; no altera catálogo comercial ni publicaciones existentes automáticamente.
- Toda promoción de desarrollo a producción, cambio de esquema productivo o escritura real requiere autorización explícita y plan de rollback. No tocar DB_ST, precios, stock, publicaciones ni procesos de captura.
- Antes de declarar listo: registrar commit de normas aplicado, recuento antes/después de ofertas y maestros, evidencias de exclusión, casos dudosos, pruebas de consultas y cobertura, cero promociones en proyecciones elegibles y conservación de productos normales con oferta válida. No confundir preparación técnica con autorización de producción.
