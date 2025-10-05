/**
 * Earth Scene - Three.js 3D Earth visualization
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class EarthScene {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.earth = null;
    this.clouds = null;
    this.stars = null;
    this.issOrbit = null;
    this.issModel = null;
    this.poiMarkers = [];
    this.animationId = null;
    this.clock = new THREE.Clock();

    this.init();
  }

  init() {
    this.createScene();
    this.createCamera();
    this.createRenderer();
    this.createLights();
    this.createStars();
    this.createEarth();
    this.createControls();
    this.animate();

    // Handle window resize
    window.addEventListener('resize', () => this.onResize());
  }

  createScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
  }

  createCamera() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera = new THREE.PerspectiveCamera(
      45, // FOV
      width / height, // Aspect ratio
      0.1, // Near plane
      1000 // Far plane
    );

    this.camera.position.set(0, 0, 3);
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });

    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.container.appendChild(this.renderer.domElement);
  }

  createLights() {
    // Ambient light (simulates scattered sunlight)
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    this.scene.add(ambientLight);

    // Directional light (sun)
    const sunLight = new THREE.DirectionalLight(0xffffff, 2);
    sunLight.position.set(5, 3, 5);
    this.scene.add(sunLight);

    // Hemisphere light (subtle atmosphere)
    const hemiLight = new THREE.HemisphereLight(0x4A90E2, 0x080820, 0.3);
    this.scene.add(hemiLight);
  }

  createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.8
    });

    const starsVertices = [];
    for (let i = 0; i < 5000; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(starsVertices, 3)
    );

    this.stars = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.add(this.stars);
  }

  createEarth() {
    // Earth sphere
    const earthGeometry = new THREE.SphereGeometry(1, 64, 64);

    // Create Earth texture using TextureLoader
    // Using a NASA Blue Marble texture from a CDN
    const textureLoader = new THREE.TextureLoader();

    // Try to load Earth texture, fallback to basic material if fails
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff, // White base to show texture colors
      emissive: 0x000000,
      specular: 0x333333,
      shininess: 5
    });

    // Load Earth day texture (NASA Blue Marble)
    textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
      (texture) => {
        earthMaterial.map = texture;
        earthMaterial.needsUpdate = true;
        console.log('✅ Earth texture loaded successfully');
      },
      undefined,
      (error) => {
        console.warn('⚠️ Could not load Earth texture, using fallback color');
        earthMaterial.color.setHex(0x2233ff);
        earthMaterial.emissive.setHex(0x112244);
      }
    );

    // Optional: Add bump map for terrain relief
    textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
      (texture) => {
        earthMaterial.bumpMap = texture;
        earthMaterial.bumpScale = 0.05;
        earthMaterial.needsUpdate = true;
        console.log('✅ Earth bump map loaded successfully');
      },
      undefined,
      (error) => {
        console.warn('⚠️ Could not load Earth bump map');
      }
    );

    // Optional: Add specular map for ocean shininess
    textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
      (texture) => {
        earthMaterial.specularMap = texture;
        earthMaterial.needsUpdate = true;
        console.log('✅ Earth specular map loaded successfully');
      },
      undefined,
      (error) => {
        console.warn('⚠️ Could not load Earth specular map');
      }
    );

    this.earth = new THREE.Mesh(earthGeometry, earthMaterial);

    // Adjust initial rotation so Prime Meridian (0° longitude) aligns correctly
    // Three.js Earth textures typically need a π/2 rotation to align with standard coordinates
    this.earth.rotation.y = Math.PI; // 180° rotation to align texture with coordinates

    this.scene.add(this.earth);

    // Add clouds layer
    this.createClouds();

    // Add atmosphere glow
    this.createAtmosphere();
  }

  createClouds() {
    const cloudsGeometry = new THREE.SphereGeometry(1.01, 64, 64);

    // Load cloud texture
    const textureLoader = new THREE.TextureLoader();
    const cloudsMaterial = new THREE.MeshPhongMaterial({
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    // Load clouds texture
    textureLoader.load(
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
      (texture) => {
        cloudsMaterial.map = texture;
        cloudsMaterial.opacity = 0.3;
        cloudsMaterial.needsUpdate = true;
        console.log('✅ Earth clouds texture loaded successfully');
      },
      undefined,
      (error) => {
        console.warn('⚠️ Could not load clouds texture, using transparent white');
        cloudsMaterial.color.setHex(0xffffff);
        cloudsMaterial.opacity = 0.15;
      }
    );

    this.clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);

    // Match initial rotation with Earth
    this.clouds.rotation.y = Math.PI;

    this.scene.add(this.clouds);
  }

  createAtmosphere() {
    const atmosphereGeometry = new THREE.SphereGeometry(1.15, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
          gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });

    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    this.scene.add(atmosphere);
  }

  createControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);

    // Configure controls
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enableZoom = true;
    this.controls.minDistance = 1.5;
    this.controls.maxDistance = 10;
    this.controls.enablePan = false;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.5;
  }

  createISSOrbit(altitude = 408) {
    // ISS orbital parameters (altitude ~408km, radius of Earth + altitude in scene units)
    const earthRadius = 1;
    const issAltitude = altitude / 6371; // Convert km to scene units (Earth radius = 6371km)
    const orbitRadius = earthRadius + issAltitude;

    // ISS orbital inclination: 51.6 degrees
    const inclination = 51.6 * (Math.PI / 180);

    // Create orbit line
    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPoints = [];
    const segments = 128;

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;

      // Position on equatorial plane
      const x = Math.cos(angle) * orbitRadius;
      const z = Math.sin(angle) * orbitRadius;

      // Apply orbital inclination
      const y = z * Math.sin(inclination);
      const zInclined = z * Math.cos(inclination);

      orbitPoints.push(x, y, zInclined);
    }

    orbitGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(orbitPoints, 3)
    );

    const orbitMaterial = new THREE.LineBasicMaterial({
      color: 0x4A90E2,
      transparent: true,
      opacity: 0.6
    });

    this.issOrbit = new THREE.Line(orbitGeometry, orbitMaterial);
    this.scene.add(this.issOrbit);

    // Create ISS marker (simple cube for now)
    this.createISSMarker(orbitRadius);
  }

  createISSMarker(orbitRadius) {
    // Create a detailed ISS model with main body and solar panels
    const issGroup = new THREE.Group();

    // Main body (central module) - metallic silver
    const bodyGeometry = new THREE.BoxGeometry(0.04, 0.02, 0.06);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xe0e0e0,
      metalness: 0.8,
      roughness: 0.3,
      emissive: 0x404040,
      emissiveIntensity: 0.2
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    issGroup.add(body);

    // Connecting truss (backbone)
    const trussGeometry = new THREE.BoxGeometry(0.01, 0.01, 0.08);
    const trussMaterial = new THREE.MeshStandardMaterial({
      color: 0x909090,
      metalness: 0.9,
      roughness: 0.4
    });
    const truss = new THREE.Mesh(trussGeometry, trussMaterial);
    issGroup.add(truss);

    // Solar panels - left side (blue tint for photovoltaic cells)
    const panelGeometry = new THREE.BoxGeometry(0.08, 0.001, 0.04);
    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a3a6b,
      metalness: 0.6,
      roughness: 0.2,
      emissive: 0x0a1a3a,
      emissiveIntensity: 0.3,
      side: THREE.DoubleSide
    });

    const leftPanel1 = new THREE.Mesh(panelGeometry, panelMaterial);
    leftPanel1.position.set(-0.06, 0, 0.02);
    issGroup.add(leftPanel1);

    const leftPanel2 = new THREE.Mesh(panelGeometry, panelMaterial);
    leftPanel2.position.set(-0.06, 0, -0.02);
    issGroup.add(leftPanel2);

    // Solar panels - right side
    const rightPanel1 = new THREE.Mesh(panelGeometry, panelMaterial);
    rightPanel1.position.set(0.06, 0, 0.02);
    issGroup.add(rightPanel1);

    const rightPanel2 = new THREE.Mesh(panelGeometry, panelMaterial);
    rightPanel2.position.set(0.06, 0, -0.02);
    issGroup.add(rightPanel2);

    // Communication antenna
    const antennaGeometry = new THREE.CylinderGeometry(0.001, 0.001, 0.03, 8);
    const antennaMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.9
    });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.set(0, 0.025, 0);
    issGroup.add(antenna);

    // Add a subtle glow around the ISS
    const glowGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    issGroup.add(glow);

    // Store the group as issModel
    this.issModel = issGroup;
    this.issModel.userData.orbitRadius = orbitRadius;
    this.issModel.userData.angle = 0;
    this.scene.add(this.issModel);
  }

  addPOI(name, lat, lng, color = 0x10B981) {
    // Convert lat/lng to 3D position on sphere
    // Standard spherical to Cartesian coordinate conversion
    // phi (latitude): 0° at North Pole, 90° at Equator, 180° at South Pole
    // theta (longitude): 0° at Prime Meridian, increases eastward

    const phi = (90 - lat) * (Math.PI / 180); // Polar angle from North Pole
    const theta = (lng + 180) * (Math.PI / 180); // Azimuthal angle from -180°
    const radius = 1.02; // Slightly above Earth surface to prevent z-fighting

    // Standard spherical to Cartesian conversion
    // X: East-West (positive = East)
    // Y: Up-Down (positive = North)
    // Z: North-South in viewing plane
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    // Create marker
    const markerGeometry = new THREE.SphereGeometry(0.02, 16, 16);
    const markerMaterial = new THREE.MeshBasicMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.5
    });

    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.position.set(x, y, z);
    marker.userData = { name, lat, lng };

    // Add pulsing animation
    marker.userData.pulsePhase = Math.random() * Math.PI * 2;

    this.poiMarkers.push(marker);

    // IMPORTANT: Add marker as child of Earth so it rotates with the planet
    if (this.earth) {
      this.earth.add(marker);
    } else {
      this.scene.add(marker); // Fallback if Earth not created yet
    }

    // Add label (line pointing up from marker)
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.15, 0)
    ]);
    const lineMaterial = new THREE.LineBasicMaterial({ color: color });
    const line = new THREE.Line(lineGeometry, lineMaterial);
    marker.add(line);

    return marker;
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const elapsed = this.clock.getElapsedTime();

    // Rotate Earth
    if (this.earth) {
      // Earth rotation: 24 hours (86400 seconds) for full rotation (2π radians)
      // Real speed: 2π / 86400 ≈ 0.0000727 rad/s
      // Speed up 60x for demo purposes (completes rotation in 24 minutes)
      const realEarthRotation = (Math.PI * 2) / 86400;
      const earthSpeedMultiplier = 60;
      this.earth.rotation.y += delta * realEarthRotation * earthSpeedMultiplier;
    }

    // Rotate clouds slightly faster (wind effect)
    if (this.clouds) {
      const realEarthRotation = (Math.PI * 2) / 86400;
      const cloudSpeedMultiplier = 72; // 20% faster than Earth
      this.clouds.rotation.y += delta * realEarthRotation * cloudSpeedMultiplier;
    }

    // Animate ISS along orbit
    if (this.issModel && this.issModel.userData.orbitRadius) {
      // ISS orbital period: ~90 minutes (5400 seconds)
      // To complete one orbit (2π radians) in 90 minutes:
      // Speed = 2π / 5400 ≈ 0.001164 rad/s
      // For demo purposes, we can speed it up 10x-60x to make it visible
      const realOrbitSpeed = (Math.PI * 2) / 5400; // Real ISS speed
      const speedMultiplier = 30; // 30x faster for demo (completes orbit in 3 minutes)
      const orbitSpeed = realOrbitSpeed * speedMultiplier;

      this.issModel.userData.angle += delta * orbitSpeed;
      const angle = this.issModel.userData.angle;
      const radius = this.issModel.userData.orbitRadius;

      // ISS orbital inclination: 51.6 degrees
      const inclination = 51.6 * (Math.PI / 180);

      // Calculate position on inclined orbit
      // First calculate position on equatorial plane
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      // Then apply orbital inclination (rotate around X axis)
      const y = z * Math.sin(inclination);
      const zInclined = z * Math.cos(inclination);

      this.issModel.position.set(x, y, zInclined);

      // Rotate ISS to face along its orbital path (velocity direction)
      // The ISS moves counter-clockwise when viewed from above the North Pole
      this.issModel.rotation.y = angle + Math.PI / 2; // +90° to align with velocity

      // Add subtle rotation around its own axis for realism
      this.issModel.rotation.z = elapsed * 0.1; // Slow rotation

      // Calculate current geographic coordinates from 3D position
      const currentCoords = this.getISSGeographicCoordinates();
      if (currentCoords && this.onISSPositionUpdate) {
        // Callback to update UI with current position
        this.onISSPositionUpdate(currentCoords.lat, currentCoords.lng);
      }
    }

    // Pulse POI markers
    this.poiMarkers.forEach(marker => {
      const phase = marker.userData.pulsePhase + elapsed * 2;
      const scale = 1 + Math.sin(phase) * 0.3;
      marker.scale.set(scale, scale, scale);
    });

    // Update controls
    if (this.controls) {
      this.controls.update();
    }

    // Render
    this.renderer.render(this.scene, this.camera);
  }

  onResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  /**
   * Update ISS position from real-time data
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   */
  updateISSPosition(lat, lng) {
    if (!this.issModel) return;

    // Convert lat/lng to 3D position
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const radius = this.issModel.userData.orbitRadius || 1.064; // Earth radius + 408km altitude

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    this.issModel.position.set(x, y, z);

    // Update orbit angle for smooth animation continuation
    this.issModel.userData.angle = Math.atan2(z, x);
  }

  /**
   * Get current ISS geographic coordinates from its 3D position
   * Converts Cartesian coordinates back to latitude/longitude
   * @returns {Object} { lat, lng } or null if ISS not available
   */
  getISSGeographicCoordinates() {
    if (!this.issModel) return null;

    const x = this.issModel.position.x;
    const y = this.issModel.position.y;
    const z = this.issModel.position.z;

    // Convert Cartesian to Spherical coordinates
    // Account for Earth's rotation offset
    const earthRotation = this.earth ? this.earth.rotation.y : 0;

    // Calculate latitude from Y component
    const radius = Math.sqrt(x * x + y * y + z * z);
    const lat = 90 - (Math.acos(y / radius) * 180 / Math.PI);

    // Calculate longitude from X and Z components
    // Adjust for Earth's rotation to get actual geographic longitude
    let lng = Math.atan2(z, -x) * 180 / Math.PI - 180;

    // Compensate for Earth's rotation
    lng -= (earthRotation * 180 / Math.PI);

    // Normalize longitude to -180 to 180 range
    while (lng > 180) lng -= 360;
    while (lng < -180) lng += 360;

    return { lat, lng };
  }

  /**
   * Load Earth texture from URL
   * @param {string} textureUrl - URL of the texture image
   */
  loadEarthTexture(textureUrl) {
    if (!this.earth) return;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      textureUrl,
      (texture) => {
        this.earth.material.map = texture;
        this.earth.material.needsUpdate = true;
        console.log('✅ Earth texture loaded:', textureUrl);
      },
      undefined,
      (error) => {
        console.error('❌ Error loading Earth texture:', error);
      }
    );
  }

  /**
   * Remove a POI marker by name
   * @param {string} name - Name of the POI to remove
   */
  removePOI(name) {
    const index = this.poiMarkers.findIndex(marker => marker.userData.name === name);
    if (index !== -1) {
      const marker = this.poiMarkers[index];
      this.scene.remove(marker);
      this.poiMarkers.splice(index, 1);
      console.log('Removed POI:', name);
    }
  }

  /**
   * Clear all dynamic POI markers (keep static ones)
   * @param {Array} keepIds - Array of POI IDs to keep
   */
  clearDynamicPOIs(keepIds = []) {
    this.poiMarkers = this.poiMarkers.filter(marker => {
      if (!keepIds.includes(marker.userData.name)) {
        this.scene.remove(marker);
        return false;
      }
      return true;
    });
  }

  /**
   * Update lighting based on day/night cycle
   * @param {boolean} isDay - Whether it's daytime
   */
  updateLighting(isDay) {
    // Find sun light in scene
    const sunLight = this.scene.children.find(
      child => child instanceof THREE.DirectionalLight
    );

    if (sunLight) {
      sunLight.intensity = isDay ? 2 : 0.5;
    }
  }

  /**
   * Focus camera on specific coordinates
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   * @param {number} distance - Camera distance (default: 2.5)
   */
  focusOnCoordinates(lat, lng, distance = 2.5) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -distance * Math.sin(phi) * Math.cos(theta);
    const y = distance * Math.cos(phi);
    const z = distance * Math.sin(phi) * Math.sin(theta);

    if (this.controls) {
      this.controls.autoRotate = false;
      this.camera.position.set(x, y, z);
      this.controls.target.set(0, 0, 0);
      this.controls.update();
    }
  }

  dispose() {
    // Stop animation
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    // Remove event listeners
    window.removeEventListener('resize', () => this.onResize());

    // Dispose geometries and materials
    this.scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });

    // Dispose renderer
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    }
  }
}
