# 🛰️ ISS Data Integration - Completed!

## ✅ Lo que se implementó

### 1. **Estructura de datos** (`/public/data/`)
- ✅ Carpeta `/public/data/` creada
- ✅ `iss-coordinates.json` - Archivo de ejemplo para coordenadas ISS históricas
- ✅ `pois-data.json` - 8 POIs con datos reales de NASA (imágenes, descripciones educativas, fuentes)
- ✅ `README.md` - Guía de cómo agregar tus propios datos

### 2. **Sistema de tracking en tiempo real** (`iss-tracker.js`)

#### Funcionalidades agregadas:
- ✅ **Carga de datos locales**: Lee `/public/data/iss-coordinates.json` al inicio
- ✅ **API en tiempo real**: Conecta a `wheretheiss.at` (actualiza cada 5 segundos, gratis, sin API key)
- ✅ **Fallback inteligente**: Si la API falla, usa datos locales automáticamente
- ✅ **Timestamp tracking**: Registra última actualización
- ✅ **Toggle data source**: Método `toggleDataSource(true/false)` para alternar entre API y datos locales

#### Métodos nuevos:
```javascript
// Cargar datos locales
issTracker.loadLocalData()

// Obtener tiempo desde última actualización
issTracker.getTimeSinceUpdate() // "Just now", "5 seconds ago", etc.

// Alternar fuente de datos
issTracker.toggleDataSource(false) // Usa datos locales
issTracker.toggleDataSource(true)  // Usa API en tiempo real

// Obtener datos históricos
issTracker.getHistoricalData()
```

### 3. **UI Actualizada en Cupola** (`cupola.js` + `cupola.css`)

#### Componentes agregados:
- ✅ **Indicador de actualización**: Muestra "Updated Just now / 5 seconds ago" con dot pulsante
- ✅ **Stats en vivo**:
  - Altitude (actualizada en vivo)
  - Speed (actualizada en vivo)
  - Location (calcula región: "Over Africa", "Over Pacific", etc.)
- ✅ **POIs mejorados**: Carga automática de `/public/data/pois-data.json`

#### Estilos CSS:
- ✅ Dot verde con animación de pulso cuando se actualiza
- ✅ Texto de timestamp con auto-refresh cada segundo

### 4. **POIs con datos reales de NASA**

El archivo `/public/data/pois-data.json` incluye:

| POI | Lat/Lng | Imagen NASA | Descripción Educativa |
|-----|---------|-------------|----------------------|
| Aurora Borealis | 66.5°N | ✅ | Estudio de magnetosfera |
| Sahara Desert | 23.4°N | ✅ | Tracking de polvo sahariano |
| Amazon Rainforest | 3.4°S | ✅ | Monitoreo de deforestación |
| Nile Delta at Night | 30.5°N | ✅ | Estudio de crecimiento urbano |
| Hurricane Systems | 15.5°N | ✅ | Mejora de pronósticos |
| Great Barrier Reef | 18.2°S | ✅ | Documentar bleaching |
| Himalayas | 28.0°N | ✅ | Monitoreo de glaciares |
| Wildfire Smoke | 37.0°N | ✅ | Calidad del aire |

Cada POI tiene:
- `imageUrl`: URL directa de NASA Image Library
- `description`: Descripción visual
- `educational`: Valor educativo / aplicación científica
- `nasaSource`: Link a la fuente original

---

## 🚀 Cómo funciona ahora

### Flujo de datos:

1. **Al cargar Cupola**:
   ```
   1. Carga datos locales de /public/data/iss-coordinates.json (si existen)
   2. Carga POIs mejorados de /public/data/pois-data.json (8 POIs con imágenes)
   3. Inicia conexión con API wheretheiss.at
   4. Actualiza posición ISS cada 5 segundos
   5. Muestra "Updated Just now" con dot pulsante
   ```

2. **Cada 5 segundos**:
   ```
   API Request → Procesa datos → Actualiza posición 3D →
   Actualiza stats (altitude, speed, location) →
   Emit evento 'iss-position' → Dot pulsa verde
   ```

3. **Si API falla**:
   ```
   Error detectado → Usa último dato local →
   Muestra warning en consola → Continúa funcionando
   ```

---

## 📊 Cómo agregar tus datos de NASA

### Opción 1: Usar datos estáticos de data.nasa.gov

1. Ve a https://data.nasa.gov/dataset/?q=ISS+Coords
2. Descarga CSV/JSON
3. Guarda como `/public/data/iss-coordinates.json`
4. Formato:
```json
[
  {
    "timestamp": "2024-10-04T12:00:00Z",
    "latitude": 25.4,
    "longitude": -85.2,
    "altitude": 408.5,
    "velocity": 27600
  }
]
```

### Opción 2: Usar API en tiempo real (YA FUNCIONA)

**No necesitas hacer nada**, ya está conectado a:
- API: `https://api.wheretheiss.at/v1/satellites/25544`
- Actualización: Cada 5 segundos
- Gratis: Sin API key

### Opción 3: Editar POIs con tus propias imágenes

1. Abre `/public/data/pois-data.json`
2. Busca más imágenes en https://images.nasa.gov/
3. Reemplaza `imageUrl` con la URL de la imagen `~large.jpg`
4. Guarda y recarga la página

---

## 🔧 Pruébalo ahora

### En consola del navegador:

```javascript
// Ver posición actual
issTracker.getCurrentData()

// Ver tiempo desde última actualización
issTracker.getTimeSinceUpdate()

// Ver datos históricos cargados
issTracker.getHistoricalData()

// Cambiar a datos locales (para testing)
issTracker.toggleDataSource(false)

// Volver a API en tiempo real
issTracker.toggleDataSource(true)
```

---

## 📝 Próximos pasos (opcional)

Si quieres seguir mejorando:

1. **Agregar trayectoria histórica**:
   - Usar `issTracker.getHistoricalData()` para dibujar path 3D
   - Mostrar "últimas 24 horas" de órbita

2. **Click en POIs para ver imágenes**:
   - Modal/overlay con imagen NASA full-res
   - Descripción educativa completa
   - Link a NASA source

3. **EONET Events dinámicos**:
   - Botón "Load Current Events"
   - Fetch de `https://eonet.gsfc.nasa.gov/api/v3/events`
   - Agregar marcadores de huracanes/incendios actuales

---

## ✅ Estado actual

- ✅ ISS position updating en tiempo real
- ✅ Stats en vivo (altitude, speed, location)
- ✅ Indicador "Updated X seconds ago"
- ✅ 8 POIs con imágenes reales de NASA
- ✅ Fallback a datos locales si API falla
- ✅ Sistema de eventos para extensibilidad

**Todo funcional y listo para el hackathon! 🎉**
