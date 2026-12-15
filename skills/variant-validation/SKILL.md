---
name: variant-validation
description: Compara variantes de productos y detecta diferencias de configuración que impiden fusionar ofertas. Usar después de generar candidatos de identidad y antes de confirmar vínculos.
---

# Skill: variant-validation

## Objetivo
Comprobar que las ofertas representan la misma configuración vendible, no solo la misma familia o nombre.

## Lectura obligatoria
- docs/IDENTIDAD_VARIANTES_Y_DUPLICADOS.md
- docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md
- data/attribute_dictionary_v1.json
- data/identity_rules_v1.json

## Procedimiento
1. Identificar categoría/subcategoría o dejarla pendiente.
2. Seleccionar atributos críticos de esa clase.
3. Extraer valores desde título y especificaciones sin asumir que todo texto es técnico.
4. Separar valor conocido, desconocido, contradictorio y no aplicable.
5. Comparar RAM instalada y máxima por separado; almacenamiento y RAM por separado; capacidad por módulo y kit; pulgadas/resolución/Hz; color, región, teclado, revisión, condición y pack.
6. Marcar conflicto solo cuando dos fuentes comparables muestran valores incompatibles.
7. Marcar unknown cuando falta una fuente; nunca convertir unknown en match.
8. Verificar bundles, accesorios compatibles y repuestos.
9. Devolver CONSISTENT, PARTIAL o CONFLICT con campos y evidencia.

## Reglas
- La misma familia no implica misma variante.
- La misma serie de modelo no implica mismo SKU.
- La compatibilidad no implica identidad.
- Pack, bundle, OEM, retail, condición y región pueden alterar la unidad vendible.
- No rellenar faltantes por intuición.

## Salida
Matriz campo/valor/fuente por oferta, coincidencias, conflictos, unknowns, decisión y revisión humana. No escribir datos.
