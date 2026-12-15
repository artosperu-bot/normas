> **Nota de vigencia:** este documento fue la propuesta inicial. La especificación integral y los documentos especializados v1.0-draft amplían y precisan las reglas. Para agentes, usar como norma principal [ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md](ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md), junto con identidad, taxonomía, ofertas, fuentes y QA. Este borrador no autoriza cambios en producción.

# Propuesta de catálogo maestro S-TECH — v0.1

**Estado: BORRADOR PARA VALIDACIÓN.**  
Este documento define la lógica funcional. No autoriza cambios de esquema ni escrituras en DB_DISTRIBUIDORES.

## 1. Objetivo y alcance

Construir una identidad única y verificable para cada producto/variante que ofrecen los distribuidores conectados a S-TECH:

- Deltron
- Compudiskett
- Intcomex
- Ingram
- Igarashi

El objetivo es saber qué producto es, qué distribuidores lo ofrecen, qué códigos usan, qué especificaciones están comprobadas y qué disponibilidad/precio reporta cada proveedor.

No se incorporan aquí marketplaces, canales de venta ni stock propio ERP. No se debe llamar a los mayoristas desde Laravel: el catálogo recibe la información del sistema de distribuidores/API interna definida por S-TECH.

## 2. Principio de datos

Separar cuatro conceptos:

### 2.1 Producto maestro

Representa el producto comercial exacto, identificado por fabricante, Part Number y variante. Tiene una identidad estable aunque cambien los proveedores, el precio o el stock.

### 2.2 Oferta del distribuidor

Representa el registro concreto que mantiene un proveedor: código externo, Part Number reportado, marca, nombre, categoría original y demás datos de origen. Una oferta pertenece a un solo distribuidor y puede vincularse a un producto maestro.

### 2.3 Observación comercial

Representa una captura temporal de stock, ubicación y precio. Nunca debe modificar la identidad del producto.

### 2.4 Familia de producto

Agrupa modelos relacionados para navegación o análisis, pero no reemplaza al producto maestro. Por ejemplo, una familia de laptops puede contener variantes con distinta RAM, SSD, pantalla, teclado o región.

## 3. Qué productos entran al catálogo

Incluir todos los registros activos del catálogo de los cinco distribuidores, tengan stock positivo, cero o sin disponibilidad confirmada.

- Stock cero no significa producto inexistente.
- Un proveedor sin stock puede volver a ofrecer el mismo producto.
- Una oferta desaparecida debe conservarse en histórico y cambiar de estado según evidencia y política de ciclos.
- Servicios, licencias, consumibles, repuestos, bundles y merchandising no se deben borrar: se identifican mediante tipo de artículo y categoría propios.
- Los registros inválidos o sin identificador quedan en revisión, no se descartan silenciosamente.

## 4. Reglas de identidad y vinculación

### 4.1 Datos que se conservan

Para cada oferta guardar por separado:

- marca original y marca normalizada;
- Part Number original y Part Number normalizado;
- EAN/UPC original y GTIN validado;
- código externo del distribuidor;
- nombre y descripción originales;
- categoría/subcategoría originales;
- atributos originales;
- proveedor y fechas de observación.

Nunca sobrescribir la evidencia original con una normalización.

### 4.2 Jerarquía de evidencia

1. **GTIN/EAN/UPC válido:** validar longitud y dígito de control. Una coincidencia puede sustentar identidad si fabricante y variante no presentan conflictos.
2. **Marca normalizada + Part Number exacto:** evidencia fuerte cuando el fabricante y la variante coinciden y el identificador es único.
3. **Equivalencia de formato del Part Number:** usar solo para encontrar candidatos. La eliminación de guiones/espacios no constituye prueba suficiente por sí sola; se requiere corroboración de GTIN, fuente oficial o evidencia de fabricante.
4. **Fuente oficial del fabricante:** página de producto, ficha técnica o documento oficial que confirme el modelo y la variante.
5. **Nombre o descripción similar:** únicamente genera candidatos. Nunca autoriza una vinculación automática.

El código externo del distribuidor identifica su oferta; no es el Part Number del fabricante.

### 4.3 Normalización conservadora

- Normalizar mayúsculas, espacios repetidos y caracteres Unicode.
- Conservar el Part Number original.
- Mantener sufijos regionales, códigos después de #, barras, puntos, revisiones y terminaciones.
- No eliminar automáticamente sufijos como ABM, AC3, BES, códigos de color, capacidad, región o teclado.
- Mantener un campo auxiliar de comparación de formato, sin usarlo como identidad definitiva.
- Normalizar marcas mediante un diccionario de alias respaldado por evidencia. No fusionar marcas o submarcas por intuición.

Ejemplos que requieren diccionario auditado: HP/HEWLETT PACKARD, Lenovo/Lenovo-ThinkPad/Lenovo-Idea, Logitech/Logitech G/Logitech VC, ADATA/A-DATA/ADATA TECHNOLOGY y TEAMGROUP/TEAM GROUP. HPE no debe convertirse automáticamente en HP. MI, Redmi y otras denominaciones deben revisarse antes de unificarse.

### 4.4 Decisiones posibles

- **VINCULAR_AUTOMATICAMENTE:** evidencia fuerte, identificador único y cero conflictos críticos.
- **REVISAR:** candidato plausible, pero falta evidencia o existen duplicados.
- **CREAR_NUEVO_MAESTRO:** identidad nueva suficientemente sustentada.
- **BLOQUEAR_CONFLICTO:** GTIN, fabricante o variante incompatible.
- **SIN_IDENTIFICADOR:** Part Number/GTIN ausente o inválido.
- **INACTIVO_HISTORICO:** el proveedor dejó de ofrecerlo; conservar su trazabilidad.

La puntuación de confianza no sustituye el tipo de evidencia. Un registro con confianza de fila 95 no prueba que coincida con otro proveedor.

### 4.5 Casos que nunca se fusionan automáticamente

- Diferente capacidad de RAM o almacenamiento.
- Diferente procesador, GPU, chipset o revisión de hardware.
- Diferente color cuando identifica una variante comercial.
- Diferente idioma/distribución de teclado o región.
- Diferente condición: nuevo, reacondicionado, usado u open-box.
- Diferente voltaje, conectividad o configuración relevante.
- Diferente cantidad de unidades, pack o contenido del bundle.
- GTIN incompatibles sin explicación oficial.
- Dos registros ambiguos del mismo proveedor.

Si un dato crítico falta, la decisión es REVISAR; no asumir que ambas variantes son iguales.

## 5. Variantes y bundles

Un producto maestro equivale a una variante vendible exacta.

Ejemplos:

- Laptop 8 GB y laptop 16 GB: maestros distintos.
- SSD 512 GB y SSD 1 TB: maestros distintos.
- Monitor negro y monitor blanco: maestros distintos si el fabricante los identifica como variantes diferentes.
- Cartucho individual y pack de tres: maestros distintos.
- Mismo producto y mismo contenido, pero precio promocional distinto: mismo maestro; la promoción pertenece a la oferta.
- Bundle de productos diferentes: maestro de tipo BUNDLE con composición explícita; no fusionarlo con el producto individual.

No inferir que dos Part Numbers son equivalentes por compartir el nombre de familia.

## 6. Taxonomía central propuesta

La categoría del maestro será propia de S-TECH. La categoría original del proveedor se conserva como dato de origen.

| Categoría maestra | Subcategorías iniciales |
|---|---|
| Computadoras | Laptops, desktops, all-in-one, mini PC, workstations, tablets |
| Servidores y datacenter | Servidores, almacenamiento empresarial, racks y accesorios |
| Componentes | Procesadores, placas madre, RAM, tarjetas de video, fuentes, cases, refrigeración |
| Almacenamiento | SSD SATA, SSD NVMe, HDD interno/externo, USB, tarjetas de memoria |
| Impresión y digitalización | Impresoras, multifuncionales, escáneres, térmicas, etiquetas, plotters |
| Consumibles | Tintas, tóner, cintas, tambores, papel y medios |
| Monitores y pantallas | Monitores, pantallas profesionales, televisores |
| Proyección | Proyectores y accesorios |
| Redes y comunicaciones | Routers, switches, access points, adaptadores, cableado, fibra y comunicaciones |
| Periféricos y accesorios | Teclados, mouse, webcams, docks, hubs, cables, cargadores, maletines |
| Audio y video | Audífonos, headsets, parlantes, micrófonos, videoconferencia y streaming |
| Seguridad | CCTV, cámaras, NVR/DVR, control de acceso, intrusión, intercom y detección |
| Energía | UPS, estabilizadores, PDU, protectores, baterías y power banks |
| Dispositivos móviles | Smartphones, celulares y accesorios propios de esta categoría |
| Software y licencias | Sistemas, antivirus, licencias y suscripciones |
| Repuestos | Piezas y repuestos identificados por equipo compatible |
| Muebles y oficina | Mobiliario y equipamiento de oficina |
| Servicios | Servicios comercializados por los distribuidores |
| Otros / por clasificar | Solo temporal; requiere motivo y revisión |

### Regla de clasificación

Clasificar por la función real del artículo, no por la categoría de origen. Usar nombre, Part Number, especificaciones y fuente oficial.

Ejemplos observados en la base:

- Hay módulos RAM dentro de la categoría de origen Almacenamiento.
- Hay power banks dentro de Celulares.
- Hay audífonos dentro de ACC. DE COMPUTO.
- Hay escáneres y consumibles dentro de IMPRESION.
- Hay bundles dentro de COMPUTADORAS.

Por ello, la categoría del distribuidor es una pista, no una decisión final.

## 7. Atributos técnicos por categoría

Cada categoría tendrá un esquema de atributos tipados y normalizados. Los campos ausentes se dejan nulos y se marcan como pendientes; no se inventan.

- **Laptops/desktops:** modelo, CPU, generación, RAM/capacidad/tipo/velocidad, almacenamiento/tipo/capacidad, pantalla, resolución, GPU, sistema operativo, teclado, región y color.
- **Componentes:** tipo, socket, chipset, formato, CPU, núcleos, RAM, VRAM, potencia, conectores y revisión.
- **Almacenamiento:** tecnología, interfaz, formato, capacidad, NAND, lectura/escritura, TBW, MTBF y temperatura.
- **Impresoras/escáneres:** tecnología, funciones, formato, velocidad, resolución, conectividad, ADF, dúplex, ciclo de trabajo y consumibles compatibles.
- **Monitores:** pulgadas, resolución, panel, frecuencia, respuesta, brillo, color y puertos.
- **Redes:** tipo, estándar, throughput, bandas, puertos, PoE, antenas y administración.
- **Energía:** topología, VA, W, entrada/salida, regulación, batería, autonomía y tomas.
- **Seguridad:** tipo, resolución, sensor, lente, IR, IP, canales, almacenamiento y protocolos.
- **Móviles:** modelo, región, color, RAM, almacenamiento, pantalla, conectividad y batería.
- **Periféricos/audio:** conexión, interfaz, distribución de teclado, compatibilidad, micrófono, controles y dimensiones.
- **Consumibles/repuestos:** Part Number, color, presentación, rendimiento y modelos compatibles.
- **Software/servicios:** edición, alcance, número de usuarios/equipos, duración, región y condiciones.

La matriz definitiva se documentará por subcategoría y se usará para filtros inteligentes.

## 8. Investigación y fuentes

Prioridad de evidencia:

1. Página oficial del fabricante correspondiente al modelo exacto.
2. Ficha técnica o manual oficial.
3. Catálogo o documentación oficial regional.
4. Datos estructurados del distribuidor, identificados como fuente secundaria.
5. Otras fuentes solo para investigación auxiliar, nunca para reemplazar una evidencia oficial disponible.

Cada dato verificado debe guardar fuente, fecha, campo sustentado y estado de verificación.

### Imágenes

- Utilizar páginas y recursos oficiales del fabricante.
- Confirmar Part Number, capacidad, color y revisión.
- No utilizar fotografías de marketplaces.
- Publicar imágenes optimizadas en WebP, máximo 1200 × 1200 px.
- Si no existe imagen oficial verificable, dejar IMAGE_PENDING.

No reutilizar una imagen de una variante parecida.

## 9. Stock y precios: reglas separadas

- Stock y precio pertenecen a la oferta del distribuidor, nunca a la identidad maestra.
- Registrar valor original, valor normalizado, moneda, tipo de precio, impuestos y fecha de observación.
- Diferenciar stock exacto y stock por umbral.
- Un dato antiguo o una consulta fallida no equivale a cero.
- Una captura incompleta no debe reemplazar el último dato válido.
- No sumar dos códigos del mismo proveedor hasta resolver si son ofertas distintas o duplicados.
- La normalización de precio debe respetar la lógica tributaria ya implementada, incluyendo la estructura separada de Ingram.
- Los agentes de identidad, clasificación e imágenes no pueden modificar stock ni precio.

## 10. Estados independientes

Cada dimensión debe tener su propio estado:

- **Identidad:** validada, pendiente, conflicto, sin identificador, no encontrada, inactiva.
- **Clasificación:** clasificada, pendiente, revisar.
- **Especificaciones:** verificadas, parciales, pendientes, conflicto.
- **Imágenes:** validadas, pendientes, conflicto.
- **Oferta:** activa, sin stock, sin observación reciente, incompleta, inactiva.
- **Precio:** vigente, desactualizado, ausente, inválido.

No reducir todo a un único estado general.

## 11. Agentes y Skills previstas

- **Coordinador de catálogo:** distribuye tareas, controla dependencias y no aprueba escrituras.
- **Identidad de producto:** encuentra candidatos y propone vínculos con evidencia.
- **Validador de variantes:** compara atributos críticos y bloquea fusiones incorrectas.
- **Clasificador:** asigna categoría/subcategoría y tipo de artículo.
- **Investigador de fabricante:** verifica modelo, Part Number y fuentes oficiales.
- **Extractor técnico:** convierte fichas y descripciones en atributos normalizados.
- **Curador de imágenes:** valida fotografías oficiales y variantes.
- **Auditor QA:** busca duplicados, conflictos, datos faltantes y trazabilidad.
- **Agente de stock/precio:** trabaja solo sobre observaciones de ofertas, sin alterar identidad.

Los agentes deben intercambiar decisiones estructuradas, no párrafos ambiguos. Cada decisión debe incluir registro fuente, candidato, evidencia, conflictos, motivo y necesidad de revisión humana.

## 12. Flujo de ejecución

1. Inventario de solo lectura de los cinco distribuidores.
2. Validación de identificadores, marcas, códigos y duplicados.
3. Dry-run de identidad y variantes.
4. Clasificación con taxonomía S-TECH.
5. Extracción y verificación de especificaciones oficiales.
6. Búsqueda y validación de imágenes oficiales.
7. Auditoría de calidad y reporte de pendientes.
8. Prueba en réplica/staging.
9. Revisión y aprobación expresa.
10. Escritura controlada, con respaldo, auditoría y posibilidad de reversión.

No saltar de dry-run a producción.

## 13. Criterios de aceptación

- El 100 % de las ofertas activas debe terminar contabilizado: vinculada, candidata a nuevo maestro, pendiente, conflicto o inválida con motivo.
- Ninguna variante con conflicto crítico puede vincularse automáticamente.
- Cada vínculo automático debe tener evidencia reproducible.
- Se conserva el código y la información original de cada distribuidor.
- El stock cero no borra el producto.
- Los duplicados del mismo proveedor no inflan la disponibilidad.
- Categoría, especificaciones, imagen e identidad tienen estados separados.
- Ningún agente inventa datos para completar campos.
- No hay escrituras en producción sin autorización.

## 14. Diseño físico pendiente

La tabla actual PRD_PRODUCTO_MAESTRO contiene identidad básica, pero no cubre por sí sola taxonomía, atributos técnicos, fuentes, imágenes, familias ni auditoría de decisiones.

Antes de modificar DB_DISTRIBUIDORES se debe diseñar y revisar si conviene ampliar el modelo mediante tablas relacionadas para:

- taxonomía y atributos;
- atributos del producto maestro;
- alias de marcas;
- fuentes/evidencias por campo;
- imágenes y su procedencia;
- relaciones de familia/variante;
- decisiones y auditoría de identidad.

No alterar el esquema hasta completar el diseño físico, las claves, índices, restricciones y pruebas de compatibilidad.

## 15. Decisiones propuestas para validar

1. Incluir todos los productos activos de los cinco distribuidores, aunque no tengan stock.
2. Crear un maestro por variante comercial exacta.
3. Mantener servicios, licencias, repuestos, consumibles y bundles como tipos de artículo diferenciados.
4. No permitir fusiones automáticas basadas únicamente en nombre o similitud de formato del Part Number.
5. Mantener todos los procesos en dry-run hasta aprobación.
