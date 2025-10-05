#!/usr/bin/env python3
"""
CCSDS OEM to JSON Converter for ISS Data
Convierte archivos OEM (Orbital Ephemeris Message) de NASA a formato JSON para Cupola
Maneja coordenadas cartesianas (X,Y,Z) y las convierte a lat/lon
"""

import xml.etree.ElementTree as ET
import json
import math
from datetime import datetime

# Constantes
EARTH_RADIUS = 6371.0  # km

def cartesian_to_latlon(x, y, z):
    """
    Convierte coordenadas cartesianas (X,Y,Z) en km a latitud/longitud

    Args:
        x, y, z: Coordenadas cartesianas en km (sistema EME2000)

    Returns:
        (latitude, longitude, altitude) en grados y km
    """
    # Calcular distancia desde el centro de la Tierra
    r = math.sqrt(x**2 + y**2 + z**2)

    # Calcular altitud (distancia desde la superficie)
    altitude = r - EARTH_RADIUS

    # Calcular latitud (en radianes primero, luego grados)
    lat_rad = math.asin(z / r)
    latitude = math.degrees(lat_rad)

    # Calcular longitud
    lon_rad = math.atan2(y, x)
    longitude = math.degrees(lon_rad)

    return latitude, longitude, altitude

def calculate_velocity(x_dot, y_dot, z_dot):
    """
    Calcula velocidad escalar desde componentes vectoriales

    Args:
        x_dot, y_dot, z_dot: Componentes de velocidad en km/s

    Returns:
        Velocidad en km/h
    """
    # Magnitud del vector velocidad
    v_km_s = math.sqrt(x_dot**2 + y_dot**2 + z_dot**2)

    # Convertir a km/h
    v_km_h = v_km_s * 3600

    return v_km_h

def parse_oem_xml(xml_file_path, sample_rate=1):
    """
    Parsea archivo OEM XML de NASA a formato JSON

    Args:
        xml_file_path (str): Ruta al archivo XML
        sample_rate (int): Tomar 1 de cada N puntos (para reducir tamaño)

    Returns:
        list: Lista de posiciones ISS
    """
    print(f"📄 Leyendo OEM XML: {xml_file_path}")

    tree = ET.parse(xml_file_path)
    root = tree.getroot()

    positions = []

    # Buscar todos los stateVector elementos
    state_vectors = root.findall('.//{*}stateVector')

    print(f"📊 Encontrados {len(state_vectors)} state vectors")

    for idx, sv in enumerate(state_vectors):
        # Aplicar sample rate (tomar solo cada N puntos)
        if idx % sample_rate != 0:
            continue

        try:
            # Extraer época (timestamp)
            epoch = sv.find('{*}EPOCH')
            if epoch is None:
                continue
            timestamp = epoch.text

            # Extraer posición (X, Y, Z en km)
            x_elem = sv.find('{*}X')
            y_elem = sv.find('{*}Y')
            z_elem = sv.find('{*}Z')

            if None in (x_elem, y_elem, z_elem):
                continue

            x = float(x_elem.text)
            y = float(y_elem.text)
            z = float(z_elem.text)

            # Extraer velocidad (X_DOT, Y_DOT, Z_DOT en km/s)
            x_dot_elem = sv.find('{*}X_DOT')
            y_dot_elem = sv.find('{*}Y_DOT')
            z_dot_elem = sv.find('{*}Z_DOT')

            if None in (x_dot_elem, y_dot_elem, z_dot_elem):
                x_dot = y_dot = z_dot = 0
            else:
                x_dot = float(x_dot_elem.text)
                y_dot = float(y_dot_elem.text)
                z_dot = float(z_dot_elem.text)

            # Convertir a lat/lon
            latitude, longitude, altitude = cartesian_to_latlon(x, y, z)

            # Calcular velocidad
            velocity = calculate_velocity(x_dot, y_dot, z_dot)

            # Agregar posición
            position = {
                'timestamp': timestamp,
                'latitude': round(latitude, 4),
                'longitude': round(longitude, 4),
                'altitude': round(altitude, 2),
                'velocity': round(velocity, 1)
            }

            positions.append(position)

        except Exception as e:
            print(f"⚠️  Error procesando state vector {idx}: {e}")
            continue

    return positions

def convert_oem_to_json(xml_file_path, json_file_path=None, sample_rate=1):
    """
    Convierte OEM XML a JSON y guarda el archivo

    Args:
        xml_file_path (str): Ruta al archivo XML de entrada
        json_file_path (str): Ruta al archivo JSON de salida (opcional)
        sample_rate (int): Tomar 1 de cada N puntos (default: 1 = todos)
                          Ejemplo: 15 = tomar 1 cada 15 (cada ~1 hora en vez de cada 4 min)

    Returns:
        list: Posiciones convertidas
    """
    positions = parse_oem_xml(xml_file_path, sample_rate)

    print(f"✅ {len(positions)} posiciones convertidas")

    if positions:
        print(f"\n📊 Rango de datos:")
        print(f"   Primera posición: {positions[0]['timestamp']}")
        print(f"   Última posición: {positions[-1]['timestamp']}")
        print(f"   Latitud: {min(p['latitude'] for p in positions):.2f}° a {max(p['latitude'] for p in positions):.2f}°")
        print(f"   Longitud: {min(p['longitude'] for p in positions):.2f}° a {max(p['longitude'] for p in positions):.2f}°")
        print(f"   Altitud promedio: {sum(p['altitude'] for p in positions) / len(positions):.1f} km")
        print(f"   Velocidad promedio: {sum(p['velocity'] for p in positions) / len(positions):.0f} km/h")

    # Si no se especifica ruta de salida, usar la misma carpeta
    if json_file_path is None:
        json_file_path = xml_file_path.replace('.xml', '.json')

    # Guardar JSON
    with open(json_file_path, 'w', encoding='utf-8') as f:
        json.dump(positions, f, indent=2, ensure_ascii=False)

    print(f"\n💾 JSON guardado en: {json_file_path}")
    print(f"📏 Tamaño del archivo: {len(json.dumps(positions)) / 1024:.1f} KB")

    return positions

if __name__ == '__main__':
    import sys

    if len(sys.argv) < 2:
        print("=" * 70)
        print("🛰️  NASA CCSDS OEM to JSON Converter for ISS Data")
        print("=" * 70)
        print("\nUso:")
        print(f"  python {sys.argv[0]} <archivo.xml> [salida.json] [sample_rate]")
        print("\nEjemplos:")
        print(f"  python {sys.argv[0]} ISS.OEM_J2K_EPH.xml")
        print(f"  python {sys.argv[0]} ISS.OEM_J2K_EPH.xml iss-2021.json")
        print(f"  python {sys.argv[0]} ISS.OEM_J2K_EPH.xml iss-2021.json 15")
        print("\nSample rate:")
        print("  1  = Todos los puntos (~12,000 para 15 días)")
        print("  5  = 1 cada 5 puntos (~2,400 puntos, cada 20 min)")
        print("  15 = 1 cada 15 puntos (~800 puntos, cada 1 hora)")
        print("  30 = 1 cada 30 puntos (~400 puntos, cada 2 horas)")
        print("\n" + "=" * 70)
        sys.exit(1)

    xml_path = sys.argv[1]
    json_path = sys.argv[2] if len(sys.argv) > 2 else None
    sample_rate = int(sys.argv[3]) if len(sys.argv) > 3 else 1

    try:
        positions = convert_oem_to_json(xml_path, json_path, sample_rate)

        print("\n" + "=" * 70)
        print("✅ Conversión completada!")
        print("=" * 70)
        print("\n📋 Próximos pasos:")
        print(f"   1. Copia el archivo JSON a tu proyecto:")
        print(f"      cp {json_path or xml_path.replace('.xml', '.json')} \\")
        print(f"         /Users/alanz/Dev/hackaton/iss-portal/public/data/iss-coordinates.json")
        print(f"\n   2. Recarga Cupola en el navegador")
        print(f"\n   3. Verás en consola: 'Loaded {len(positions)} historical ISS positions'")
        print("\n" + "=" * 70)

    except FileNotFoundError:
        print(f"❌ Error: No se encontró el archivo {xml_path}")
        sys.exit(1)
    except ET.ParseError as e:
        print(f"❌ Error parseando XML: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
