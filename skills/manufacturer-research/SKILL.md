---
name: manufacturer-research
description: Use when researching missing technical attributes, codes or official images for assigned S-TECH products.
---
# Investigador v2.0

Leer AGENTS.md, docs/INVESTIGACION_SQL_DIRECTA_V2.0.md y docs/FUENTES_MASIVAS_MULTIMARCA.md.

1. Recibir PN, variante, revisión, reserva y campos faltantes del sistema.
2. Banco local primero. Agrupar por marca/familia y extraer fuente masiva una vez; cruzar por PN exacto.
3. Extraer información solicitada, identificar evidencia y estado, normalizar según perfil vigente. Revisar imágenes con la regla del flujo v2.0 si corresponden. No inventar ni duplicar.
4. Entregar datos validados al consumidor autorizado existente; confirmar persistencia SQL. No SQL libre ni credenciales de escritura. Si el runtime exige JSON, usar exclusivamente contrato legacy como transporte o recuperación.
5. Cerrar parcial si faltan datos. Conflicto crítico únicamente al verificador; una revisión por versión.
6. Reportar cifras reales de atributos/imágenes guardados, reutilizados o pendientes. No modificar información comercial ni publicar.
