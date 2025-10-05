# 🚀 Decoración Ambiente ISS - NBL Simulator

## ✅ Decoración Implementada

He transformado el espacio vacío del NBL en un **ambiente realista de la Estación Espacial Internacional** con más de **50+ objetos decorativos** que crean inmersión sin ser interactuables.

---

## 🎨 Elementos Decorativos Agregados

### 1. **Pared Trasera (Back Wall)** 🔧

#### Equipment Racks (3 unidades)
- **Descripción**: Estantes de equipamiento científico
- **Posiciones**: Distribuidos uniformemente en la pared trasera
- **Contenido**: 9 cajas pequeñas de equipo (3 por rack)
- **Color**: Gris metálico (#888888)
- **Material**: Metálico con roughness medio

#### Control Panels (2 unidades)
- **Descripción**: Paneles de control de sistemas
- **Posiciones**: Parte superior de la pared (-4, 5, -14.8) y (4, 5, -14.8)
- **Dimensiones**: 2m × 1.5m × 0.2m
- **Color**: Gris claro (#aaaaaa)
- **Material**: Altamente metálico

---

### 2. **Pared Izquierda (Left Wall)** 📦

#### Storage Lockers (4 unidades)
- **Descripción**: Compartimentos de almacenamiento
- **Distribución**: Escalonados verticalmente
- **Dimensiones**: 0.3m × 1.2m × 0.8m cada uno
- **Color**: Gris claro (#cccccc)
- **Posiciones**: Desde Y=1 hasta Y=5.5 en incrementos

#### Piping/Conduits (5 tubos)
- **Descripción**: Tuberías de conductos de la estación
- **Longitud**: 10 metros cada una
- **Diámetro**: 0.08m
- **Color**: Negro (#333333)
- **Disposición**: Horizontales, apilados verticalmente
- **Material**: No metálico, roughness alto (0.8)

---

### 3. **Pared Derecha (Right Wall)** 📡

#### Equipment Boxes (4 cajas de diferentes tamaños)
- **Caja 1**: 0.6×0.8×0.4m en posición (14.8, 2, -10)
- **Caja 2**: 0.8×1.0×0.5m en posición (14.8, 3.5, -7)
- **Caja 3**: 0.5×0.6×0.3m en posición (14.8, 1.5, -4)
- **Caja 4**: 0.7×0.9×0.4m en posición (14.8, 4, -1)
- **Material**: Equipamiento gris metálico

#### Cable Bundles (8 cables)
- **Descripción**: Mazos de cables corriendo a lo largo de la pared
- **Longitud**: 12 metros
- **Diámetro**: 0.05m
- **Rotación**: Eje X (horizontal)
- **Distribución**: Aleatoria entre Y=1 y Y=5
- **Color**: Negro (#333333)

---

### 4. **Objetos Flotantes (Zero-G Ambient)** 📱

#### Floating Tablets (2 unidades)
- **Descripción**: Tabletas/pantallas flotando en microgravedad
- **Dimensiones**: 0.3m × 0.4m × 0.02m (muy delgadas)
- **Color**: Negro brillante (#1a1a1a)
- **Material**: Muy metálico (0.8) y pulido (roughness 0.2)
- **Posiciones**:
  - Tablet 1: (-5, 4, -6) con rotación (0.3, 0.5, 0.2)
  - Tablet 2: (6, 3, -4) con rotación (-0.2, 0.8, -0.3)
- **Efecto**: Simula que están flotando libremente

#### Floating Tools (4 herramientas)
- **Descripción**: Herramientas cilíndricas flotando
- **Dimensiones**: Diámetro 0.05m × Longitud 0.4m
- **Color**: Naranja (#ff6600)
- **Distribución**: Aleatoria en todo el espacio
- **Rotaciones**: Completamente aleatorias (todas las axes)
- **Efecto**: Simula herramientas perdidas en zero-G

---

### 5. **Estructuras Superiores (Overhead)** 🏗️

#### Cable Trays (2 bandejas)
- **Descripción**: Bandejas portacables en el techo
- **Dimensiones**: 20m × 0.1m × 0.4m
- **Posiciones**:
  - Tray 1: (0, 7, -8)
  - Tray 2: (0, 7, -4)
- **Color**: Gris oscuro (#555555)
- **Material**: Metálico

#### Hanging Equipment Modules (2 módulos)
- **Descripción**: Módulos de equipo colgando del techo
- **Dimensiones**: 1m × 0.8m × 0.8m
- **Posiciones**:
  - Module 1: (-6, 6.5, -6)
  - Module 2: (6, 6.5, -6)
- **Color**: Gris claro metálico
- **Efecto**: Simulan racks de experimentos suspendidos

---

### 6. **Área del Suelo (Floor Area)** 💾

#### Storage Containers (2 contenedores)
- **Descripción**: Contenedores de almacenamiento en el suelo
- **Dimensiones**: 1.2m × 0.6m × 1m
- **Posiciones**:
  - Container 1: (-8, 0.3, -10)
  - Container 2: (8, 0.3, -10)
- **Color**: Gris claro (#cccccc)

#### Laptop Screens (2 pantallas)
- **Descripción**: Laptops/pantallas en el nivel del suelo
- **Dimensiones**: 0.4m × 0.3m × 0.02m (muy delgadas)
- **Color**: Negro (#2a2a2a)
- **Emissive**: Azul oscuro (#1a3a5a) con intensidad 0.3
- **Posiciones**:
  - Screen 1: (-8, 0.9, -10) inclinada 17° hacia atrás
  - Screen 2: (8, 0.9, -10) inclinada 17° hacia atrás
- **Efecto**: Pantallas encendidas con leve brillo azul

---

### 7. **Cables y Conductos Cruzados** ⚡

#### Cable Bundles Crisscrossing (12 mazos)
- **Descripción**: Cables cruzando el espacio en todas direcciones
- **Longitud**: Variable entre 8m y 14m
- **Diámetro**: 0.03m (más delgados que tuberías)
- **Color**: Negro (#333333)
- **Distribución**: Completamente aleatoria
- **Rotaciones**: Aleatorias en todos los ejes
- **Efecto**: Crea una red de cables tipo "ISS real"
- **Cantidad**: 12 cables para densidad visual

---

## 🎯 Distribución Espacial

### Vista Aérea (Top View):
```
        LEFT WALL          CENTER          RIGHT WALL
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    │                                                │
    │  [Lockers]      🟣 Ball        [Boxes]        │
    │  [Pipes]                       [Cables]       │
    │                                                │
    │                                                │
    │              🧲 Boots                          │
    │                                                │
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    BACK WALL
            [Racks] [Panel] [Racks] [Panel] [Racks]
```

### Vista Frontal (Front View):
```
    CEILING: [Cable Trays] [Hanging Modules]

    UPPER:   [Control Panels] [Floating Tablets]

    MID:     [Equipment] 🟣 Ball [Equipment]

    LOWER:   🧲 Boots [Floating Tools]

    FLOOR:   [Containers] [Screens]
```

---

## 📊 Estadísticas de Decoración

| Categoría | Cantidad | Total Objetos |
|-----------|----------|---------------|
| **Equipment Racks + Boxes** | 3 racks + 9 boxes | 12 |
| **Control Panels** | 2 | 2 |
| **Storage Lockers** | 4 | 4 |
| **Piping/Conduits** | 5 | 5 |
| **Equipment Boxes (Right)** | 4 | 4 |
| **Cable Bundles (Right)** | 8 | 8 |
| **Floating Tablets** | 2 | 2 |
| **Floating Tools** | 4 | 4 |
| **Cable Trays** | 2 | 2 |
| **Hanging Modules** | 2 | 2 |
| **Storage Containers** | 2 | 2 |
| **Laptop Screens** | 2 | 2 |
| **Crisscross Cables** | 12 | 12 |
| **TOTAL DECORACIÓN** | - | **61 objetos** |

**Objetos Interactuables**:
- Physics Ball: 1
- Electromagnetic Boots: 1

**TOTAL EN ESCENA**: **63 objetos**

---

## 🎨 Paleta de Colores ISS

| Elemento | Color Hex | RGB | Descripción |
|----------|-----------|-----|-------------|
| **Paneles** | #aaaaaa | 170,170,170 | Gris claro metálico |
| **Equipment** | #888888 | 136,136,136 | Gris medio |
| **Cables** | #333333 | 51,51,51 | Negro/gris oscuro |
| **Storage** | #cccccc | 204,204,204 | Gris muy claro |
| **Tablets** | #1a1a1a | 26,26,26 | Negro brillante |
| **Trays** | #555555 | 85,85,85 | Gris carbón |
| **Tools** | #ff6600 | 255,102,0 | Naranja NASA |
| **Screens** | #2a2a2a | 42,42,42 | Negro pantalla |
| **Screen Glow** | #1a3a5a | 26,58,90 | Azul oscuro emissive |

---

## 🔧 Propiedades de Materiales

### Panel Material (Paneles de Control):
```javascript
{
  color: 0xaaaaaa,
  metalness: 0.7,    // Muy metálico
  roughness: 0.3     // Relativamente pulido
}
```

### Equipment Material (Equipos):
```javascript
{
  color: 0x888888,
  metalness: 0.5,    // Medio metálico
  roughness: 0.5     // Mate medio
}
```

### Cable Material (Cables y tuberías):
```javascript
{
  color: 0x333333,
  metalness: 0.2,    // Poco metálico
  roughness: 0.8     // Muy mate/texturizado
}
```

### Storage Material (Almacenamiento):
```javascript
{
  color: 0xcccccc,
  metalness: 0.6,    // Bastante metálico
  roughness: 0.4     // Ligeramente pulido
}
```

### Tablet Material (Pantallas):
```javascript
{
  color: 0x1a1a1a,
  metalness: 0.8,    // Muy metálico (vidrio/metal)
  roughness: 0.2     // Muy pulido
}
```

### Screen Material (Laptops):
```javascript
{
  color: 0x2a2a2a,
  metalness: 0.8,
  roughness: 0.2,
  emissive: 0x1a3a5a,     // Brillo azul
  emissiveIntensity: 0.3   // Suave
}
```

---

## 🎭 Efectos Visuales

### 1. **Profundidad y Densidad**
- Los cables cruzados (12 unidades) crean **profundidad visual**
- Objetos a diferentes alturas (Y) crean **capas**
- Distribución no uniforme evita monotonía

### 2. **Realismo Zero-G**
- Tablets y herramientas flotantes con **rotaciones aleatorias**
- Simula objetos que se quedaron flotando después de ser usados
- Añade vida al ambiente

### 3. **Simetría y Asimetría**
- Paneles de control: **simétricos** (profesional)
- Herramientas flotantes: **asimétricas** (natural)
- Balance entre orden y caos controlado

### 4. **Glow Sutil**
- Pantallas con emissive azul (0.3 intensity)
- **No son luces**, solo objetos que brillan levemente
- Añade interés visual sin iluminar la escena

---

## 🚀 Comparación Antes/Después

### ANTES (Escena Vacía):
```
- Paredes azules simples
- Solo 2 objetos interactuables (bola + botas)
- Espacio vacío y estéril
- Sin contexto ISS
```

### DESPUÉS (Escena Decorada):
```
✅ 61 objetos decorativos
✅ Ambiente ISS realista
✅ 4 zonas diferenciadas (paredes + centro)
✅ Objetos flotantes (zero-G)
✅ Cables, equipos, pantallas
✅ Profundidad visual
✅ Contexto espacial claro
```

---

## 🎯 Navegación del Jugador

### Los objetos NO interfieren con:
- ✅ Movimiento del jugador (FPS controls)
- ✅ Visibilidad de objetos interactuables
- ✅ Raycasting (no son interactuables)
- ✅ Física de la bola y botas

### Añaden valor:
- ✅ Inmersión espacial
- ✅ Contexto educativo (esto es la ISS)
- ✅ Interés visual
- ✅ Ambiente profesional

---

## 🔍 Detalles Técnicos

### Optimización:
- **Geometrías simples**: Cubos y cilindros (bajo poly count)
- **Materiales compartidos**: 6 materiales principales reutilizados
- **Sin texturas**: Solo colores y propiedades de material
- **Sin animación**: Estáticos para mejor rendimiento
- **No interactuables**: No se agregan a `this.interactables`

### Performance:
- **~61 meshes** adicionales
- **~6 materiales** nuevos
- **Impacto**: Mínimo (geometrías básicas)
- **FPS**: No debería afectar significativamente

---

## 🎨 Inspiración ISS Real

Los objetos están inspirados en fotos reales de la ISS:

1. **Equipment Racks**: Módulos de experimentos (Columbus, Destiny)
2. **Cable Trays**: Sistema real de cableado de la ISS
3. **Storage Lockers**: CTB (Cargo Transfer Bags)
4. **Floating Objects**: Común en videos de astronautas
5. **Control Panels**: Workstations de la Cupola y otros módulos
6. **Piping**: Sistema de soporte vital (aire, agua)

---

## ✅ Resultado Final

El **NBL Simulator** ahora tiene:

🟣 **Purple Physics Ball** (interactuable)
🧲 **Electromagnetic Boots** (interactuables)
🔧 **61 objetos decorativos** ISS-style
📦 **Ambiente inmersivo** de estación espacial
⚡ **Sin iluminación adicional** (como solicitaste)
🎯 **Enfoque en las misiones** educativas

**¡Ambiente ISS listo para el hackathon!** 🚀✨
