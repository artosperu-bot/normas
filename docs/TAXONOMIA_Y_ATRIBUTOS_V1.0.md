# Taxonomía y atributos S-TECH — v1.0

**Estado:** propuesta de taxonomía canónica para validación.  
**Versión:** taxonomy-1.0-draft.

## 1. Reglas generales

La taxonomía de S-TECH es independiente de las categorías de cada distribuidor y de las categorías de publicación por canal.

Jerarquía:
1. categoría;
2. subcategoría;
3. tipo de artículo;
4. atributos técnicos;
5. atributos de variante;
6. relaciones de compatibilidad.

No usar una categoría única "Accesorios" para todo. No clasificar por marca. No usar la categoría original como verdad. Si hay conflicto entre categoría original y el producto real, clasificar por función comprobada y conservar el dato original.

Estados: CLASIFICADO_VERIFICADO, CLASIFICADO_INFERIDO, PENDIENTE, CONFLICTO, INVALIDO. Inferido nunca se presenta como verificado.

## 2. Categorías y subcategorías canónicas

### COMPUTADORAS
- Laptop / notebook
- Desktop / torre
- All-in-One
- Mini PC / barebone
- Workstation
- Thin client
- Computadora industrial / embebida

### SERVIDORES Y DATACENTER
- Servidores rack, torre y blade
- Storage arrays / SAN / NAS empresarial
- Racks y gabinetes de datacenter
- HBA y controladoras
- Accesorios específicos de datacenter

### COMPONENTES
- Procesadores
- Placas madre
- Memoria RAM
- Tarjetas gráficas
- Fuentes de poder
- Gabinetes / cases
- Refrigeración CPU / GPU / gabinete
- Tarjetas de expansión
- Controladoras y tarjetas de sonido
- Unidades ópticas internas
- Componentes de servidor

### ALMACENAMIENTO
- SSD interno SATA
- SSD interno NVMe / PCIe
- SSD externo
- HDD interno
- HDD externo
- Unidades USB flash
- Tarjetas SD / microSD
- Unidades ópticas y medios
- Almacenamiento NAS / empresarial
- Cintas de respaldo

### IMPRESIÓN Y DIGITALIZACIÓN
- Impresoras inkjet
- Impresoras láser
- Impresoras matriciales
- Impresoras térmicas / recibos
- Impresoras de etiquetas
- Multifuncionales
- Escáneres
- Plotters
- Fotocopiadoras
- Accesorios de impresión

### CONSUMIBLES
- Tintas / botellas
- Cartuchos inkjet
- Tóner
- Tambores / unidades de imagen
- Cintas / ribbons
- Papel y etiquetas
- Medios de impresión
- Kits de mantenimiento

### MONITORES Y PANTALLAS
- Monitores
- Monitores profesionales
- Pantallas interactivas
- Digital signage / LFD
- Televisores
- Pantallas táctiles
- Accesorios de pantalla

### PROYECCIÓN
- Proyectores
- Pantallas de proyección
- Lámparas / fuentes de luz
- Soportes y accesorios

### REDES Y COMUNICACIONES
- Routers
- Switches
- Access points
- Adaptadores de red / NIC
- Firewalls / seguridad de red
- Módems / gateways
- Transceptores SFP / módulos ópticos
- Antenas
- Cableado cobre
- Fibra óptica
- Patch panels, racks y gabinetes de red
- Hubs y controladoras
- Telefonía / comunicaciones
- Equipos de videoconferencia (si el tipo principal es comunicación)

### AUDIO Y VIDEO
- Headsets / audífonos
- Micrófonos
- Parlantes / altavoces
- Barras de sonido
- Webcams
- Cámaras de conferencia
- Sistemas de videoconferencia
- Capturadoras y accesorios AV
- Reproductores y equipos de video

### SEGURIDAD ELECTRÓNICA
- Cámaras IP
- Cámaras analógicas
- DVR
- NVR
- Kits CCTV
- Control de acceso
- Lectores y terminales
- Alarmas e intrusión
- Sensores
- Intercomunicadores
- Detección de incendio
- Accesorios de seguridad

### ENERGÍA
- UPS offline / standby
- UPS line-interactive
- UPS online / doble conversión
- Estabilizadores / AVR
- Protectores de tensión / supresores
- PDU
- Baterías
- Power banks
- Fuentes y adaptadores de energía
- Inversores y soluciones de respaldo

### DISPOSITIVOS MÓVILES Y WEARABLES
- Smartphones
- Celulares básicos
- Tablets
- Relojes inteligentes
- Trackers
- Accesorios móviles

La ubicación de tablets debe ser única en el código de taxonomía; la navegación podrá mostrar una entrada secundaria si el diseño lo requiere, sin duplicar la identidad.

### PERIFÉRICOS Y ACCESORIOS
- Teclados
- Mouse
- Combos teclado/mouse
- Docks / docking stations
- Hubs
- Cables y adaptadores
- Cargadores
- Mochilas y maletines
- Fundas y protectores
- Bases y soportes
- Pads
- Webcams y accesorios
- Adaptadores de corriente y conectividad

### SOFTWARE Y LICENCIAS
- Sistemas operativos
- Ofimática y productividad
- Seguridad / antivirus
- Software empresarial
- Licencias perpetuas
- Suscripciones
- Licencias por usuario / dispositivo
- Servicios cloud

### SERVICIOS
- Garantía extendida
- Soporte técnico
- Mantenimiento
- Instalación
- Implementación
- Consultoría
- Suscripciones de soporte

### PUNTOS DE VENTA
- Terminales POS
- Impresoras de recibos
- Lectores de códigos de barras
- Cajones de dinero
- Lectores de tarjetas
- Balanzas
- Impresoras fiscales
- Accesorios POS

### REPUESTOS
- Componentes internos
- Baterías de reemplazo
- Pantallas y paneles
- Teclados de repuesto
- Fuentes y cargadores específicos
- Rodillos / cabezales / kits de mantenimiento
- Repuestos de impresora
- Piezas de servidor
- Repuestos de seguridad

Cada repuesto requiere compatibilidad documentada. No clasificar como repuesto un accesorio genérico.

### MUEBLES Y OFICINA
- Sillas
- Escritorios
- Muebles de almacenamiento
- Soportes
- Organización de oficina

### GAMING
- Consolas
- Controles
- Videojuegos
- Accesorios de consola
- Sillas gaming
- Periféricos gaming (si la navegación exige categoría Gaming, mantener categoría principal Periféricos y atributo uso=Gaming o relación secundaria)

### ELECTRODOMÉSTICOS Y EQUIPOS VARIOS
- Equipos domésticos comercializados por distribuidores
- Accesorios específicos

### MERCHANDISING
- Material promocional
- Regalos empresariales
- Artículos de marca

### PENDIENTE DE CLASIFICACIÓN
No es categoría comercial final. Es una cola de trabajo con motivo obligatorio.

## 3. Mapeo de categorías originales observadas

Los siguientes valores aparecen en las fuentes y sirven como pistas iniciales:

| Categoría de origen | Destino inicial sugerido | Regla |
|---|---|---|
| ALMACENAMIENTO / Almacenamiento | Almacenamiento | Revisar RAM, consumibles y accesorios mal ubicados |
| MEMORIAS | Almacenamiento o Componentes | RAM → Componentes; flash/SD → Almacenamiento |
| COMPONENTES / Componentes Informáticos | Componentes | Confirmar tipo exacto |
| COMPUTADORAS / Computadores | Computadoras | Tablet requiere decisión canónica única |
| REDES / Redes / COMUNICACIONES / Comunicaciones | Redes y comunicaciones | Videoconferencia puede ir a Audio y video |
| MONITORES / Monitores | Monitores y pantallas | Proyectores no deben quedar aquí |
| Monitores & Proyectores | Monitores o Proyección | Revisar producto |
| IMPRESION / Impresoras y Escáneres | Impresión y digitalización | Consumibles van a Consumibles |
| Consumibles y Media | Consumibles o Almacenamiento | Media debe distinguir USB/SD de papel/tinta |
| REPUESTOS | Repuestos | Exigir modelo compatible |
| ACC. DE COMPUTO / ACCESORIOS / Periféricos / Accesorios para Computadores | Periféricos y accesorios | Producto real determina categoría |
| ACC. GAMING / GAMING | Gaming o Periféricos | No todo periférico gamer es consola |
| Audio y Video / AUDIO / VIDEO / EQUIPOS TV Y VIDEO | Audio y video o Monitores/Proyección | Resolver por función |
| Vigilancia de Video / SEGURIDAD / CAMARAS | Seguridad electrónica | Confirmar tipo de equipo |
| Control de Acceso / Intrusión / Seguridad y Automatización / Incendio | Seguridad electrónica | Detección de incendio conserva subtipo |
| CELULARES / Celulares / Tecnología Portátil | Dispositivos móviles y wearables | Trackers → wearables |
| ENERGIA / RESPALDO DE ENERGÍA / Protección de Poder / REGULADOR / PROTECCIÓN | Energía | Distinguir UPS, AVR, batería y protector |
| Proyectores | Proyección | No monitor |
| SERVIDORES | Computadoras o Servidores y datacenter | Definir subcategoría específica |
| SOFTWARE / Software | Software y licencias | Separar licencia y suscripción |
| SERVICIOS | Servicios | No inventar stock físico |
| PUNTOS DE VENTA / Puntos de Venta | Puntos de venta | Mantener tipo POS |
| MUEBLES / Muebles | Muebles y oficina | Clasificar silla/escritorio |
| Maletines / MALETIN / MOCHILA / FUNDA | Periféricos y accesorios | Distinguir bolsa, funda y protector |
| Electrodomésticos | Electrodomésticos y equipos varios | Conservar subcategoría |
| MERCHANDISING / REGALOS DE IMP | Merchandising | No publicar como equipo informático |
| DATOS INVALIDOS | Cuarentena | No publicar ni fusionar |
| OTROS ACC. DE COMP. / ACC. GENÉRICOS | Periféricos y accesorios | Solo si se identifica el artículo |
| ACC. P/NOTEBOOK / ACC. P/TABLET / ACC. P/SMARTPHONE | Periféricos y accesorios o Accesorios móviles | Clasificar según dispositivo compatible |

Este mapeo es deliberadamente orientativo. Nunca aplicar un reemplazo masivo sin validar los productos.

## 4. Diccionario de atributos comunes

Los atributos deben almacenarse con valor tipado, unidad, valor raw, valor normalizado, fuente y estado.

| Código | Tipo | Unidad/valores | Filtro | Crítico según categoría |
|---|---|---|---|---|
| manufacturer_brand | texto | marca canónica | Sí | Sí |
| manufacturer_part_number | texto | PN | Búsqueda | Sí |
| gtin | texto | GTIN-14 | Búsqueda | Sí |
| model | texto | modelo | Sí | Sí |
| color | enum/texto | color normalizado | Sí | Sí cuando variante |
| region | texto | código regional | Opcional | Sí cuando variante |
| condition | enum | nuevo/refurbished/used/open-box | Sí | Sí |
| pack_quantity | entero | unidades | Sí | Sí |
| ram_capacity_gb | decimal | GB | Sí | Sí en computadoras/RAM |
| ram_type | enum | DDR4/DDR5/LPDDR | Sí | Sí |
| ram_speed | entero | MT/s | Sí | Según RAM |
| storage_capacity_gb | decimal | GB | Sí | Sí en almacenamiento/equipos |
| storage_interface | enum | SATA/NVMe/PCIe/USB | Sí | Sí |
| storage_form_factor | texto | 2.5/M.2 2280 etc. | Sí | Sí |
| cpu_model | texto | fabricante/modelo | Sí | Sí en equipos |
| gpu_model | texto | modelo | Sí | Sí en GPU/equipos |
| gpu_vram_gb | decimal | GB | Sí | Sí en GPU |
| screen_size_in | decimal | pulgadas | Sí | Sí en pantallas |
| resolution | texto | ancho x alto | Sí | Sí en pantallas |
| refresh_rate_hz | entero | Hz | Sí | Según pantalla |
| panel_type | enum | IPS/VA/TN/OLED etc. | Sí | Según pantalla |
| brightness_nits | entero | nits | Sí | No |
| response_time_ms | decimal | ms | Sí | No |
| connectivity | lista | USB, BT, Wi-Fi, LAN | Sí | Según producto |
| keyboard_layout | enum | ES-LA/ES-ES/US/etc. | Sí | Sí en laptop/teclado |
| interface_ports | lista | USB-A/C, HDMI, DP, RJ45 | Sí | Según producto |
| power_w | decimal | W | Sí | Sí en fuentes/cargadores |
| capacity_va | decimal | VA | Sí | Sí en UPS |
| input_voltage_v | rango | V | Sí | Sí en energía |
| output_voltage_v | rango | V | Sí | Sí en energía |
| poe_budget_w | decimal | W | Sí | Según red |
| print_technology | enum | inkjet/laser/thermal etc. | Sí | Sí |
| print_color | enum | mono/color | Sí | Según impresora |
| print_speed_ppm | decimal | ppm | Sí | No |
| scan_resolution_dpi | entero | dpi | Sí | Según escáner |
| ink_toner_color | enum | BK/C/M/Y etc. | Sí | Sí |
| yield_pages | entero | páginas | Sí | Sí en consumibles |
| compatibility_models | lista | modelos | Sí | Relación, no identidad |
| warranty_months | entero | meses | Sí | Comercial |
| weight_kg | decimal | kg | No | No |
| dimensions_mm | objeto | mm | No | No |

## 5. Matriz de filtros por subcategoría

### Laptop / notebook
- Marca, CPU, familia/generación CPU, RAM instalada, tipo/velocidad RAM, almacenamiento y tipo SSD, tamaño/resolución de pantalla, GPU, sistema operativo, teclado/idioma, pantalla táctil, color y precio.
- No confundir RAM máxima con RAM instalada.
- No inferir GPU dedicada por el nombre del procesador.

### Desktop / AIO / mini PC
- Formato, CPU, RAM, almacenamiento, GPU, sistema operativo, conectividad, expansión y fuente.
- En equipos barebone, separar lo incluido de lo que requiere compra adicional.

### Procesadores
- Socket, familia, generación, núcleos/hilos, frecuencia base/turbo, caché, TDP, gráficos integrados y disipador incluido.

### Placas madre
- Socket, chipset, formato, DDR, slots RAM, capacidad máxima, M.2, SATA, PCIe, Wi-Fi, Bluetooth, Ethernet y revisión.
- La revisión debe conservarse cuando fabricante la separa.

### RAM
- Capacidad por módulo y total de kit, cantidad de módulos, DDR, DIMM/SODIMM, velocidad, ECC, registered/buffered, latencia, voltaje y perfil.
- Un kit 2x8 GB no se equipara a un módulo 16 GB sin validar SKU.

### GPU
- Chip GPU, VRAM, tipo de VRAM, fabricante de tarjeta, modelo exacto, frecuencia/OC, slots, longitud, conectores de energía y salidas.
- No inferir VRAM a partir del nombre de GPU.

### SSD/HDD
- Capacidad, interfaz, formato, protocolo, lectura/escritura, NAND, TBW, MTBF, cifrado y temperatura.
- SATA no es NVMe. M.2 es formato, no protocolo.

### USB/SD
- Capacidad, interfaz, generación, velocidad lectura/escritura, clase UHS/V y presentación.

### Impresoras
- Tecnología, color/monocromo, funciones, formatos, dúplex, ADF, ppm, resolución, conectividad, ciclo de trabajo y consumibles compatibles.
- Multifunción no es sinónimo de escáner independiente.

### Escáneres
- Tipo, ADF/flatbed, simplex/duplex, ppm/ipm, resolución óptica, tamaño de papel y conectividad.

### Tintas/tóner
- Part Number, color, tipo, rendimiento, presentación/pack, región y modelos compatibles.
- Rendimiento no se inventa a partir de la capacidad en ml.

### Monitores
- Pulgadas, resolución, panel, Hz, tiempo de respuesta, brillo, contraste, curvatura, relación de aspecto, puertos, VESA y sincronización.

### Routers/AP
- Wi-Fi estándar/generación, bandas, throughput, antenas, puertos, seguridad, mesh, gestión y PoE si aplica.

### Switches
- Puertos, velocidad por puerto, PoE, presupuesto PoE, capa L2/L3, SFP/SFP+, administración, montaje y ventilación.

### Headsets/teclados/mouse
- Conexión, USB-A/C, Bluetooth, dongle, cable, micrófono, cancelación de ruido, certificación Teams/UC, distribución de teclado, idioma, DPI, botones, ergonomía y compatibilidad.

### Cámaras y seguridad
- Tecnología IP/analógica, resolución, sensor, lente/focal, IR, WDR, PoE, IP rating, canales, almacenamiento, protocolos y compatibilidad.

### UPS/estabilizadores
- Topología, VA, W, factor de potencia, entrada/salida, rango de regulación, onda, autonomía, batería, tomas, protección y formato.

### Power banks/cargadores
- Capacidad mAh/Wh, potencia máxima, perfiles PD/PPS/QC, puertos, cable integrado, entrada, salida y compatibilidad declarada.

### POS
- Tipo, interfaz, protocolo, velocidad, ancho de impresión/lectura, conectividad, papel, accesorios y sistema compatible.

### Software/licencias
- Fabricante, producto, edición, versión, tipo de licencia, duración, usuarios/dispositivos, región, modalidad y soporte.
- No tratar una licencia como stock físico.

## 6. Normalización de valores

- Capacidad de almacenamiento: guardar unidad base en bytes o GB decimal y valor visible original; declarar si el fabricante usa GB/TB decimal.
- RAM: GB y MT/s; no mezclar MHz con MT/s sin conservar la unidad original.
- Pantallas: pulgadas, píxeles y Hz.
- Energía: W y VA como magnitudes distintas.
- Voltaje: V y rango.
- Peso: kg; dimensiones: mm.
- Velocidad: conservar unidad y protocolo de medición.
- Colores: diccionario de sinónimos, conservar nombre de fabricante.
- Conectividad: valores múltiples con estándar y versión.

## 7. Calidad de atributos

Estados por atributo:
- VERIFIED_MANUFACTURER
- VERIFIED_OFFICIAL_DOCUMENT
- SUPPLIER_REPORTED
- INFERRED
- MISSING
- CONFLICT
- NOT_APPLICABLE

Solo los dos primeros se presentan como verificados oficialmente. SUPPLIER_REPORTED puede mostrarse con procedencia cuando sea útil, pero no debe ocultarse su nivel de evidencia.

## 8. Filtros de tienda

La interfaz debe construir facetas a partir de valores normalizados:
- no generar filtros con textos libres sin limpiar;
- contar productos distintos, no ofertas de distribuidor;
- filtrar por maestro/variante;
- no mostrar duplicados por proveedor;
- mantener categoría y subcategoría;
- permitir rangos numéricos;
- permitir múltiples valores para conectividad y compatibilidad;
- ordenar opciones por relevancia y disponibilidad, sin borrar productos sin stock del maestro;
- no usar stock de distribuidor como si fuera inventario propio.

## 9. Datos que no son especificaciones

Excluir de atributos técnicos:
- almacenes, ciudades y ubicaciones;
- stock, operadores, "en stock", alertas y umbrales;
- botones, labels, mensajes de búsqueda y textos de formulario;
- preguntas de cantidad, correos, teléfonos, nombres o datos de contacto;
- textos promocionales temporales;
- campos internos del parser.

La información personal o de contacto detectada en una captura debe filtrarse de toda salida de agente, descripción, imagen, SEO y catálogo público.
