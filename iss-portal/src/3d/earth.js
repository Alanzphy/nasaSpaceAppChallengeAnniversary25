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

    // Earth material with basic color (we'll add textures later)
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x2233ff,
      emissive: 0x112244,
      specular: 0x333333,
      shininess: 5
    });

    this.earth = new THREE.Mesh(earthGeometry, earthMaterial);
    this.scene.add(this.earth);

    // Add clouds layer
    this.createClouds();

    // Add atmosphere glow
    this.createAtmosphere();
  }

  createClouds() {
    const cloudsGeometry = new THREE.SphereGeometry(1.01, 64, 64);
    const cloudsMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide
    });

    this.clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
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

    // Create orbit line
    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPoints = [];
    const segments = 128;

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      orbitPoints.push(
        Math.cos(angle) * orbitRadius,
        0,
        Math.sin(angle) * orbitRadius
      );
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
    this.issOrbit.rotation.x = Math.PI / 2; // Tilt orbit
    this.scene.add(this.issOrbit);

    // Create ISS marker (simple cube for now)
    this.createISSMarker(orbitRadius);
  }

  createISSMarker(orbitRadius) {
    const issGeometry = new THREE.BoxGeometry(0.05, 0.05, 0.05);
    const issMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.issModel = new THREE.Mesh(issGeometry, issMaterial);
    this.issModel.userData.orbitRadius = orbitRadius;
    this.issModel.userData.angle = 0;
    this.scene.add(this.issModel);
  }

  addPOI(name, lat, lng, color = 0x10B981) {
    // Convert lat/lng to 3D position
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const radius = 1.02; // Slightly above Earth surface

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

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
    this.scene.add(marker);

    // Add label (line pointing up)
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
      this.earth.rotation.y += delta * 0.05;
    }

    // Rotate clouds slightly faster
    if (this.clouds) {
      this.clouds.rotation.y += delta * 0.06;
    }

    // Animate ISS along orbit
    if (this.issModel && this.issModel.userData.orbitRadius) {
      const orbitSpeed = 0.5; // Adjust speed
      this.issModel.userData.angle += delta * orbitSpeed;
      const angle = this.issModel.userData.angle;
      const radius = this.issModel.userData.orbitRadius;

      this.issModel.position.x = Math.cos(angle) * radius;
      this.issModel.position.z = Math.sin(angle) * radius;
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
