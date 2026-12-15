---
name: product-identity
description: Identifica fabricante, Part Number y GTIN; propone coincidencias entre ofertas de distribuidores y productos maestros. Usar para vincular, deduplicar o investigar identidades de producto.
---

# Skill: product-identity

## Objetivo
Determinar si dos ofertas corresponden al mismo producto maestro y variante exacta, sin fusionar productos parecidos.

## Lectura obligatoria
- AGENTS.md
- docs/IDENTIDAD_VARIANTES_Y_DUPLICADOS.md
- docs/ARQUITECTURA_DATOS_ACTUAL_Y_BRECHAS.md
- data/brand_aliases_v1.json
- data/identity_rules_v1.json

## Entradas
Proveedor, ID de oferta, código externo, marca raw, PN raw, EAN/UPC, nombre, atributos originales, identificadores auxiliares y vínculo maestro actual.

## Procedimiento
1. Preservar todos los valores originales.
2. Detectar PN inválidos (vacío, N/A, "MARCA", "SIN PN", valores de interfaz o código del proveedor).
3. Normalizar marca solo mediante alias aprobados. Los alias candidatos no son globales.
4. Validar GTIN por longitud y checksum. Conservar ceros iniciales y normalización GTIN-14.
5. Normalizar PN conservando #, slash, puntos, sufijos, revisión y región.
6. Generar clave compacta solo para encontrar candidatos.
7. Buscar candidatos por GTIN, marca+PN exacto, alias oficial de PN y modelo.
8. Comprobar unicidad por proveedor y conflictos.
9. Comparar evidencia de fabricante y atributos críticos disponibles.
10. Asignar decisión: vínculo confirmado, candidato, revisión, conflicto, nuevo maestro propuesto o sin identificador.
11. Registrar método, evidencia, campos comparados y motivos.

## Prohibiciones
- No vincular por nombre o similitud semántica.
- No usar mini código ni código externo como PN de fabricante.
- No borrar sufijos.
- No asumir equivalencia por quitar guiones o espacios.
- No tratar VALIDADO_FILA/VALIDADO_DETALLE como prueba de equivalencia entre proveedores.
- No crear ni actualizar maestros en producción.

## Escalamiento
Revisión humana obligatoria ante marca incompatible, GTIN distinto, PN reutilizado, más de un candidato por proveedor, atributos críticos desconocidos o variante conflictiva.

## Salida
Una decisión por oferta/candidato con identifiers, evidence, conflicts, reason_codes, confidence y human_review_required. dry_run=true.
