# Ofertas, stock, precios y abastecimiento

## 1. Separación obligatoria

Producto maestro = identidad.  
Oferta = relación comercial con un proveedor.  
Stock = observación temporal.  
Precio = observación temporal.  
Abastecimiento = decisión de compra.

No guardar el precio o el stock en la identidad maestra como valor único. Un mismo producto puede tener distintos precios y disponibilidades por proveedor y ubicación.

## 2. Datos de una oferta

- proveedor y código externo;
- Part Number, marca, GTIN y descripción reportados;
- categoría/subcategoría original;
- estado de oferta;
- maestro vinculado;
- primera/última observación;
- unidad de venta y presentación;
- evidencia de duplicidad o alias.

Los conectores deben preservar el dato original y no perder códigos históricos.

## 3. Stock

Conservar como mínimo:
- stock_raw;
- stock_valor;
- stock_operador;
- stock_minimo_confirmado;
- stock_es_exacto;
- stock_es_umbral;
- parse_status;
- ubicaciones;
- observado_at;
- ciclo_id si existe;
- proveedor y oferta.

Estados derivados:
- EXACTO_POSITIVO
- EXACTO_CERO
- UMBRAL_POSITIVO
- SIN_DATO
- DESACTUALIZADO
- CAPTURA_INCOMPLETA
- ERROR
- NO_APLICA

Ejemplos:
- "12 unidades" con captura completa: EXACTO_POSITIVO.
- "Más de 20": UMBRAL_POSITIVO, mínimo confirmado 20 o el límite que el parser haya confirmado; nunca presentar 20 como cantidad exacta.
- "0": EXACTO_CERO solo si la respuesta confirma explícitamente cero y el parser es válido.
- Timeout: ERROR o DESACTUALIZADO; no cero.
- Captura de 700 productos cuando proveedor anuncia 900: CAPTURA_INCOMPLETA; no sobrescribir masivamente la última captura completa.

La última captura válida se conserva mientras una nueva consulta esté fallida/incompleta. Se muestra la fecha de la última captura válida y el error de la consulta reciente por separado.

## 4. Frescura

No imponer un mismo SLA a los cinco distribuidores. Configurar por proveedor:
- intervalo esperado;
- ventana de frescura;
- máximo de ciclos fallidos;
- comportamiento de fallback;
- ubicación y exactitud disponibles.

Estados:
- FRESCO: dentro de la ventana configurada.
- EN_RIESGO: próximo a vencer o con una falla reciente.
- DESACTUALIZADO: excede la ventana.
- SIN_OBSERVACION: nunca se capturó.
- ERROR_RECIENTE: última consulta fallida, dato anterior conservado.

Los umbrales deben poder administrarse y auditarse. No actualizar timestamps de observación como si el proveedor hubiera confirmado stock cuando solo se reutilizó un dato anterior.

## 5. Ubicaciones

- Mantener el código/etiqueta original.
- Normalizar la ubicación a ciudad, región y sede cuando se pueda demostrar.
- Prioridad de abastecimiento: Lima, luego otras ubicaciones, después desconocida.
- No convertir ubicación desconocida en Lima.
- Mostrar existencias por sede cuando la fuente lo permite.
- No sumar stock de almacenes si el proveedor reporta un umbral o si existe riesgo de doble conteo.
- Si el proveedor ofrece stock consolidado y por sede, documentar cuál es la fuente de verdad.

## 6. Precios

Campos:
- tipo_precio;
- moneda;
- monto bruto capturado;
- incluye_impuesto;
- tasa_impuesto;
- monto_sin_impuesto;
- tax_amount si existe;
- observado_at;
- fuente y estado de interpretación.

Estados:
- NETO_CONFIRMADO
- BRUTO_CONFIRMADO
- NETO_INFERIDO_CON_REGLA
- IGV_PENDIENTE
- MONEDA_NO_COMPATIBLE
- SIN_PRECIO
- PRECIO_INVALIDO
- DESACTUALIZADO

### Regla general
- Si incluye_impuesto=false, monto es neto.
- Si incluye_impuesto=true y tasa válida, neto=monto/(1+tasa).
- Si incluye_impuesto=null y no hay evidencia suficiente, no inferir.
- Si moneda no es USD, no presentar como costo USD sin conversión documentada.
- No aplicar IGV dos veces.

### Ingram
El esquema actual contiene monto, incluye_impuesto, tasa_impuesto, monto_sin_impuesto y tax_amount. En la captura revisada, monto_sin_impuesto estaba nulo y tax_amount disponible. product_tax.py ya contiene una regla específica: si moneda USD, monto positivo, tax_amount positivo y tax_amount coincide con 18 % de monto dentro de 0.01, interpreta monto como neto e informa monto+impuesto como bruto. Mantener esa regla como lógica existente, con pruebas y estado explícito INFERIDO_PNA; no generalizarla a otros proveedores.

## 7. Selección de proveedor

Solo comparar ofertas del mismo producto maestro y variante confirmada.

Orden de evaluación:
1. identidad y variante confirmadas;
2. oferta activa;
3. stock positivo confirmado y suficientemente fresco;
4. ubicación Lima preferida;
5. precio neto comparable y vigente;
6. calidad de captura y confiabilidad del proveedor;
7. costo logístico/tiempo de entrega, si está disponible;
8. reglas comerciales autorizadas.

No elegir por precio mínimo si la variante no coincide, el stock está vencido, la captura es incompleta o el tratamiento tributario es ambiguo.

La oferta recomendada debe explicar por qué gana y qué incertidumbres conserva. No borrar otras ofertas.

## 8. Duplicados y agregación

No sumar:
- dos códigos del mismo proveedor sin resolución;
- stock exacto y umbral como si fueran cantidades equivalentes;
- stock de diferentes ubicaciones si se desconoce si es acumulable;
- ofertas de pack con unidades individuales;
- ofertas de distinto modelo o revisión.

La agregación de disponibilidad entre distribuidores solo es válida si el producto maestro está confirmado y las observaciones están frescas y son comparables. La suma debe ser una métrica derivada, nunca una cantidad del proveedor.

## 9. Separación de precio de venta

Los costos de mayorista no son precios de venta. La fórmula de precio web, margen, tipo de cambio, IGV, promociones, cupones y redondeo vive en una política comercial independiente y configurable. Ninguna Skill de catálogo puede modificar esa política.

## 10. Fallos de proveedor

- No borrar el último stock/precio válido.
- No convertir error a cero.
- No repetir ciclos indefinidamente.
- Distinguir error de autenticación, timeout, respuesta incompleta, parser, datos inválidos y cambio de estructura.
- Registrar ciclo, proveedor, objetivo, timestamp y diagnóstico.
- Reprocesar solo cuando exista corrección y no interferir con una captura en curso.

## 11. Elegibilidad técnica de ofertas (v1.5)
Aplicar [norma vigente](ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md) al preparar investigación y proyecciones técnicas. Excluir SKU promocionales y bundles del distribuidor; no borrar ofertas, modificar stock/precio ni confundir descuento normal con combo comercial. La exclusión técnica no es una orden de despublicación ni modificación comercial.
