# Especificación funcional integral del catálogo S-TECH — v1.0

**Estado:** norma funcional propuesta para revisión.  
**Fecha:** 15-12-2026.  
**Base de diseño:** auditoría de solo lectura de DB_DISTRIBUIDORES en PC020 y reglas operativas de S-TECH.  
**No autoriza:** DDL, escrituras, publicación, cambios de precios, stock, ERP ni canales.

## 1. Resultado que debe conseguirse

S-TECH debe tener un catálogo de abastecimiento donde cada variante comercial exacta tenga una identidad maestra, aunque la ofrezcan varios distribuidores, cambie su precio, se agote o deje de aparecer temporalmente.

Para cada producto se debe poder responder:

1. ¿Qué producto exacto es?
2. ¿Cuál es su fabricante y Part Number real?
3. ¿Qué variante es: capacidad, color, región, revisión, idioma, presentación, configuración?
4. ¿Qué distribuidores lo ofrecen y con qué código propio?
5. ¿Qué stock reporta cada proveedor, en qué ubicación y cuándo fue observado?
6. ¿Qué precio reporta cada proveedor, en qué moneda y con qué tratamiento tributario?
7. ¿Qué especificaciones están comprobadas y con qué fuente?
8. ¿Qué imágenes oficiales corresponden a esa variante?
9. ¿En qué categoría y subcategoría normalizadas debe aparecer?
10. ¿Qué filtros deben mostrarse en la tienda?
11. ¿Qué datos faltan, están vencidos, son ambiguos o están en conflicto?
12. ¿Qué agente realizó la evaluación y qué evidencia utilizó?

El catálogo no se considera completo por tener muchos vínculos o fotografías. Se considera completo cuando cada oferta está contabilizada y cada dato tiene estado, origen y trazabilidad.

## 2. Alcance

### Incluido

Los cinco distribuidores conectados a este catálogo:

- Deltron
- Compudiskett
- Intcomex
- Ingram
- Igarashi

Se incluyen productos activos con stock positivo, stock cero, sin stock confirmado o con observación temporalmente ausente. Se incluyen bienes, componentes, consumibles, repuestos, bundles, licencias, software y servicios que formen parte de los catálogos de esos distribuidores.

### Excluido

- Publicaciones de marketplaces y canales de venta.
- Inventario propio del ERP.
- Pedidos, facturas, guías, kardex y movimientos del ERP.
- Precios finales de venta al público y márgenes comerciales.
- Automatización de publicación de productos.
- Consulta directa a mayoristas desde Laravel.
- Cualquier modificación de producción no autorizada.

La tienda web puede consumir información ya normalizada mediante la arquitectura aprobada, pero el catálogo de distribuidores no debe convertirse en un proceso que publique automáticamente o mezcle fuentes comerciales distintas.

## 3. Entidades del dominio

### 3.1 Producto maestro

Identidad estable de una variante vendible exacta. Sus datos no cambian por precio, stock, distribuidor o canal.

Campos conceptuales:
- identificador interno estable;
- fabricante normalizado;
- Part Number de fabricante original y normalizado;
- GTIN validado cuando exista;
- nombre canónico;
- categoría, subcategoría y tipo de artículo;
- familia de producto, separada de la variante;
- firma de variante;
- estado de identidad;
- fecha de creación y actualización.

### 3.2 Oferta de distribuidor

Registro que un proveedor mantiene en su propio catálogo. Tiene su identificador interno y código externo.

Debe conservar:
- distribuidor;
- código externo del proveedor;
- mini código, código de ficha u otros códigos propios;
- marca, Part Number, EAN, UPC y nombre originales;
- categoría y subcategoría originales;
- atributos sin transformar;
- estado de la oferta;
- producto maestro vinculado, si está validado;
- fechas de primera y última observación.

Una oferta no es el producto maestro. Varios códigos de proveedor pueden apuntar a un mismo maestro, pero no deben agregarse hasta comprobar que no son duplicados o presentaciones distintas.

### 3.3 Familia de producto

Agrupa modelos relacionados para navegación, filtros o análisis. No sustituye a la identidad de variante.

Ejemplo conceptual: una familia de laptops puede contener variantes con diferentes CPU, RAM, SSD, pantalla, teclado y región. Cada variante vendible tiene su propio maestro.

### 3.4 Identificadores

Cada identificador debe tener tipo, valor original, valor normalizado, validez, fuente, fecha y alcance. Distinguir:
- Part Number de fabricante;
- GTIN/EAN/UPC;
- código externo del distribuidor;
- mini código;
- código de ficha;
- modelo comercial;
- código de familia.

Nunca tratar el código externo del proveedor como Part Number del fabricante.

### 3.5 Evidencia

Documento, página o dato que sustenta un campo. La evidencia se registra por atributo, no solamente por producto.

### 3.6 Observación comercial

Captura temporal de precio, stock, ubicación, moneda, impuestos, disponibilidad y calidad de captura. No forma parte de la identidad.

### 3.7 Activo multimedia

Imagen u otro recurso asociado a una variante, con URL de origen, fabricante, Part Number verificado, hash, formato, dimensiones, fecha y estado.

## 4. Principios de identidad

1. Un maestro representa una variante exacta.
2. El nombre comercial no identifica por sí solo.
3. La similitud textual solo crea candidatos.
4. Un identificador de fabricante debe conservar su forma original.
5. La normalización no debe borrar sufijos regionales, color, revisión, capacidad, idioma o presentación.
6. Los atributos críticos contradictorios bloquean la fusión.
7. La ausencia de un atributo no demuestra equivalencia.
8. Los identificadores deben validarse antes de usarse.
9. Un mismo producto puede tener múltiples ofertas, pero cada oferta pertenece a un solo distribuidor.
10. Stock cero no elimina producto, maestro ni oferta histórica.
11. Una familia no debe confundirse con una variante.
12. La identidad de catálogo no autoriza publicación en ningún canal.

## 5. Jerarquía de evidencia de identidad

Orden de evaluación:

1. GTIN válido, corroborado con fabricante y variante.
2. Marca de fabricante normalizada + Part Number exacto y único.
3. Part Number alternativo documentado oficialmente por el fabricante.
4. Fuente oficial que demuestra equivalencia exacta entre códigos.
5. Coincidencia de atributos técnicos críticos.
6. Nombre, descripción, similitud semántica o coincidencia de familia: solo candidatos.

Un GTIN coincidente no permite ignorar una contradicción explícita de marca, región, presentación o variante. Un Part Number idéntico con dos marcas incompatibles debe revisarse.

### Estados de decisión

- VINCULO_CONFIRMADO: evidencia suficiente y sin conflicto crítico.
- CANDIDATO: coincidencia plausible que aún no demuestra equivalencia.
- REVISION_HUMANA: evidencia incompleta, duplicidad o ambigüedad.
- CONFLICTO: evidencia contradictoria.
- NUEVO_MAESTRO_PROPUESTO: identidad no encontrada, suficientemente descrita.
- SIN_IDENTIFICADOR: no existe identificador fiable.
- INACTIVO_HISTORICO: oferta ya no está activa, pero se conserva.

No convertir una puntuación numérica en aprobación automática si falta la evidencia exigida.

## 6. Categorías y clasificación

La taxonomía canónica está definida en docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md y data/taxonomy_v1.json.

Reglas:
- conservar categoría/subcategoría original del proveedor;
- clasificar por función real del artículo;
- usar categoría de origen como pista, no como verdad;
- identificar tipo de artículo: producto, consumible, repuesto, bundle, licencia, software, servicio o material promocional;
- permitir categoría pendiente con motivo;
- no clasificar todo lo de una marca en una sola categoría;
- no forzar productos ambiguos a "Otros" para ocultar pendientes.

La clasificación debe resolver el producto concreto. Una memoria RAM no debe terminar en almacenamiento solo porque el proveedor la ubicó allí; un escáner no debe clasificarse como impresora sin distinguir su tipo.

## 7. Atributos y especificaciones

Cada atributo debe tener:
- código canónico;
- nombre visible;
- categoría/subcategoría aplicable;
- tipo de dato;
- unidad normalizada;
- valor original;
- valor normalizado;
- fuente y fecha;
- nivel de verificación;
- si es crítico para identidad;
- si se usa como filtro;
- si es obligatorio o recomendado.

No completar valores desconocidos mediante suposiciones. "No informado" no equivale a "No". "Compatible con" no equivale a "incluido". Capacidad máxima no equivale a capacidad instalada.

### Separación de atributos

- Identidad: modelo, Part Number, GTIN, revisión.
- Configuración técnica: CPU, RAM, capacidad, interfaz, resolución, etc.
- Comercial: garantía, presentación, cantidad por pack.
- Compatibilidad: modelos y accesorios compatibles.
- Logística: peso, dimensiones de empaque y unidad de venta.
- Oferta: stock, ubicación, precio y disponibilidad.
- Ruido de interfaz: textos de botones, formularios, alertas o campos de contacto; nunca deben ser especificaciones.

## 8. Fuentes, verificación y trazabilidad

Prioridad:
1. página oficial del fabricante para el modelo exacto;
2. ficha técnica, manual o documento oficial;
3. portal regional oficial;
4. documentación oficial de soporte;
5. ficha del distribuidor como fuente secundaria de oferta;
6. otra fuente solo como pista de investigación.

Cada afirmación importante debe guardar URL, título, tipo de fuente, oficialidad, fecha de consulta, campos sustentados y resultado. Una página del distribuidor no se etiqueta como página oficial del fabricante.

No utilizar snippets de buscadores como prueba definitiva. Si una página cambió o desapareció, conservar la fecha y el resultado anterior, sin simular verificación vigente.

## 9. Imágenes

Política obligatoria:
- fuentes oficiales del fabricante;
- confirmar Part Number, modelo, capacidad, color y revisión;
- prohibido utilizar imágenes de marketplaces;
- no usar imágenes de una variante similar como sustituto;
- conservar URL de origen, hash y datos de validación;
- salida WebP, máximo 1200 × 1200 px, sin deformar ni recortar información esencial;
- conservar el recurso original y la versión optimizada cuando sea posible;
- no duplicar una misma foto para aparentar una galería completa.

Objetivos de galería:
- laptops: 4–6 imágenes;
- desktops y mini PC: 3–5;
- monitores e impresoras: 3–5;
- componentes: 3–5;
- accesorios: 2–4.

Estos objetivos son metas, no autorización para utilizar imágenes no oficiales. Si el fabricante solo publica una imagen válida, se usa una; se informa la limitación.

## 10. Stock y disponibilidad

Los estados de stock son independientes de la identidad:
- EXACTO: cantidad exacta capturada.
- UMBRAL: cantidad mínima confirmada, por ejemplo "más de 20".
- CERO_CONFIRMADO: cero explícito y captura válida.
- SIN_DATO: no se pudo determinar.
- DESACTUALIZADO: observación fuera del umbral de frescura.
- CAPTURA_INCOMPLETA: proveedor anunció más resultados de los capturados o la consulta fue parcial.
- ERROR: consulta fallida.
- NO_APLICA: producto/servicio sin stock físico.

No convertir error, ausencia, umbral, timeout o captura incompleta en cero. No reemplazar una observación válida con una captura incompleta. Mantener valor bruto, operador, mínimo confirmado, exactitud, ubicación y timestamp.

La frescura se configura por distribuidor y frecuencia real de consulta; no se fija un plazo universal. La pantalla debe mostrar cuándo se observó el dato.

Prioridad geográfica para abastecimiento: Lima primero, luego otras ubicaciones, y finalmente ubicación desconocida. No ocultar provincias ni asumir que una ubicación desconocida es Lima.

## 11. Precio y costo

Mantener separados:
- monto bruto capturado;
- monto sin impuestos;
- monto con impuestos;
- moneda;
- tasa tributaria;
- impuesto informado;
- tipo de precio;
- fecha de observación;
- estado de interpretación.

No aplicar IGV dos veces ni asumir moneda. Si la fuente no permite identificar precio neto, marcar IGV_PENDIENTE. La lógica existente de product_tax.py debe conservarse y documentarse; los agentes no pueden recalcular o modificar precios de producción.

El costo de distribuidor no es precio de venta. Márgenes, tipo de cambio de venta, promociones y precios por canal son políticas comerciales externas al maestro.

## 12. Filtros y búsqueda

El catálogo web debe utilizar filtros dinámicos por categoría y subcategoría, preferentemente en panel lateral izquierdo.

Reglas:
- mostrar solo atributos aplicables a la categoría;
- ocultar filtros sin valores disponibles;
- mostrar cantidades de resultados;
- normalizar unidades y rangos;
- permitir múltiples selecciones donde corresponda;
- no ofrecer filtros que dependan de datos no confiables;
- distinguir RAM instalada de RAM máxima;
- distinguir SSD SATA de NVMe;
- distinguir capacidad de almacenamiento de memoria RAM;
- distinguir stock exacto de stock por umbral;
- no mezclar características de familia con las de la variante concreta.

La matriz de filtros está en docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md.

## 13. Contenido de ficha y SEO

Nombre canónico:
**Tipo de producto + Marca + Modelo/Part Number + atributo diferenciador comprobado.**

Ejemplo estructural: "Laptop Lenovo ThinkPad [modelo] – Core Ultra 7, 32 GB RAM, SSD 1 TB". Solo incluir características sustentadas.

La descripción debe:
- identificar el modelo exacto;
- resumir uso y funciones sin promesas inventadas;
- presentar especificaciones normalizadas;
- separar contenido incluido y compatibilidad;
- evitar repetir palabras clave;
- conservar garantía solo si la fuente permite determinarla;
- incluir título SEO y meta descripción sin añadir atributos no verificados;
- utilizar alt text descriptivo para imágenes.

No copiar descripciones completas de fabricantes o distribuidores sin revisar derechos y calidad. Redactar contenido original basado en datos verificados.

## 14. Agentes y Skills

Los agentes y sus responsabilidades están definidos en docs/ARQUITECTURA_AGENTES_SKILLS.md y agents/manifest.json. Cada Skill se encuentra en skills/<nombre>/SKILL.md.

Ningún agente puede aprobar sus propios cambios de producción. El coordinador distribuye trabajo; no modifica datos. Identidad, variantes, taxonomía, investigación, extracción, imágenes, stock/precio y QA son responsabilidades separadas.

Las instrucciones del repositorio no se ejecutan mágicamente: el entorno de cada agente debe cargar AGENTS.md y la Skill que le corresponda. La integración se verificará antes de automatizar.

## 15. Arquitectura técnica

- Los conectores de distribuidores conservan sus adaptadores y modelos de origen.
- La normalización se realiza en PC020/servicio interno autorizado.
- Laravel no consulta mayoristas directamente.
- No exponer el puerto local 8787 a Internet.
- La tienda debe poder seguir operando con la última información persistida si PC020 no está disponible.
- La API interna entrega catálogo y ofertas normalizadas; no expone credenciales de proveedores.
- Separar ingestión, identidad, enriquecimiento, imágenes, stock/precio y publicación.
- No crear dependencias de tiempo real de la tienda con el navegador de scraping.

## 16. Modelo de datos futuro

Antes de modificar tablas se debe diseñar:
- maestro de producto/variante;
- ofertas por distribuidor;
- identificadores múltiples;
- taxonomía versionada;
- definiciones y valores de atributos;
- evidencia por campo;
- activos multimedia;
- familia y relación variante;
- observaciones de stock y precio;
- decisiones de identidad y auditoría.

Reutilizar tablas existentes cuando el modelo y las restricciones lo permitan. No duplicar datos ya mantenidos correctamente por los conectores. Ingram debe incorporarse mediante una vista/contrato unificado o vínculo explícito, no mediante copia destructiva de su esquema.

## 17. Flujo operativo

1. Inventario completo y solo lectura.
2. Normalización sin alterar el dato original.
3. Validación de identificadores y marca.
4. Generación de candidatos de identidad.
5. Comparación de variantes.
6. Revisión de conflictos y duplicados.
7. Clasificación en taxonomía.
8. Extracción de atributos.
9. Investigación oficial.
10. Validación de imágenes.
11. Auditoría integral.
12. Dry-run reproducible.
13. Prueba en réplica/staging.
14. Revisión humana.
15. Aprobación expresa.
16. Despliegue controlado con respaldo y reversión.
17. Verificación posterior y reporte.

## 18. Criterios de aceptación

- 100 % de las ofertas activas contabilizadas en un estado.
- 0 vínculos automáticos con conflictos críticos.
- 100 % de vínculos automáticos respaldados por evidencia reproducible.
- 100 % de atributos publicados con fuente o estado explícito de no verificado.
- 100 % de categorías asignadas o pendientes justificadas.
- 0 imágenes de marketplaces.
- 0 registros perdidos por stock cero.
- 0 stock agregado de ofertas duplicadas sin resolución.
- 0 cambios en precio, stock, ERP o canales por Skills de catálogo.
- 0 escrituras de producción en fases de dry-run.
- Todos los resultados con run_id, timestamp y versión de normas.

## 19. Versionado y cambios

Taxonomía, diccionario de atributos, reglas de identidad y Skills deben tener versión. Un cambio incompatible requiere:
- propuesta;
- motivo y ejemplos;
- análisis de impacto;
- migración/retrocompatibilidad;
- pruebas;
- aprobación;
- registro de versión.

No cambiar una regla global por resolver un solo producto.
