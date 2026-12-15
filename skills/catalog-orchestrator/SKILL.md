---
name: catalog-orchestrator
description: Coordina trabajos del catálogo maestro S-TECH, divide lotes entre Skills, controla dependencias, versiones, cobertura y seguridad. Usar cuando se solicite auditoría masiva, normalización, enriquecimiento o ejecución coordinada de agentes.
---

# Skill: catalog-orchestrator

## Objetivo
Coordinar un trabajo reproducible sobre productos y ofertas de Deltron, Compudiskett, Intcomex, Ingram e Igarashi sin alterar la identidad ni los datos comerciales.

## Lectura obligatoria
- AGENTS.md
- docs/ESPECIFICACION_FUNCIONAL_CATALOGO_V1.0.md
- docs/ARQUITECTURA_AGENTES_SKILLS.md
- docs/QA_GOBERNANZA_Y_PLAN.md
- docs/SEGURIDAD_PRIVACIDAD_Y_OPERACION.md
- agents/manifest.json

## Procedimiento
1. Precisar objetivo, distribuidores, lote y resultado esperado.
2. Crear run_id y registrar versiones de normas, taxonomía, diccionario y Skills.
3. Confirmar que la tarea está dentro del alcance y que no mezcla canales ni ERP.
4. Obtener inventario de solo lectura y medir el universo de registros.
5. Dividir el lote por proveedor, categoría o ID estable; nunca dividir una variante sin conservar su contexto.
6. Enrutar cada tarea a la Skill asignada en manifest.json.
7. Ejecutar primero identidad y variante; después clasificación, investigación, atributos e imágenes. Stock/precio es un flujo paralelo e independiente.
8. Esperar los resultados y validar que todos cumplan el contrato de salida.
9. Enviar conflictos a revisión humana.
10. Ejecutar QA global de cobertura y duplicados.
11. Entregar informe con cifras, excepciones, archivos y acciones pendientes.

## Controles
- El coordinador no aprueba sus propias decisiones.
- No habilitar escrituras ni modificar permisos.
- No declarar un lote completo si hay páginas, registros o agentes pendientes.
- No eliminar errores de proveedor del conteo de cobertura.
- No sumar productos ni stock duplicados.
- No repetir una tarea que ya tiene resultado válido sin razón registrada.

## Salida
Resumen de lote, registros recibidos/procesados/pendientes, estado por Skill, conflictos, errores, fuentes, versión de normas, dry_run=true y writes_performed=false.
