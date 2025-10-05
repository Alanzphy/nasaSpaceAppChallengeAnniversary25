# ISS Data Directory

## 📊 Cómo agregar tus datos de NASA

### 1. Datos de ISS Position (data.nasa.gov)

Si descargaste un CSV o JSON de https://data.nasa.gov/dataset/?q=ISS+Coords:

**Opción A: Archivo CSV**
- Guarda el archivo como `iss-coordinates.csv`
- Debe tener columnas: `timestamp`, `latitude`, `longitude`, `altitude`

**Opción B: Archivo JSON**
- Guarda el archivo como `iss-coordinates.json`
- Formato esperado:
```json
[
  {
    "timestamp": "2024-10-04T12:00:00Z",
    "latitude": 25.4,
    "longitude": -85.2,
    "altitude": 408
  }
]
```

### 2. Imágenes de Cupola (images.nasa.gov)

Puedes agregar imágenes descargadas de https://images.nasa.gov/ aquí:
- `/public/data/images/aurora.jpg`
- `/public/data/images/sahara.jpg`
- etc.

O simplemente usa las URLs directas en el código.

## 🔄 Actualización en tiempo real

El sistema priorizará:
1. ✅ **API en tiempo real** (wheretheiss.at) - se actualiza cada 5 segundos
2. 🔄 **Fallback a datos locales** - si la API falla
3. 📊 **Datos históricos** - para mostrar trayectoria pasada

## 📁 Archivos soportados

- `iss-coordinates.json` - Coordenadas ISS
- `iss-coordinates.csv` - Coordenadas ISS (CSV)
- `pois-data.json` - Puntos de interés con URLs de imágenes NASA
- `images/` - Directorio para imágenes descargadas
