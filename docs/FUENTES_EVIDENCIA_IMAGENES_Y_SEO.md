# Fuentes, evidencia, imágenes y contenido

> Flujo v2.0: [investigar y persistir en SQL](INVESTIGACION_SQL_DIRECTA_V2.0.md) y [fuentes masivas](FUENTES_MASIVAS_MULTIMARCA.md). Las reglas de esta página son controles de calidad; no ordenan publicar ni generar un archivo por producto.

## 1. Evidencia por campo

Una fuente asociada a un producto no significa que todos sus campos estén verificados. Registrar por cada atributo:
- código del atributo;
- valor observado;
- URL;
- nombre/título de la fuente;
- tipo: página fabricante, ficha técnica, manual, distribuidor;
- es_oficial;
- región/idioma;
- fecha de consulta;
- método de extracción;
- resultado de validación;
- hash o snapshot cuando sea posible.

Una ficha oficial de familia no confirma automáticamente la configuración de cada SKU. La fuente debe corresponder al modelo/Part Number exacto.

## 2. Prioridad de fuentes

1. Página de producto oficial del fabricante.
2. Portal oficial regional del fabricante.
3. Ficha técnica, manual o documento oficial descargable.
4. Catálogo oficial de fabricante.
5. Distribuidor: fuente secundaria para código, precio, stock y descripción comercial.
6. Fuente externa auxiliar: solo genera pista y debe marcarse como no oficial.

No tratar una página de Deltron, Intcomex, Ingram, Compudiskett o Igarashi como página oficial del fabricante. Puede servir para identificar una oferta, no para etiquetar una especificación como confirmada por el fabricante.

## 3. Investigación del fabricante

Procedimiento:
1. Normalizar marca y PN sin borrar sufijos.
2. Buscar PN exacto en portal oficial.
3. Revisar región, color, capacidad, revisión y configuración.
4. Abrir ficha técnica/manual.
5. Comparar valores del proveedor con fuente oficial.
6. Guardar URL y campos confirmados.
7. Si no se encuentra el PN, buscar modelo/familia como candidato y marcar verificación pendiente.
8. No inventar URL ni dar por oficial un dominio no comprobado.

## 4. Imágenes

### Fuentes permitidas
- dominios oficiales del fabricante;
- repositorios de imágenes oficiales;
- páginas de producto oficiales;
- portales oficiales de soporte/descargas cuando el recurso sea del producto exacto.

### Fuentes prohibidas
- marketplaces;
- fotos de vendedores;
- imágenes de productos parecidos;
- imágenes de búsqueda sin confirmar el origen;
- renders generados para completar galerías.

### Validación
Cada imagen debe tener:
- marca;
- PN/modelo exacto;
- variante (color/capacidad/revisión);
- URL de origen;
- host;
- tipo de vista (frontal, posterior, lateral, puertos, empaque, detalle);
- hash;
- dimensiones;
- formato;
- estado de revisión.

Si no puede demostrarse la variante, no publicar la imagen.

### Salida
- WebP;
- máximo 1200 × 1200 px;
- conservar relación de aspecto;
- sin deformación;
- sin marca de agua;
- sin texto añadido;
- mantener calidad suficiente;
- deduplicar por hash;
- no repetir la misma imagen en varios ángulos.

Objetivos de galería: laptops 4–6, desktops/mini PC 3–5, monitores/impresoras 3–5, componentes 3–5, accesorios 2–4. Si no existen imágenes oficiales suficientes, publicar solo las válidas y reportar el faltante.

## 5. Imágenes ya registradas

La auditoría detectó tablas específicas para imágenes Deltron y Lenovo PSREF. Son activos de origen y deben pasar por la política común de validación. La calidad MEDIA o el estado OK de descarga no demuestra que la fuente sea oficial del fabricante. Tampoco el formato AVIF/JPEG equivale al estándar de salida WebP.

## 6. Descripción y SEO

- Título: tipo + marca + modelo/PN + atributos diferenciadores verificados.
- Descripción breve: uso, función y compatibilidad sustentada.
- Especificaciones: atributos normalizados y valores fuente.
- Incluido en la caja: solo si la fuente lo confirma.
- Compatibilidad: relación explícita, no inferencia por nombre.
- Garantía: conservar región, responsable y duración; no universalizar.
- Meta title y meta description: únicos, claros y sin claims no verificados.
- Alt de imagen: describir el producto y vista; no saturar palabras clave.
- No duplicar texto entre variantes.
- No usar contenido de interfaz, mensajes de stock o datos personales.

## 7. Privacidad y limpieza

Las capturas de proveedor pueden incluir ubicación de almacenes, formularios, correos, teléfonos, nombres o preguntas de contacto. No son especificaciones del producto. Deben excluirse de la extracción técnica y de cualquier salida pública. El dato raw se conserva con acceso controlado cuando sea necesario para auditoría, pero la capa pública debe filtrar datos personales.
