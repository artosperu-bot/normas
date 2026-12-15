# Arquitectura API y consumo web del catálogo

## 1. Separación de responsabilidades

- Los conectores consultan cada distribuidor y conservan sus estructuras originales.
- PC020 consolida, valida, normaliza y expone información por el servicio interno autorizado.
- Laravel consume información interna persistida; no consulta directamente a Deltron, Intcomex, Ingram, Igarashi o Compudiskett.
- La tienda no debe depender de una sesión de navegador de scraping.
- Si PC020 no está disponible, la tienda sigue operando con la última información válida persistida.

## 2. Fronteras

### Ingesta
Cada conector es dueño de:
- autenticación y sesiones;
- captura de catálogo;
- stock y precios originales;
- ubicación;
- control de paginación;
- errores e integridad de respuesta.

### Normalización
El servicio interno:
- conserva datos raw;
- crea campos canónicos;
- ejecuta identidad y clasificación en procesos separados;
- conserva fuentes y fechas;
- genera vistas de producto maestro y ofertas.

### Consumo web
Laravel recibe:
- identidad maestra;
- categoría/subcategoría;
- atributos verificados;
- imágenes aprobadas;
- ofertas habilitadas por política comercial;
- fecha de última observación;
- estados de frescura.

Laravel no recibe credenciales ni necesita acceder a portales de mayoristas.

## 3. Contratos de lectura propuestos

Los siguientes son contratos de diseño, no endpoints implementados ni autorizados:

- GET /v1/catalog/products: búsqueda paginada de maestros.
- GET /v1/catalog/products/{master_id}: detalle del maestro.
- GET /v1/catalog/products/{master_id}/offers: ofertas por distribuidor.
- GET /v1/catalog/taxonomy: categorías/subcategorías.
- GET /v1/catalog/filters: facetas disponibles por categoría/subcategoría.
- GET /v1/suppliers/status: estado de captura por proveedor.

Cada respuesta debe incluir schema_version, generated_at, data_freshness, source_status y request_id. Las ofertas se entregan separadas del maestro.

## 4. Reglas de disponibilidad

- La tienda utiliza última captura válida.
- Un error de PC020 no transforma el stock en cero.
- Una captura incompleta no reemplaza una captura completa.
- La fecha de observación debe acompañar al dato.
- La web no consulta un distribuidor en tiempo real para completar una ficha.
- La caché se invalida por cambio confirmado, no por error de captura.

## 5. Seguridad

- No exponer el puerto local 8787 a Internet.
- Autenticación entre Laravel y servicio interno.
- Permisos de lectura separados de permisos de administración.
- No incluir secretos en payloads.
- Rate limit, logs y validación de entrada.
- No habilitar endpoints de escritura de producto, precio o stock a los agentes.
- Los procesos de catálogo solo pueden proponer cambios durante la fase dry-run.

## 6. Disponibilidad y recuperación

- La base persistida y la caché web son la fuente de continuidad.
- Si PC020 cae, Laravel muestra última información válida y su fecha.
- Al volver PC020, sincronizar diferencias sin duplicar ofertas.
- Reintentos idempotentes.
- Registrar interrupciones y desfase de frescura.
- No disparar consultas masivas simultáneas por reconexión.

## 7. Pruebas antes de producción

- PC020 activo;
- PC020 apagado;
- API interna no disponible;
- credencial inválida;
- proveedor sin respuesta;
- captura incompleta;
- precio nuevo y stock nuevo;
- producto nuevo;
- producto sin stock;
- oferta duplicada;
- dato de Ingram con IGV pendiente;
- respuesta con campos opcionales nulos.

No cambiar arquitectura actual hasta validar el contrato y la compatibilidad con la web existente.
