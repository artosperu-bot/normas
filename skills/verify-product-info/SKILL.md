---
name: verify-product-info
description: Verifica únicamente campos, identificadores o imágenes dudosos de un resultado de investigación S-TECH, o una muestra de control solicitada. No repite la investigación completa.
---
# Verificador puntual v1.1

Leer AGENTS.md y docs/INVESTIGACION_SQL_DIRECTA_V2.0.md. Recibir resultado del investigador, evidencia existente y campos a verificar.

1. Abrir la evidencia ya registrada de esos campos. Comprobar PN, variante, alcance regional y, cuando corresponda, GTIN/checksum o imagen.
2. Si la evidencia es suficiente, confirmar o corregir con motivo sin nuevas búsquedas.
3. Si es insuficiente, consultar una fuente alternativa pertinente del Excel de la misma marca; ampliar solo con justificación. No repetir todos los atributos ni buscar todas las imágenes nuevamente.
4. Devolver únicamente campos confirmados/corregidos/no resueltos y evidencia; el sistema consolida el resultado. No inventar información.
5. Si persiste conflicto, marcar pendiente. No llamar a un tercer investigador.
6. Sin escritura de producción, ERP, precio, stock, vínculos o publicación.
## Contrato obligatorio v1.2
Usar schemas/verification-patch.schema.json: request_id, result_revision de la ficha recibida y checks de todos y solo los campos asignados. Cada check contiene field, status (CONFIRMED/CORRECTED/UNRESOLVED), reason, source_ids; value solo para CORRECTED con evidencia. Si hay fuente nueva, incluir sources. No alterar campos ajenos ni emitir una ficha completa. Una única revisión por revisión de investigación; unresolved cierra sin tercer agente.

## Consumo SQL v2.0 (compatibilidad legacy v1.3)
Leer docs/INVESTIGACION_SQL_DIRECTA_V2.0.md. Revisar solo rutas de campo asignadas en el resultado y su revisión; evidencia previa o fuente autorizada. No acceder a SQL, publicar o cambiar identidad comercial. Entregar solo el parche puntual al consumidor autorizado; JSON en staging únicamente si el runtime usa el contrato legacy. El sistema aplica la fusión y valida revisión antes de guardar.

## Reutilización v1.4
Aplicar docs/EXTRACCION_POR_FAMILIA_Y_VARIANTES.md. Verificar únicamente la equivalencia del campo o recurso cuestionado; distinguir identidad comercial, configuración y chasis. Hash igual demuestra archivo igual, no PN equivalente. No repetir lote completo.
