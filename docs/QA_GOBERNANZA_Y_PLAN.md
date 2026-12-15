# QA, gobernanza y plan de implementación

## 1. Gobernanza

- AGENTS.md es la instrucción común.
- La especificación funcional define el comportamiento.
- Taxonomía y diccionario tienen versión.
- Skills definen procedimientos especializados.
- Los conectores conservan contratos de origen.
- Toda decisión de identidad se audita.
- El usuario autoriza cualquier escritura de producción.

## 2. Puertas de seguridad

### P0 — lectura
Solo SELECT, lectura de archivos y análisis. Sin cambios en DB, ERP, tienda ni distribuidores.

### P1 — dry-run
Generar candidatos, mapeos, atributos y reportes. No escribir datos de negocio. Los resultados se guardan en artefactos de prueba aprobados, no en producción.

### P2 — réplica/staging
Aplicar cambios en una réplica controlada. Comparar antes/después, tiempos, duplicados y compatibilidad.

### P3 — aprobación
Presentar cantidad de altas, vínculos, reclasificaciones, imágenes, conflictos, reversión y riesgos. Requiere aprobación explícita.

### P4 — producción
Migración transaccional, respaldo, lotes pequeños, idempotencia, auditoría y rollback. Verificación posterior.

## 3. Pruebas mínimas

### Identidad
- PN exacto + misma marca;
- PN compacto coincidente pero no exacto;
- GTIN válido e inválido;
- conflicto GTIN;
- marca incompatible;
- sufijo regional;
- revisión distinta;
- duplicado del mismo proveedor;
- producto sin identificador.

### Variantes
- RAM diferente;
- SSD diferente;
- teclado distinto;
- color distinto;
- condición diferente;
- pack/bundle diferente;
- accesorio compatible;
- misma familia, modelo distinto.

### Clasificación
- RAM en categoría Almacenamiento;
- power bank en Celulares;
- scanner en Impresión;
- consumible en Impresoras;
- producto de categoría nula;
- servicio sin stock físico;
- datos inválidos.

### Atributos
- RAM instalada vs máxima;
- capacidad total vs por módulo;
- M.2 vs NVMe;
- SATA vs PCIe;
- VA vs W;
- mAh vs Wh;
- velocidad MHz vs MT/s;
- puerto USB-C vs protocolo Thunderbolt;
- compatible vs incluido.

### Stock
- exacto positivo;
- exacto cero;
- umbral;
- desconocido;
- stale;
- timeout;
- captura incompleta;
- ubicación Lima y provincia;
- oferta duplicada.

### Precio
- USD neto;
- USD bruto con tasa;
- Ingram con tax_amount;
- moneda no USD;
- precio nulo;
- precio cero inválido;
- cambio de tipo de precio.

### Imágenes
- oficial exacta;
- variante equivocada;
- marketplace;
- hash duplicado;
- archivo corrupto;
- WebP correcto;
- imagen baja resolución;
- ausencia de imágenes oficiales.

## 4. Indicadores de calidad

- cobertura de ofertas: vinculadas + candidatas + pendientes + conflicto + inválidas = total;
- tasa de vínculo confirmado;
- tasa de falsos vínculos detectados;
- duplicados por proveedor;
- categorías verificadas/inferidas/pendientes;
- atributos críticos completos por subcategoría;
- atributos con fuente oficial;
- imágenes oficiales verificadas;
- ofertas con stock fresco;
- ofertas con precio comparable;
- errores de captura y recuperación;
- tiempo de procesamiento y coste por agente.

No optimizar solo la tasa de coincidencia: el objetivo prioritario es reducir falsos positivos.

## 5. Reglas de rollback

- snapshot previo;
- migración reversible;
- log de cada cambio;
- identificador de lote;
- checksum de entrada;
- conteo antes/después;
- restauración de vínculo anterior;
- no borrar histórico;
- abortar si conteos no cuadran o aparecen conflictos no previstos.

## 6. Plan de ejecución

### Fase 0 — congelar alcance
Confirmar los cinco distribuidores, exclusiones y reglas de no escritura.

### Fase 1 — auditoría y perfilado
Actualizar conteos, categorías, marcas, identificadores, duplicados, fuentes, imágenes y atributos. No modificar.

### Fase 2 — taxonomía
Validar árbol, tipos de artículo, alias de categorías y matriz de atributos.

### Fase 3 — identidad
Ejecutar matching en seco para las 13,476 ofertas. Generar candidatos y conflictos, sin vincular.

### Fase 4 — normalización técnica
Extraer atributos y fuentes. Separar datos de stock, UI y PII.

### Fase 5 — imágenes
Completar investigación oficial por producto/variante y preparar galerías.

### Fase 6 — QA
Probar casos críticos, revisar duplicados y emitir reporte de cobertura.

### Fase 7 — diseño físico
Definir tablas, claves, restricciones, índices, vistas, contratos API y compatibilidad.

### Fase 8 — réplica/staging
Aplicar en réplica y probar integraciones, rendimiento y reversión.

### Fase 9 — aprobación y producción
Solo con autorización expresa.

## 7. Entregables antes de producción

1. Excel de ofertas con identificadores, proveedores, stock/precio observado y estado.
2. Excel de maestros existentes y candidatos.
3. Tabla de duplicados por proveedor.
4. Tabla de conflictos de marca/PN/GTIN/variante.
5. Mapeo de las categorías de origen a la taxonomía S-TECH.
6. Matriz de atributos y cobertura por categoría.
7. Evidencias oficiales y faltantes.
8. Auditoría de imágenes.
9. Diseño de base de datos y API.
10. Pruebas y plan de reversión.

## 8. Criterio de cierre

El proyecto no se declara terminado por completar una fase o por generar archivos. Se cierra cuando la cobertura está demostrada, los errores críticos están resueltos o explícitamente pendientes, las Skills se ejecutan con contrato válido y la integración aprobada no rompe los sistemas actuales.
