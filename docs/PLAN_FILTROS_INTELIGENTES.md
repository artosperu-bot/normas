# Plan de filtros inteligentes S-TECH

## 1. Objetivo

Cuando el usuario seleccione una categoría o subcategoría, mostrar filtros relevantes para esa clase de producto. La interfaz preferida es un panel lateral izquierdo. Los filtros deben basarse en atributos normalizados, no en búsquedas improvisadas dentro del título.

## 2. Reglas generales

1. Una sola categoría primaria por producto maestro.
2. Los filtros se cargan según categoría y subcategoría.
3. Solo mostrar atributos aplicables a esa subcategoría.
4. Ocultar filtros sin valores disponibles.
5. Mostrar conteo de productos maestros por valor, no conteo de ofertas de distribuidores.
6. Usar valores normalizados y unidades coherentes.
7. No mezclar capacidad de RAM con almacenamiento.
8. No mezclar M.2 (formato) con NVMe (protocolo).
9. No mezclar VA con W, mAh con Wh, MHz con MT/s.
10. No filtrar por un valor INFERRED en atributos críticos.
11. Las ofertas, precio, stock y ubicación son facetas comerciales separadas de la identidad.
12. Los filtros de abastecimiento mayorista no deben confundirse con el stock propio ERP ni con disponibilidad de marketplaces.

## 3. Estados permitidos para filtros

Para facetas públicas:
- VERIFIED_MANUFACTURER;
- VERIFIED_OFFICIAL_DOCUMENT;
- SUPPLIER_REPORTED solo cuando el dato haya pasado reglas de consistencia y el perfil de filtro lo permita expresamente.

Excluir por defecto:
- INFERRED;
- MISSING;
- CONFLICT;
- datos no tipados;
- texto libre no normalizado.

Si el dato procede solo del distribuidor, conservar la procedencia en el registro interno.

## 4. Perfiles de filtros iniciales

### Computadoras — laptops
- marca;
- familia/modelo;
- procesador/familia;
- RAM instalada;
- tipo y velocidad de RAM;
- almacenamiento y capacidad;
- tipo de SSD;
- tamaño y resolución de pantalla;
- GPU;
- sistema operativo;
- idioma/distribución del teclado;
- pantalla táctil;
- precio de venta (solo desde política de tienda, no costo mayorista).

### Desktop / mini PC / AIO
- marca;
- formato;
- procesador;
- RAM instalada;
- almacenamiento;
- GPU;
- sistema operativo;
- conectividad;
- expansión.

### Servidores y datacenter
- formato rack/torre/blade;
- sockets y procesadores;
- RAM instalada/máxima;
- bahías y discos;
- controladora RAID/HBA;
- fuentes redundantes;
- red;
- gestión remota;
- profundidad/rack units.

### Componentes — RAM
- DDR;
- capacidad total;
- capacidad por módulo;
- cantidad de módulos;
- DIMM/SO-DIMM;
- velocidad;
- ECC;
- registered;
- latencia;
- voltaje.

### Componentes — placas madre
- socket;
- chipset;
- formato;
- DDR;
- máximo RAM;
- slots;
- M.2;
- SATA;
- PCIe;
- Wi-Fi/Bluetooth;
- Ethernet.

### Componentes — tarjetas gráficas
- fabricante de GPU;
- modelo de GPU;
- VRAM;
- tipo de memoria;
- frecuencia;
- dimensiones;
- conectores;
- salidas;
- refrigeración.

### Almacenamiento — SSD/HDD
- capacidad;
- SATA/NVMe/PCIe/SAS;
- formato;
- tipo NAND;
- lectura/escritura;
- TBW;
- MTBF;
- uso interno/externo.

### USB / tarjetas de memoria
- capacidad;
- interfaz;
- generación;
- lectura/escritura;
- clase UHS/V;
- formato.

### Impresoras
- tecnología;
- tinta/láser/térmica/matricial;
- color/monocromo;
- imprime/escanea/copia/fax;
- ADF;
- dúplex;
- ppm;
- conectividad;
- formato máximo.

### Escáneres
- tipo;
- ADF/flatbed;
- simplex/dúplex;
- ppm/ipm;
- resolución óptica;
- tamaño de documento;
- conectividad.

### Consumibles
- marca;
- tipo de consumible;
- color;
- rendimiento;
- capacidad;
- pack;
- impresoras compatibles.

### Monitores
- pulgadas;
- resolución;
- panel;
- frecuencia Hz;
- respuesta ms;
- brillo;
- curvo/plano;
- relación de aspecto;
- puertos;
- VESA.

### Redes
- tipo de equipo;
- Wi-Fi estándar;
- bandas;
- puertos;
- velocidad;
- PoE;
- presupuesto PoE;
- SFP/SFP+;
- administración;
- montaje.

### Audio y periféricos
- tipo;
- conexión;
- USB-A/USB-C/Bluetooth/RF;
- micrófono;
- cancelación de ruido;
- certificación Teams/UC;
- idioma de teclado;
- DPI;
- compatibilidad.

### Energía
- UPS/estabilizador/protector/PDU/power bank;
- topología;
- VA;
- W;
- tensión de entrada/salida;
- onda;
- autonomía;
- capacidad Wh/mAh;
- puertos y tomas.

### Seguridad
- IP/analógica;
- resolución;
- lente;
- sensor;
- IR;
- PoE;
- IP rating;
- canales DVR/NVR;
- almacenamiento;
- protocolos.

### Móviles/tablets
- marca;
- modelo;
- región;
- RAM;
- almacenamiento;
- color;
- tamaño/resolución de pantalla;
- conectividad;
- batería;
- sistema operativo.

### Software/licencias
- edición;
- modalidad;
- duración;
- usuarios/dispositivos;
- región;
- soporte;
- versión.

## 5. Comportamiento de interfaz

- Panel izquierdo en desktop; drawer en móvil.
- Mostrar categoría/subcategoría activa y permitir limpiar filtros.
- Cada faceta muestra valores y conteos.
- Rango numérico para precio, pulgadas, RAM, capacidad, velocidad y potencia cuando tenga sentido.
- Chips visibles de filtros activos.
- No resetear categoría al quitar un filtro.
- Mantener filtros válidos al navegar entre páginas.
- Si cambia subcategoría, retirar filtros que ya no aplican y explicar los cambios si se perderían selecciones.
- No mostrar valores vacíos ni "0" si el valor no es confiable.
- Ordenar valores por relevancia y conteo; valores técnicos deben mostrarse con unidad.
- Los filtros de precio de venta deben usar la fuente comercial de la tienda, nunca el costo del mayorista.

## 6. Pruebas de aceptación

- RAM no aparece como almacenamiento.
- SSD NVMe no se mezcla con SSD SATA.
- M.2 no se presenta como interfaz.
- RAM instalada no se mezcla con RAM máxima.
- VA y W se filtran por separado.
- Los filtros de impresora distinguen tecnología y multifunción.
- Un headset USB-C no se mezcla con Bluetooth por tener ambos términos en descripción.
- Los filtros solo cuentan maestros únicos, aunque haya cinco ofertas.
- Un dato inferido no crea una faceta crítica.
- Producto sin stock sigue existiendo en catálogo; disponibilidad es filtro comercial independiente.

## 7. Implementación

Primero preparar perfiles JSON y vista de solo lectura en staging. No alterar el catálogo de producción ni la base hasta que el diccionario y las reglas estén validados.
