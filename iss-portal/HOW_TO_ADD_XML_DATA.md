# 📡 Cómo agregar datos XML de ISS a Cupola

## Método 1: Script Python (Recomendado - Más rápido)

### Pasos:

1. **Guarda tu archivo XML** en algún lugar (por ejemplo, en `/Downloads/`)

2. **Ejecuta el script de conversión**:
   ```bash
   cd /Users/alanz/Dev/hackaton/iss-portal
   python3 scripts/convert-xml-to-json.py /path/to/tu-archivo.xml
   ```

3. **El script creará un JSON** en la misma carpeta que el XML

4. **Copia el JSON generado** a la carpeta correcta:
   ```bash
   cp /path/to/tu-archivo.json public/data/iss-coordinates.json
   ```

5. **Recarga la página** - Cupola cargará los datos automáticamente

---

## Método 2: Conversión en el navegador

### Pasos:

1. **Abre tu XML** y copia todo el contenido

2. **Ve a http://localhost:5173/#/cupola**

3. **Abre la consola del navegador** (F12 o Cmd+Option+I)

4. **Copia y pega** el contenido de `/src/utils/xml-to-json-converter.js` en la consola

5. **Ejecuta**:
   ```javascript
   const xmlString = `PEGA_TU_XML_AQUÍ`;
   const data = convertAndPrint(xmlString);
   ```

6. **Copia el JSON** que aparece en la consola

7. **Crea el archivo** `/public/data/iss-coordinates.json` y pega el JSON

8. **Recarga la página**

---

## Método 3: Manual (si el XML es pequeño)

Si tienes pocos registros, puedes convertirlos manualmente:

### Formato del XML esperado:
```xml
<?xml version="1.0"?>
<dataset>
  <row>
    <time>2021-01-01T00:00:00Z</time>
    <latitude>25.4</latitude>
    <longitude>-85.2</longitude>
    <altitude>408.5</altitude>
    <velocity>27600</velocity>
  </row>
  <row>
    <!-- más datos... -->
  </row>
</dataset>
```

### Convertir a JSON:
```json
[
  {
    "timestamp": "2021-01-01T00:00:00Z",
    "latitude": 25.4,
    "longitude": -85.2,
    "altitude": 408.5,
    "velocity": 27600
  }
]
```

---

## ¿Qué campos necesita el JSON?

### Obligatorios:
- `latitude` (número entre -90 y 90)
- `longitude` (número entre -180 y 180)

### Opcionales:
- `timestamp` (ISO 8601 string, ejemplo: "2021-01-01T12:00:00Z")
- `altitude` (en km, default: 408)
- `velocity` (en km/h, default: 27600)

---

## Ejemplo completo:

### Tu XML (2021 data):
```xml
<?xml version="1.0"?>
<dataset>
  <row>
    <DATE>2021-03-15T10:30:00Z</DATE>
    <LATITUDE>-23.5</LATITUDE>
    <LONGITUDE>145.8</LONGITUDE>
    <ALTITUDE>407.9</ALTITUDE>
  </row>
</dataset>
```

### Comando:
```bash
python3 scripts/convert-xml-to-json.py ~/Downloads/iss-2021.xml
cp ~/Downloads/iss-2021.json public/data/iss-coordinates.json
```

### Resultado en Cupola:
- ✅ Cupola cargará los datos históricos
- ✅ Mostrará "Loaded X historical ISS positions" en consola
- ✅ Si API falla, usará tus datos como fallback
- ✅ Puedes dibujar trayectoria histórica (próxima feature)

---

## ⚠️ Nota importante:

Los datos de 2021 son **históricos**, no se actualizarán en tiempo real.

**Cupola ya está conectado a API en tiempo real** (wheretheiss.at):
- ✅ Actualiza cada 5 segundos
- ✅ Sin API key necesaria
- ✅ Datos de 2024 en vivo

**Tus datos XML de 2021 sirven para**:
- 📊 Visualizar trayectorias históricas
- 🔄 Fallback si la API falla
- 📈 Comparar órbitas de diferentes años
- 🎓 Propósitos educativos

---

## 🆘 Si tienes problemas:

1. **Pega las primeras 20 líneas de tu XML aquí** y te ayudo a adaptarlo
2. **Revisa la consola** del navegador para ver errores
3. **Verifica el formato** del JSON generado

---

## 🚀 Después de agregar los datos:

Abre la consola en Cupola y ejecuta:
```javascript
// Ver datos cargados
issTracker.getHistoricalData()

// Cambiar a datos históricos
issTracker.toggleDataSource(false)

// Volver a tiempo real
issTracker.toggleDataSource(true)
```
