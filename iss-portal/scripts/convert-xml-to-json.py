#!/usr/bin/env python3
"""
XML to JSON Converter for ISS Data
Convierte datos XML de NASA a formato JSON para Cupola
"""

import xml.etree.ElementTree as ET
import json
from datetime import datetime

def parse_iss_xml(xml_file_path):
    """
    Parsea archivo XML de coordenadas ISS a formato JSON

    Args:
        xml_file_path (str): Ruta al archivo XML

    Returns:
        list: Lista de posiciones ISS
    """
    tree = ET.parse(xml_file_path)
    root = tree.getroot()

    positions = []

    # Buscar elementos de datos (ajusta según tu XML)
    # Intenta diferentes nombres de elementos comunes
    for record in root.findall('.//row') or root.findall('.//position') or root.findall('.//record'):
        try:
            # Extraer datos (ajusta los nombres según tu XML)
            timestamp = None
            latitude = None
            longitude = None
            altitude = 408.0  # Default
            velocity = 27600  # Default

            # Buscar timestamp
            for time_field in ['time', 'timestamp', 'date', 'DATE']:
                elem = record.find(time_field) or record.find(time_field.upper())
                if elem is not None and elem.text:
                    timestamp = elem.text
                    break

            # Buscar latitude
            for lat_field in ['latitude', 'lat', 'LATITUDE']:
                elem = record.find(lat_field) or record.find(lat_field.upper())
                if elem is not None and elem.text:
                    latitude = float(elem.text)
                    break

            # Buscar longitude
            for lon_field in ['longitude', 'lon', 'lng', 'LONGITUDE']:
                elem = record.find(lon_field) or record.find(lon_field.upper())
                if elem is not None and elem.text:
                    longitude = float(elem.text)
                    break

            # Buscar altitude (opcional)
            for alt_field in ['altitude', 'alt', 'ALTITUDE']:
                elem = record.find(alt_field) or record.find(alt_field.upper())
                if elem is not None and elem.text:
                    altitude = float(elem.text)
                    break

            # Buscar velocity (opcional)
            for vel_field in ['velocity', 'speed', 'VELOCITY']:
                elem = record.find(vel_field) or record.find(vel_field.upper())
                if elem is not None and elem.text:
                    velocity = float(elem.text)
                    break

            # Si tenemos al menos lat/lon, agregar posición
            if latitude is not None and longitude is not None:
                position = {
                    'timestamp': timestamp or datetime.now().isoformat() + 'Z',
                    'latitude': latitude,
                    'longitude': longitude,
                    'altitude': altitude,
                    'velocity': velocity
                }
                positions.append(position)

        except Exception as e:
            print(f"⚠️  Error procesando registro: {e}")
            continue

    return positions

def convert_xml_to_json(xml_file_path, json_file_path=None):
    """
    Convierte XML a JSON y guarda el archivo

    Args:
        xml_file_path (str): Ruta al archivo XML de entrada
        json_file_path (str): Ruta al archivo JSON de salida (opcional)

    Returns:
        list: Posiciones convertidas
    """
    print(f"📄 Leyendo XML: {xml_file_path}")

    positions = parse_iss_xml(xml_file_path)

    print(f"✅ {len(positions)} posiciones convertidas")

    if positions:
        print(f"\n📊 Rango de datos:")
        print(f"   Primera posición: {positions[0]['timestamp']}")
        print(f"   Última posición: {positions[-1]['timestamp']}")
        print(f"   Lat range: {min(p['latitude'] for p in positions):.2f} to {max(p['latitude'] for p in positions):.2f}")
        print(f"   Lon range: {min(p['longitude'] for p in positions):.2f} to {max(p['longitude'] for p in positions):.2f}")

    # Si no se especifica ruta de salida, usar la misma carpeta
    if json_file_path is None:
        json_file_path = xml_file_path.replace('.xml', '.json')

    # Guardar JSON
    with open(json_file_path, 'w', encoding='utf-8') as f:
        json.dump(positions, f, indent=2, ensure_ascii=False)

    print(f"\n💾 JSON guardado en: {json_file_path}")
    print(f"\n📋 Ahora copia {json_file_path} a:")
    print(f"   /Users/alanz/Dev/hackaton/iss-portal/public/data/iss-coordinates.json")

    return positions

if __name__ == '__main__':
    import sys

    if len(sys.argv) < 2:
        print("=" * 60)
        print("🛰️  ISS XML to JSON Converter")
        print("=" * 60)
        print("\nUso:")
        print(f"  python {sys.argv[0]} <archivo.xml> [salida.json]")
        print("\nEjemplo:")
        print(f"  python {sys.argv[0]} iss-2021-data.xml")
        print(f"  python {sys.argv[0]} datos.xml iss-coordinates.json")
        print("\n" + "=" * 60)
        sys.exit(1)

    xml_path = sys.argv[1]
    json_path = sys.argv[2] if len(sys.argv) > 2 else None

    try:
        convert_xml_to_json(xml_path, json_path)
        print("\n✅ Conversión completada!")
    except FileNotFoundError:
        print(f"❌ Error: No se encontró el archivo {xml_path}")
        sys.exit(1)
    except ET.ParseError as e:
        print(f"❌ Error parseando XML: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Error: {e}")
        sys.exit(1)
