---
name: official-images
description: Use when collecting, validating or filling missing official product images for S-TECH.
---
# Imágenes oficiales v2.0

Leer la sección de imágenes en docs/INVESTIGACION_SQL_DIRECTA_V2.0.md y la política data/image_policy_v1.json.

Banco local primero; galería o biblioteca oficial por familia, PN/variante exacta. Reutilizar bytes por SHA-256 si ya están disponibles, no inferir variante por hash. Validar URL real y página de origen, licencia/procedencia, MIME, decodificación, dimensiones, vista y relación inequívoca con chasis/color/revisión. Original autorizado y WebP hasta 1200 × 1200 (cuando aplique), proporción intacta, sin alterar producto. No vendedores, marketplace, logo suelto o render generado.

Entregar el activo y sus metadatos al consumidor técnico existente; guardar referencia comprobable y vínculo exacto en SQL. No duplicar archivos/filas ni generar fichas JSON de imágenes salvo transporte legacy. Si falta archivo o variante, pendiente; no afirmar guardado. No publicar, subir R2 o sustituir originales sin autorización.
