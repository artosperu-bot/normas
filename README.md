# S-TECH — Normas de investigación de productos

**Versión operativa 1.5 — 19/12/2026.** Alcance vigente: obtener información de productos desde las fuentes del Excel entregado por S-TECH. Sustituye el flujo de nueve agentes de v1.0. Los documentos anteriores se conservan como referencias históricas/técnicas; no son tareas adicionales.

## Operación vigente

- [AGENTS.md](AGENTS.md): reglas obligatorias.
- [Flujo de investigación y fuentes Excel](docs/INVESTIGACION_LIGERA_V1.1.md): procedimiento y entrada/salida.
- [Manifiesto](agents/manifest.json): dos roles como máximo por producto.
- [Investigador](skills/manufacturer-research/SKILL.md): obtiene atributos, identificadores e imágenes en una sola búsqueda.
- [Verificador puntual](skills/verify-product-info/SKILL.md): comprueba únicamente evidencia dudosa o casos señalados.
- [Contrato de resultados](schemas/product-research.schema.json).

La entrada es el PN/modelo y marca que entrega el sistema de S-TECH, más el archivo externo STECH_Marcas_Activas_Fuentes.xlsx. Este repositorio no contiene una copia del Excel; el entorno ejecutor debe recibirlo. No crear un catálogo paralelo.

No corresponde a estos agentes homologar ofertas, administrar maestros, clasificar masivamente, modificar stock/precio, ERP, SEO, publicar productos, programar recorridos ni revisar toda la base. El sistema principal consume sus resultados. No activar las Skills anteriores como etapas obligatorias.

## Orquestación v1.2
[Reglas de asignación](docs/ORQUESTACION_V1.2.md) · [Lógica de referencia](orchestration/reference.mjs) · [Pruebas reproducibles](tests/orchestration.test.mjs) · [Salida del verificador](schemas/verification-patch.schema.json). Ejecutar `node tests/orchestration.test.mjs`. El runtime de S-TECH debe integrar el control atómico de tareas; no está desplegado por estos archivos.

## Integración SQL y Orca v1.3
[Contrato de lectura, preparación de tareas y staging](docs/CONTRATO_SQL_ORCA_V1.3.md). Dos roles únicamente; el adaptador SQL autorizado prepara tareas y el sistema guarda resultados validados. Pendiente integrar y probar runtime; no autoriza cambios de producción.

## Elegibilidad y catálogo técnico v1.5
[Norma obligatoria](docs/ELEGIBILIDAD_CATALOGO_TECNICO_V1.5.md): exclusión de promociones de distribuidor y bundles, investigación incremental por stock y atributos, perfiles maestros V3, calidad y consumo técnico. El sistema conserva historial y ofertas normales; no implica despliegue ni autorización productiva.
