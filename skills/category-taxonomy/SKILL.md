---
name: category-taxonomy
description: Clasifica productos en la taxonomía canónica S-TECH y asigna subcategoría y tipo de artículo. Usar para normalizar categorías, corregir clasificaciones o preparar filtros de catálogo.
---

# Skill: category-taxonomy

## Objetivo
Asignar una única categoría primaria, subcategoría y tipo de artículo basándose en la función real del producto.

## Lectura obligatoria
- docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md
- data/taxonomy_v1.json
- data/source_category_map_v1.json
- data/filter_profiles_v1.json

## Procedimiento
1. Conservar categoría y subcategoría de origen.
2. Analizar marca, PN, nombre, modelo, descripción y especificaciones.
3. Identificar el tipo de artículo: producto, consumible, repuesto, bundle, pack, licencia, software, servicio o merchandising.
4. Usar el mapeo de origen solo como sugerencia.
5. Asignar categoría y subcategoría canónicas.
6. Comprobar excepciones: RAM en almacenamiento, tinta dentro de impresión, scanner, power bank, tablet, accesorio gaming, repuesto, medios digitales.
7. Si existe ambigüedad, marcar PENDIENTE o CONFLICTO con motivo.
8. Emitir nivel de evidencia: verificado, inferido o pendiente.
9. Proponer filtros aplicables solo después de clasificar subcategoría.

## Prohibiciones
- No reclasificar lotes masivos por reemplazo de texto de categoría.
- No clasificar por marca.
- No usar "Otros" para esconder datos incompletos.
- No duplicar un producto en varias categorías primarias.
- No convertir servicios/licencias en inventario físico.

## Salida
source_category, source_subcategory, canonical_category, canonical_subcategory, item_type, status, reason, evidence, confidence y filtros propuestos.
