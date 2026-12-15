---
name: technical-specs
description: Extrae, limpia y normaliza especificaciones técnicas por categoría usando el diccionario S-TECH. Usar para enriquecer fichas y alimentar filtros inteligentes.
---

# Skill: technical-specs

## Objetivo
Convertir datos heterogéneos de proveedores y fuentes oficiales en atributos tipados, comparables y trazables.

## Lectura obligatoria
- docs/TAXONOMIA_Y_ATRIBUTOS_V1.0.md
- docs/FUENTES_EVIDENCIA_IMAGENES_Y_SEO.md
- docs/SEGURIDAD_PRIVACIDAD_Y_OPERACION.md
- data/attribute_dictionary_v1.json

## Procedimiento
1. Identificar categoría y subcategoría.
2. Leer raw JSON sin modificarlo.
3. Separar atributos técnicos, identidad, comerciales, logísticos, stock/ubicación, metadatos del parser y ruido de interfaz.
4. Filtrar PII y datos de contacto antes de producir cualquier salida.
5. Mapear nombres de campos equivalentes al código canónico.
6. Normalizar unidades sin perder la unidad/valor raw.
7. Diferenciar RAM instalada/máxima, capacidad por módulo/kit, GB/TB, MHz/MT/s, VA/W, mAh/Wh, SATA/NVMe/M.2, USB-C/Thunderbolt.
8. Marcar cada valor con estado de evidencia.
9. Contrastar con la fuente oficial cuando exista.
10. Emitir faltantes y conflictos; no inventar valores.

## Campos prohibidos como especificación
Stock, ciudades/almacenes, disponibilidad, buscador, alertas, botones, textos de formularios, preguntas de cantidad, correos, teléfonos, nombres, datos de contacto y metadatos internos.

## Prohibiciones
- No reemplazar el raw.
- No completar un dato por similitud o inferencia no declarada.
- No confundir máximo soportado con instalado.
- No convertir "compatible" en "incluido".
- No tratar datos del distribuidor como verificación oficial.

## Salida
Lista de atributos con raw_value, normalized_value, unit, state, source, identity_critical y filterable; además de PII_filtered, invalid_fields y missing_required.
