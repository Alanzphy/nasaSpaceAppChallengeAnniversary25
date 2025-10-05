/**
 * XML to JSON Converter for ISS Data
 * Convierte datos XML de NASA a formato JSON para Cupola
 */

/**
 * Parsea XML de coordenadas ISS a JSON
 * @param {string} xmlString - String XML completo
 * @returns {Array} - Array de posiciones ISS
 */
function parseISSXML(xmlString) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml");

  // Buscar elementos de posición (ajusta según tu XML)
  const positions = [];

  // Opción 1: Si el XML tiene elementos <position> o <record>
  const records = xmlDoc.querySelectorAll('row, position, record, entry');

  records.forEach(record => {
    try {
      // Extraer datos (ajusta los nombres de campos según tu XML)
      const timestamp = record.querySelector('time, timestamp, date')?.textContent;
      const latitude = record.querySelector('latitude, lat')?.textContent;
      const longitude = record.querySelector('longitude, lon, lng')?.textContent;
      const altitude = record.querySelector('altitude, alt')?.textContent;
      const velocity = record.querySelector('velocity, speed')?.textContent;

      if (latitude && longitude) {
        positions.push({
          timestamp: timestamp || new Date().toISOString(),
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude),
          altitude: altitude ? parseFloat(altitude) : 408,
          velocity: velocity ? parseFloat(velocity) : 27600
        });
      }
    } catch (error) {
      console.warn('Error parsing record:', error);
    }
  });

  return positions;
}

/**
 * Guardar como JSON (copia el resultado y pégalo en /public/data/iss-coordinates.json)
 */
function convertAndPrint(xmlString) {
  const positions = parseISSXML(xmlString);

  console.log('=== RESULTADO ===');
  console.log(`✅ ${positions.length} posiciones convertidas`);
  console.log('\n=== COPIA ESTE JSON ===\n');
  console.log(JSON.stringify(positions, null, 2));
  console.log('\n=== FIN ===');

  return positions;
}

// ============================================
// USO:
// ============================================

// 1. Abre la consola del navegador
// 2. Copia este archivo completo y pégalo
// 3. Luego ejecuta:
//
//    const xmlString = `TU_XML_AQUÍ`;
//    const data = convertAndPrint(xmlString);
//
// 4. Copia el JSON resultante
// 5. Pégalo en /public/data/iss-coordinates.json

// ============================================
// EJEMPLO con XML común de NASA:
// ============================================

const ejemploXML = `<?xml version="1.0"?>
<dataset>
  <row>
    <time>2021-01-01T00:00:00Z</time>
    <latitude>25.4</latitude>
    <longitude>-85.2</longitude>
    <altitude>408.5</altitude>
  </row>
  <row>
    <time>2021-01-01T01:32:00Z</time>
    <latitude>-15.2</latitude>
    <longitude>45.8</longitude>
    <altitude>407.9</altitude>
  </row>
</dataset>`;

// Descomenta para probar con el ejemplo:
// convertAndPrint(ejemploXML);

export { convertAndPrint, parseISSXML };
