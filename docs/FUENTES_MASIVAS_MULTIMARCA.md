# Fuentes masivas: atributos e imágenes

Buscar el mejor método y registrar fuente una sola vez por familia. La existencia de un enlace no prueba cobertura, permiso de API o derechos de imágenes. Priorizar local: banco técnico, fichas Deltron/otros distribuidores, Lenovo PSREF, caché. Fuente secundaria no equivale a fabricante.

## Multimarca
| Fuente | Método / alcance |
|---|---|
| [Open Icecat](https://iceclog.com/manual-how-to-filter-files-index-csv/) | Índice CSV/XML y cruce local de marca/PN/GTIN; obtener solo fichas coincidentes. Cuenta/acceso y licencia según marca. [JSON](https://iceclog.com/manual-for-icecat-json-product-requests/). |
| [ENERGY STAR](https://www.energystar.gov/products/productstr) | Excel/CSV/API para equipos certificados; pantallas, computadoras, impresión, UPS. Confirmar región y modelo. |
| [EPREL](https://eprel.ec.europa.eu/) | Fichas registradas por proveedor para pantallas y otras categorías; export/API según condiciones. |
| [EPEAT](https://www.epeat.net/product-finder) | Certificaciones ambientales por modelo y región. |
| [ONVIF](https://www.onvif.org/conformant-products/) | Perfiles y firmware exacto de cámaras/recorder, no ficha completa. |
| [GS1](https://www.gs1.org/services/verified-by-gs1) | Identificación GTIN, no especificaciones completas; respetar límites. |
| [Etilize Spex](https://uk-new.ingrammicro.com/cms/Content-Pages/Services-and-Support/Ingram-Micro-eSolutions/Content-Services.aspx?pub=0) | Contenido tecnológico de canal; confirmar cobertura/acceso de país. |
| [DataSource](https://community.syndigo.com/kb/PAGeneralInfoFAQs/what-is-datasource/18457) | Servicio de contenido tecnológico comercial. |
| [TechPowerUp](https://www.techpowerup.com/database-licensing/) | CPU/GPU/SSD; licencia comercial para extracción masiva. |
| [Deltron Partner API](https://www.deltron.com.pe/xtranet/api_documentacion.php) | Revisar captura local con PN y specs antes de acceder al servicio; confirmar autorización y disponibilidad. |

## Por marca
| Fabricante | Ruta preferida |
|---|---|
| Lenovo | [PSREF Excel por familia](https://psref.lenovo.com/FAQ/?id=FC65089F-1251-48B9-B9B2-13123877512A); [books](https://psref.lenovo.com/Book/) solo plataforma; MTM específico y banco local. |
| HP | [Hermes Catalog Service](https://syndication.inc.hp.com/content/serviceAPI/us/en/index.html), requiere alta partner. |
| HPE | [QuickSpecs Product Bulletin](https://quickspecs.hpe.com/), biblioteca offline por familia. |
| Dell | [Premier Catalog API](https://developer.dell.com/apis/42342cfa-92ad-48f2-818c-b9922ac24e8e/versions/2.0.0), partner; Icecat/ficha exacta. |
| ASUS | [PDF matriz chipset](https://www.asus.com/microsite/motherboard/amd-am5-ryzen-9000-x3d-x870e-x870-b850-b840/latin/v1/download/AMD%20X870E_X870_B850_B840%20Full%20Spec%20PDF_20250108.pdf). |
| MSI | [Comparador](https://www.msi.com/Motherboards/Products), fichas regionales por SKU. |
| Gigabyte | [Modelo + revisión](https://www.gigabyte.com/py/Support/Consumer/FAQ/864). |
| Epson | [EcoTank](https://epson.com.pe/ecotank-para-hogar), [InkFinder](https://epson.com.pe/InkFinder). |
| Brother | [Consumibles](https://www.brother.com.pe/c/productos/consumibles/consumibles-para-impresoras), validar fichas regionales. |
| Canon | [Comparador LATAM](https://www.cla.canon.com/es/compare-product). |
| Xerox | [Ejemplo PDF con tabla de consumibles](https://www.office.xerox.com/latest/W4XSS-01U.PDF). |
| Logitech | [PDF MK270 por familia](https://www.logitech.com/content/dam/logitech/en/business/pdf/mk270-wireless-combo-data-sheet.pdf); [PN videoconferencia](https://www.logitech.com/content/dam/logitech/en/video-collaboration/pdf/vc-room-solution-part-numbers.pdf). |
| Kingston | [Decodificador RAM](https://www.kingston.com/en/memory/memory-part-number-decoder), [SSD](https://www.kingston.com/unitedkingdom/en/solutions/ssd-part-number-decoder). |
| WD | [Matriz de discos por PN](https://documents.sandisk.com/content/dam/asset-library/en_us/assets/public/western-digital/collateral/brochure/brochure-wd-color-brand.pdf). |
| SanDisk | [Ejemplo matriz High Endurance](https://documents.sandisk.com/content/dam/asset-library/en_us/assets/public/sandisk/product/memory-cards/high-endurance-uhs-i-microsd/data-sheet-high-endurance-uhs-i-microsd.pdf). |
| Seagate | [Índice Exos](https://www.seagate.com/la/es/support/internal-hard-drives/enterprise-hard-drives/exos/). |
| APC/Schneider | [Product Catalog v2](https://api-explorer.se.com/es/api/product-catalog-v2), API partner con delta. |
| TP-Link | [Índice PE](https://www.tp-link.com/pe/support/download/); versión de hardware exacta. |
| Ubiquiti | [TechSpecs](https://techspecs.ui.com/unifi/wifi). |
| Dahua | [Selector LATAM](https://www.dahuasecurity.com/la/Products/productSelector) y PDF exacto. |
| Hikvision | [Árbol IP](https://hsrc.hikvision.com/en/products/IP-Products/). |
| D-Link | [Comparador y export PDF](https://tools.dlink.com/intro/enduserpsp/help). |
| Forza | [UPS](https://www.forzaups.com/es/products/landing-es/online-ups-es/), por región. |
| CDP | [Índice familias](https://cdpenergy.com/subcategory.asp?cid=1), distinguir voltajes/sufijos. |
| Klip Xtreme | [Catálogo](https://www.klipxtreme.com/submenu/catalog/). |
| Xtech | [Índice regional](https://www.xtechamericas.com/es/). |
| JBL | [Ejemplo familia PRX800 y fichas](https://www.jbl.com/prx800.html). |

## Selección automática
Para cada marca: (1) comprobar banco, (2) probar dos PN distintos, (3) buscar matriz/índice oficial, (4) adaptar extractor existente, (5) medir coincidencias exactas/campos nuevos/conflictos y (6) continuar solo si aporta. Utilizar herramientas autorizadas de navegador/HTTP, Firecrawl/Exa y parsers de PDF/XLSX; respetar cuotas y acceso. Las imágenes pueden aprovechar librerías oficiales y galerías por familia, pero únicamente cuando la variante y el derecho de uso están confirmados. No inventar rutas de CDN ni descargar todo internet.
