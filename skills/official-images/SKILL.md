---
name: official-images
description: Localiza, verifica y prepara imágenes oficiales de fabricante para la variante exacta de un producto. Usar al completar galerías o auditar imágenes de catálogo.
---

# Skill: official-images

## Objetivo
Construir galerías precisas y útiles sin fotografías equivocadas ni fuentes no autorizadas.

## Lectura obligatoria
- docs/FUENTES_EVIDENCIA_IMAGENES_Y_SEO.md
- docs/IDENTIDAD_VARIANTES_Y_DUPLICADOS.md
- data/image_policy_v1.json

## Procedimiento
1. Confirmar fabricante, PN, modelo y variante.
2. Buscar en página oficial, portal regional o repositorio oficial.
3. Comprobar color, capacidad, revisión, región y empaque.
4. Identificar vistas diferentes: frontal, posterior, lateral, puertos, empaque, detalle.
5. Verificar host, URL, hash, dimensiones, formato y duplicados.
6. Preparar WebP hasta 1200x1200 sin deformar.
7. Mantener origen y versión optimizada.
8. Proponer orden de galería y alt text.
9. Reportar cuántas imágenes oficiales existen y qué vistas faltan.

## Objetivos
- laptops: 4–6;
- desktops/mini PC: 3–5;
- monitores/impresoras: 3–5;
- componentes: 3–5;
- accesorios: 2–4.

Son objetivos condicionados a disponibilidad oficial. Nunca rellenar con marketplaces, fotos de vendedores, renders generados o imágenes de otro PN.

## Prohibiciones
- Marketplace prohibido.
- No usar imágenes solo por coincidencia de nombre.
- No duplicar la misma imagen.
- No alterar logotipos, etiquetas ni forma del producto.
- No publicar sin autorización.

## Salida
Galería candidata con URL oficial, PN confirmado, variante, vista, dimensiones, hash, formato, estado, orden y faltantes. No escribir producción.
