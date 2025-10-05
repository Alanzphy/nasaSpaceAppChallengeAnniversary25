# ✅ Datos XML de NASA Integrados en Cupola

## 🎯 Lo que se hizo

### 1. **Conversión de OEM XML a JSON**

Tu archivo `ISS.OEM_J2K_EPH.xml` contenía:
- **Formato**: CCSDS OEM (Orbital Ephemeris Message) - estándar de la industria espacial
- **Coordenadas**: Cartesianas (X, Y, Z) en sistema EME2000
- **Período**: 15 días (2021-074 a 2021-089)
- **Puntos originales**: 5,404 state vectors (cada 4 minutos)

### 2. **Procesamiento realizado**

✅ **Script Python creado**: `/scripts/convert-oem-to-json.py`
- Parsea formato OEM XML de NASA
- Convierte coordenadas cartesianas (X,Y,Z) → lat/lon
- Calcula velocidad desde vectores (X_DOT, Y_DOT, Z_DOT)
- Sample rate de 15 aplicado (1 punto cada hora)

✅ **Resultado**:
```
📊 361 posiciones convertidas
📏 Tamaño: 55 KB
📅 Rango: 15 días de datos (Mar 15-30, 2021)
🌍 Cobertura: -51.74° a +51.73° latitud (inclinación 51.6°)
🚀 Velocidad promedio: 27,568 km/h
🛰️ Altitud promedio: 426.8 km
```

### 3. **Archivo generado**

**Ubicación**: `/public/data/iss-coordinates.json`

**Formato**:
```json
[
  {
    "timestamp": "2021-074T12:00:00.000Z",
    "latitude": 11.7165,
    "longitude": -103.5701,
    "altitude": 424.82,
    "velocity": 27586.9
  },
  ...
]
```

---

## 🚀 Cómo funciona ahora en Cupola

### Al cargar el módulo Cupola:

1. **Carga datos históricos**:
   ```
   📊 Loaded 361 historical ISS positions
   ```

2. **Conecta API en tiempo real**:
   ```
   🛰️ ISS Tracker started
   📍 ISS Position updated (current 2024 data)
   ```

3. **Sistema híbrido activo**:
   - **Por defecto**: Usa API en tiempo real (wheretheiss.at)
   - **Fallback**: Si API falla, usa tus datos de 2021
   - **Toggle manual**: Puedes alternar entre ambas fuentes

---

## 🎮 Cómo usar los datos

### En la consola del navegador (F12):

```javascript
// Ver datos históricos cargados
issTracker.getHistoricalData()
// → Array con 361 posiciones de 2021

// Cambiar a datos históricos
issTracker.toggleDataSource(false)
// → Cupola mostrará datos de 2021

// Volver a datos en tiempo real
issTracker.toggleDataSource(true)
// → Cupola vuelve a API actual

// Ver posición actual
issTracker.getCurrentData()
```

---

## 📊 Comparación de datos

### Datos actuales (API en tiempo real 2024):
- ✅ Actualización cada 5 segundos
- ✅ Posición actual del ISS
- ✅ Altitud: ~408 km
- ✅ Velocidad: ~27,600 km/h

### Tus datos históricos (2021):
- 📅 15 días de trayectoria (Mar 2021)
- 📊 361 puntos (1 por hora)
- 🛰️ Altitud: ~426 km (era más alta en 2021)
- 🚀 Velocidad: ~27,568 km/h
- 🌍 Inclinación: 51.6° (típica del ISS)

---

## 🎨 Próximos pasos sugeridos

### 1. **Visualizar trayectoria histórica** (opcional)

Podrías agregar una línea 3D en el globo mostrando la trayectoria completa de los 15 días:

```javascript
// En cupola.js
const historicalData = issTracker.getHistoricalData();
earthScene.drawTrajectory(historicalData);
```

### 2. **Comparar órbitas** (para educación)

Mostrar diferencias entre:
- Órbita de 2021 (altitud más alta)
- Órbita actual (altitud más baja)
- Explicar por qué cambia (boosting periódico)

### 3. **Animación temporal** (impresionante para el hackathon)

Botón "Play History" que anime los 15 días de datos:
- Muestra ISS moviéndose sobre la Tierra
- Velocidad: 1 segundo = 1 hora real
- Total: 15 días en ~6 minutos

---

## 🔧 Si quieres más datos

### Obtener más archivos OEM de NASA:

1. Ve a https://data.nasa.gov
2. Busca "ISS ephemeris OEM"
3. Descarga archivos de diferentes períodos
4. Ejecuta:
   ```bash
   python3 scripts/convert-oem-to-json.py nuevo-archivo.xml
   ```

### Ajustar resolución temporal:

```bash
# Todos los puntos (cada 4 min) = ~5,400 puntos
python3 scripts/convert-oem-to-json.py ISS.OEM_J2K_EPH.xml data.json 1

# Cada hora (~360 puntos) - ACTUAL
python3 scripts/convert-oem-to-json.py ISS.OEM_J2K_EPH.xml data.json 15

# Cada 2 horas (~180 puntos)
python3 scripts/convert-oem-to-json.py ISS.OEM_J2K_EPH.xml data.json 30
```

---

## ✅ Estado actual

- ✅ Datos XML de 2021 convertidos exitosamente
- ✅ 361 posiciones históricas cargadas en Cupola
- ✅ API en tiempo real funcionando (datos 2024)
- ✅ Sistema híbrido operativo (real-time + historical)
- ✅ Indicador "Updated X seconds ago" funcionando
- ✅ Stats en vivo (altitude, speed, location)

---

## 🎉 Listo para el hackathon!

Ahora tienes:
1. **Datos reales de NASA** de 2021 (361 puntos)
2. **Posición ISS en tiempo real** (actualiza cada 5s)
3. **8 POIs con imágenes de NASA** (cupola, auroras, etc.)
4. **Sistema educativo completo** para estudiantes

**Ve a Cupola y abre la consola para ver los datos cargándose! 🛰️✨**
