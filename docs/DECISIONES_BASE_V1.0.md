# Decisiones base propuestas — catálogo S-TECH v1.0

Este registro fija los valores por defecto para diseñar y probar. Son decisiones propuestas para dry-run; no equivalen a autorización de escritura ni sustituyen la aprobación del usuario.

| Tema | Regla base | Motivo |
|---|---|---|
| Distribuidores | Deltron, Compudiskett, Intcomex, Ingram, Igarashi | Alcance conectado actual |
| Universo | Todas las ofertas activas, con o sin stock | Stock cambia; identidad permanece |
| Maestro | Una variante vendible exacta por maestro | Evitar fusionar configuraciones |
| Familia | Agrupa modelos relacionados, no reemplaza variante | Navegación y análisis |
| Oferta | Una oferta por registro/código del proveedor | Preservar trazabilidad |
| Duplicados | No sumar hasta resolver | Evitar stock/precio inflado |
| Identidad automática | Solo evidencia fuerte, única y sin conflicto | Reducir falsos positivos |
| Nombre | Solo genera candidatos | Texto puede variar o ser incorrecto |
| GTIN | Validar longitud y checksum | Evitar códigos falsos |
| PN | Conservar sufijos, revisión, región y formato original | Evitar colisiones |
| Categoría | Una categoría primaria canónica | Filtros coherentes |
| Origen | Conservar categoría original | Auditoría y remapeo |
| Atributos | Diccionario tipado por subcategoría | Filtros inteligentes |
| Evidencia | Fuente por atributo | Trazabilidad |
| Imágenes | Solo fabricante oficial, variante exacta | Política de imágenes S-TECH |
| Imágenes salida | WebP, máximo 1200x1200 | Estándar de tienda |
| Stock | Estado exacto/umbral/desconocido/error separado | No inventar disponibilidad |
| Frescura | SLA configurable por distribuidor | Ciclos distintos |
| Ubicación | Priorizar Lima cuando está confirmada | Necesidad de abastecimiento |
| Precio | Separar bruto/neto/impuesto/moneda | Comparación correcta |
| Ingram | Mantener regla tributaria existente y sus límites | No romper product_tax.py |
| Laravel | No consulta mayoristas directamente | Aislamiento y continuidad |
| PC020 | Servicio interno; puerto 8787 no público | Seguridad |
| Caída PC020 | Web usa último dato válido persistido | Continuidad |
| Canales | No mezclar con catálogo de distribuidores | Separación de dominio |
| ERP | Inventario propio separado | Evitar doble conteo |
| Agentes | Roles y Skills independientes | Control de calidad |
| Ejecución | Solo lectura/dry-run | Sin autorización de producción |
| Publicación | No automática | Requiere decisión comercial |

## Decisiones de taxonomía

- Tablet: categoría canónica Dispositivos móviles y wearables.
- Servidores y datacenter: categoría propia, separada de computadoras de usuario.
- Consolas y videojuegos: Gaming.
- Periféricos gamer de PC: Periféricos y accesorios con atributo de uso Gaming.
- Tinta/tóner/ribbon: Consumibles, no impresoras.
- RAM: Componentes, no Almacenamiento.
- USB flash/SD: Almacenamiento.
- Escáner: Impresión y digitalización, subcategoría Escáner.
- Power bank: Energía, no teléfono/celular.
- Repuesto: categoría propia con compatibilidad explícita.
- Servicio/licencia: tipo de artículo no físico.

## Regla de cambio

Si un lote real demuestra que una decisión produce una clasificación incorrecta, proponer un cambio versionado con ejemplos y pruebas. No modificar la norma por una excepción aislada.
