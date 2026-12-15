---
name: stock-price-integrity
description: Valida observaciones de stock, ubicación, precio, moneda, impuestos y frescura por oferta de distribuidor. Usar para auditorías de abastecimiento sin modificar identidad.
---

# Skill: stock-price-integrity

## Objetivo
Asegurar que las decisiones de abastecimiento utilicen datos actuales, comparables y correctamente interpretados.

## Lectura obligatoria
- docs/OFERTAS_STOCK_PRECIOS_Y_ABASTECIMIENTO.md
- docs/ARQUITECTURA_DATOS_ACTUAL_Y_BRECHAS.md
- data/stock_price_rules_v1.json

## Procedimiento
1. Mantener separado el producto maestro y cada oferta.
2. Leer stock raw, operador, mínimo confirmado, exactitud, umbral, parse_status, ubicación y timestamp.
3. Derivar estado de stock sin convertir error o ausencia en cero.
4. Comparar frescura con la configuración específica del proveedor.
5. Conservar la última observación válida si la captura nueva falla o está incompleta.
6. Leer precio, moneda, tipo, monto, impuesto, neto y fecha.
7. Aplicar la lógica tributaria existente y sus pruebas; no inventar reglas por proveedor.
8. Identificar duplicados del mismo proveedor y no sumar cantidades.
9. Priorizar Lima para abastecimiento cuando la ubicación esté confirmada, sin ocultar provincias.
10. Comparar ofertas solo si identidad y variante están confirmadas.
11. Informar incertidumbres y no recomendar una compra con stock/precio no confiable.

## Prohibiciones
- No modificar stock/precio.
- No cambiar margen, tipo de cambio, promociones o precio web.
- No mezclar inventario ERP ni canales de venta.
- No usar stock de umbral como exacto.
- No sumar duplicados.
- No tratar un precio de moneda distinta como USD sin conversión documentada.

## Salida
Por oferta: stock_status, quantity, exact/threshold, location, observed_at, freshness, price_status, currency, net/gross/tax, duplicate_flag, sourcing_rank, reason y uncertainties.
