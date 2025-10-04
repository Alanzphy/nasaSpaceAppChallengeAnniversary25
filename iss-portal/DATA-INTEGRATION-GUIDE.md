# 📊 Guía de Integración de Datos - Cupola Module

Este documento explica cómo integrar tus datos en el módulo Cupola Vision 360°.

## 🎯 Sistema de Datos Preparado

### **Servicio ISS Tracker** (`src/services/iss-tracker.js`)

El servicio está listo para recibir datos de 3 formas:

#### 1. **Posición ISS en Tiempo Real**

```javascript
import { issTracker } from './services/iss-tracker.js';

// Método 1: Fetch automático (cada 5 segundos)
issTracker.startTracking(5000);

// Método 2: Proveer datos manualmente
issTracker.setISSPosition({
  latitude: 45.1234,
  longitude: -122.5678,
  timestamp: Date.now(),
  altitude: 408,      // opcional, default: 408 km
  velocity: 27600     // opcional, default: 27600 km/h
});
```

**¿Qué pasa cuando provees estos datos?**
- ✅ El marker ISS se mueve a esa posición en el globo 3D
- ✅ Se actualiza el info card con altitude/velocity
- ✅ Se calcula si está en luz solar o sombra (ajusta iluminación)
- ✅ Se determina sobre qué región está (África, Océano, etc.)

---

#### 2. **Imágenes EPIC de NASA**

```javascript
// Método 1: Fetch automático
await issTracker.fetchEPICImages('latest');

// Método 2: Proveer imágenes manualmente
issTracker.setEPICImages([
  {
    identifier: 'epic_1b_20231005123045',
    caption: 'Earth from DSCOVR',
    image: 'epic_1b_20231005123045.png',
    date: '2023-10-05 12:30:45',
    coords: {
      lat: 0,
      lon: 0,
      sun_j2000_position: {...},
      attitude_quaternions: {...}
    }
  }
]);
```

**¿Qué pasa cuando provees estos datos?**
- ✅ La imagen se puede usar como textura del globo terráqueo
- ✅ Se muestra en una galería de "Vistas del día"
- ✅ Overlay con metadata (fecha, coordenadas, etc.)

**Para aplicar la textura:**
```javascript
const imageUrl = `https://epic.gsfc.nasa.gov/archive/natural/2023/10/05/png/${image.image}.png`;
earthScene.loadEarthTexture(imageUrl);
```

---

#### 3. **Eventos Naturales EONET**

```javascript
// Método 1: Fetch automático
await issTracker.fetchEONETEvents(10);

// Método 2: Proveer eventos manualmente
issTracker.setEONETEvents([
  {
    id: 'EONET_6401',
    title: 'Hurricane Ian',
    description: 'Category 4 hurricane',
    category: 'Severe Storms',
    date: '2023-09-28',
    coordinates: [-82.5, 26.5], // [lng, lat]
    link: 'https://eonet.gsfc.nasa.gov/api/v3/events/EONET_6401'
  },
  {
    id: 'EONET_6402',
    title: 'Wildfire in California',
    category: 'Wildfires',
    coordinates: [-120.5, 38.5],
    // ...
  }
]);
```

**¿Qué pasa cuando provees estos datos?**
- ✅ Se agregan POIs dinámicos en las coordenadas del evento
- ✅ Color del marker según categoría (rojo=wildfires, naranja=tormentas, etc.)
- ✅ Se pueden mostrar notificaciones: "⚠️ Hurricane detected over Caribbean"
- ✅ Timeline de eventos observados

---

## 🔧 Métodos Disponibles en EarthScene

### **Actualizar Posición ISS**
```javascript
earthScene.updateISSPosition(latitude, longitude);
```

### **Cargar Textura de la Tierra**
```javascript
earthScene.loadEarthTexture('https://example.com/earth-texture.jpg');
```

### **Agregar POI Dinámico**
```javascript
earthScene.addPOI(
  'Hurricane Ian',  // nombre
  26.5,            // latitud
  -82.5,           // longitud
  0xEF4444         // color (hex)
);
```

### **Remover POI**
```javascript
earthScene.removePOI('Hurricane Ian');
```

### **Actualizar Iluminación**
```javascript
earthScene.updateLighting(true);  // día
earthScene.updateLighting(false); // noche
```

### **Enfocar Coordenadas**
```javascript
earthScene.focusOnCoordinates(
  26.5,   // latitud
  -82.5,  // longitud
  2.5     // distancia de cámara
);
```

---

## 🎮 Listeners Disponibles

El servicio usa el patrón Observable. Puedes escuchar cambios:

```javascript
// Escuchar actualizaciones de posición ISS
issTracker.on('iss-position', (position) => {
  console.log('ISS ahora en:', position);
  // { latitude, longitude, timestamp, altitude, velocity }
});

// Escuchar nuevas imágenes EPIC
issTracker.on('epic-images', (images) => {
  console.log('Nuevas imágenes:', images.length);
});

// Escuchar eventos EONET
issTracker.on('eonet-events', (events) => {
  console.log('Eventos activos:', events.length);
});
```

---

## 📝 Ejemplo de Integración Completa

```javascript
// En src/modules/cupola.js (ya integrado)

// 1. Inicializar escena
const earthScene = new EarthScene(container);

// 2. Escuchar eventos del tracker
issTracker.on('iss-position', (pos) => {
  earthScene.updateISSPosition(pos.latitude, pos.longitude);
  updateUI(pos);
});

issTracker.on('eonet-events', (events) => {
  events.forEach(event => {
    const [lng, lat] = event.coordinates;
    earthScene.addPOI(event.title, lat, lng, getColor(event.category));
  });
});

// 3. Proveer tus datos (cuando los tengas)
issTracker.setISSPosition({
  latitude: 45.1234,
  longitude: -122.5678,
  timestamp: Date.now()
});

issTracker.setEONETEvents([
  // ... tus eventos
]);
```

---

## 🗺️ Estructura de Datos en Constants

Ya tenemos definidos en `src/utils/constants.js`:

### **APIs**
```javascript
export const API = {
  ISS_POSITION: 'http://api.open-notify.org/iss-now.json',
  NASA_EPIC: 'https://api.nasa.gov/EPIC/api/natural/images',
  EONET_EVENTS: 'https://eonet.gsfc.nasa.gov/api/v3/events',
  NASA_API_KEY: 'DEMO_KEY'
};
```

### **POIs Estáticos**
```javascript
export const POIS = [
  {
    id: 'aurora',
    name: 'Aurora Borealis',
    lat: 66.5,
    lng: -45.5,
    color: '#10b981',
    type: 'natural-phenomenon'
  },
  // ... más POIs
];
```

### **Parámetros ISS**
```javascript
export const ISS_ORBIT = {
  ALTITUDE: 408000,      // metros
  PERIOD: 5520,          // segundos (92 min)
  INCLINATION: 51.6,     // grados
  VELOCITY: 7660         // m/s
};
```

---

## ✅ Checklist: Todo Listo Para Recibir Datos

- ✅ **Servicio ISS Tracker** creado y listo
- ✅ **Métodos de actualización** en EarthScene
- ✅ **Listeners** configurados en Cupola module
- ✅ **Sistema de POIs dinámicos** implementado
- ✅ **Actualización de UI** automática
- ✅ **Cleanup** al cambiar de ruta

---

## 🚀 Próximos Pasos (Cuando Tengas los Datos)

1. **Descomentar esta línea** en `src/modules/cupola.js`:
   ```javascript
   // issTracker.startTracking(5000); // ← Descomentar
   ```

2. **O proveer datos manualmente:**
   ```javascript
   issTracker.setISSPosition({ lat: X, lng: Y });
   issTracker.setEONETEvents([...]);
   issTracker.setEPICImages([...]);
   ```

3. **Verificar en consola:**
   - `📍 ISS Position updated: ...`
   - `⚠️ EONET Events added: ...`
   - `🌍 EPIC Images received: ...`

---

## 🎯 Formato Esperado de Tus Datos

### **Posición ISS:**
```json
{
  "latitude": 45.1234,
  "longitude": -122.5678,
  "timestamp": 1696512000,
  "altitude": 408,
  "velocity": 27600
}
```

### **Eventos EONET:**
```json
[
  {
    "id": "EONET_6401",
    "title": "Hurricane Ian",
    "category": "Severe Storms",
    "coordinates": [-82.5, 26.5],
    "date": "2023-09-28"
  }
]
```

### **Imágenes EPIC:**
```json
[
  {
    "identifier": "epic_1b_20231005123045",
    "image": "epic_1b_20231005123045.png",
    "date": "2023-10-05 12:30:45"
  }
]
```

---

**¿Tienes los datos listos? Solo necesitas:**

```javascript
import { issTracker } from './services/iss-tracker.js';

// Pegar tus datos aquí
issTracker.setISSPosition({ ... });
issTracker.setEONETEvents([ ... ]);
```

¡Y todo funcionará automáticamente! 🎉
