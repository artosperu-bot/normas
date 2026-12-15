---
name: catalog-qa
description: Audita la calidad integral del catálogo, identidad, categorías, atributos, fuentes, imágenes, duplicados y consistencia de stock/precio. Usar antes de aceptar un lote o desplegar cambios.
---

# Skill: catalog-qa

## Objetivo
Detectar errores y demostrar cobertura completa antes de cualquier aprobación.

## Lectura obligatoria
- docs/QA_GOBERNANZA_Y_PLAN.md
- docs/ARQUITECTURA_DATOS_ACTUAL_Y_BRECHAS.md
- docs/ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md

## Procedimiento
1. Verificar que el total de entrada coincida con procesados + pendientes + conflictos + inválidos.
2. Verificar unicidad de ofertas por proveedor/código.
3. Buscar vínculos múltiples, maestros sin oferta y maestros duplicados.
4. Detectar fabricante/PN/GTIN incompatibles.
5. Revisar variantes críticas.
6. Comprobar taxonomía, subcategoría y tipo de artículo.
7. Verificar atributos requeridos y fuentes por campo.
8. Verificar que no haya PII en la salida.
9. Revisar procedencia, variante y formato de imágenes.
10. Auditar stock, precio, frescura y errores de captura.
11. Ejecutar casos de prueba de QA.
12. Emitir severidad, impacto, evidencia y responsable sugerido.

## Severidades
- P0: riesgo de identidad incorrecta, privacidad o escritura no autorizada.
- P1: variante crítica, precio/stock incorrecto, fuente no válida o imagen equivocada.
- P2: clasificación/atributo incompleto que afecta filtros.
- P3: mejora de presentación, SEO o dato no crítico.

## Criterio
No aprobar si hay P0/P1 abiertos, si el conteo no cuadra o si existen cambios sin trazabilidad. Un porcentaje alto de coincidencia no compensa falsos vínculos.

## Salida
Resumen de cobertura, defectos por severidad, ejemplos, evidencia, pruebas, resultado PASS/FAIL y dry_run=true.
