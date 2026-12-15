---
name: verify-product-info
description: Verifica únicamente campos, identificadores o imágenes dudosos de un resultado de investigación S-TECH, o una muestra de control solicitada. No repite la investigación completa.
---
# Verificador puntual v1.1

Leer AGENTS.md y docs/INVESTIGACION_LIGERA_V1.1.md. Recibir resultado del investigador, evidencia existente y campos a verificar.

1. Abrir la evidencia ya registrada de esos campos. Comprobar PN, variante, alcance regional y, cuando corresponda, GTIN/checksum o imagen.
2. Si la evidencia es suficiente, confirmar o corregir con motivo sin nuevas búsquedas.
3. Si es insuficiente, consultar una fuente alternativa pertinente del Excel de la misma marca; ampliar solo con justificación. No repetir todos los atributos ni buscar todas las imágenes nuevamente.
4. Devolver únicamente campos confirmados/corregidos/no resueltos y evidencia; el sistema consolida el resultado. No inventar información.
5. Si persiste conflicto, marcar pendiente. No llamar a un tercer investigador.
6. Sin escritura de producción, ERP, precio, stock, vínculos o publicación.