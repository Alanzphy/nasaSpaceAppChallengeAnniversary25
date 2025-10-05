/**
 * Hero Earth Background
 * Animated 3D Earth for landing page hero section
 */

import * as THREE from 'three';

export class HeroEarth {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.earth = null;
    this.clouds = null;
    this.stars = null;
    this.animationId = null;

    this.init();
  }

  init() {
    // Create scene
    this.scene = new THREE.Scene();

    // Create camera (wide angle for dramatic effect)
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
    this.camera.position.set(0, 0, 2.5); // Closer to Earth for impact

    // Create renderer
    this.renderer = new THREE.WebGLRenderer({
      alpha: true, // Transparent background
      antialias: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    // Create Earth
    this.createEarth();

    // Create clouds
    this.createClouds();

    // Create starfield
    this.createStarfield();

    // Create lights
    this.createLights();

    // Handle resize
    window.addEventListener('resize', () => this.onResize());

    // Start animation
    this.animate();
  }

  createEarth() {
    // Earth geometry
    const geometry = new THREE.SphereGeometry(1, 64, 64);

    // Load textures from Three.js examples CDN
    const textureLoader = new THREE.TextureLoader();

    const earthTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'
    );
    const bumpTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg'
    );
    const specularTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_specular_2048.jpg'
    );

    // Earth material
    const material = new THREE.MeshPhongMaterial({
      map: earthTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.02,
      specularMap: specularTexture,
      specular: new THREE.Color(0x333333),
      shininess: 15
    });

    this.earth = new THREE.Mesh(geometry, material);

    // Tilt Earth for better view (23.5° like real Earth)
    this.earth.rotation.z = 23.5 * (Math.PI / 180);

    this.scene.add(this.earth);
  }

  createClouds() {
    // Cloud geometry (slightly larger than Earth)
    const geometry = new THREE.SphereGeometry(1.01, 64, 64);

    // Load cloud texture
    const textureLoader = new THREE.TextureLoader();
    const cloudTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_clouds_1024.png'
    );

    // Cloud material
    const material = new THREE.MeshPhongMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.4,
      depthWrite: false
    });

    this.clouds = new THREE.Mesh(geometry, material);
    this.clouds.rotation.z = 23.5 * (Math.PI / 180);
    this.scene.add(this.clouds);
  }

  createStarfield() {
    const starsGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      // Random position in sphere
      const radius = 50 + Math.random() * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);

      // Star color (mostly white, some blue, some yellow)
      const colorChoice = Math.random();
      if (colorChoice > 0.95) {
        colors[i] = 0.5; colors[i + 1] = 0.7; colors[i + 2] = 1.0; // Blue
      } else if (colorChoice > 0.90) {
        colors[i] = 1.0; colors[i + 1] = 0.9; colors[i + 2] = 0.6; // Yellow
      } else {
        colors[i] = 1.0; colors[i + 1] = 1.0; colors[i + 2] = 1.0; // White
      }
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    this.stars = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.add(this.stars);
  }

  createLights() {
    // Sunlight from the right
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(5, 0, 5);
    this.scene.add(sunLight);

    // Ambient light for general illumination
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    this.scene.add(ambientLight);

    // Rim light from behind for atmosphere effect
    const rimLight = new THREE.DirectionalLight(0x4a90e2, 0.3);
    rimLight.position.set(-5, 0, -5);
    this.scene.add(rimLight);
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    const time = Date.now() * 0.001;

    // Rotate Earth slowly
    if (this.earth) {
      this.earth.rotation.y = time * 0.05;
    }

    // Rotate clouds slightly faster
    if (this.clouds) {
      this.clouds.rotation.y = time * 0.06;
    }

    // Subtle camera movement (drift effect)
    if (this.camera) {
      this.camera.position.x = Math.sin(time * 0.1) * 0.2;
      this.camera.position.y = Math.cos(time * 0.15) * 0.1;
      this.camera.lookAt(0, 0, 0);
    }

    // Rotate starfield very slowly
    if (this.stars) {
      this.stars.rotation.y = time * 0.01;
    }

    this.renderer.render(this.scene, this.camera);
  }

  onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  dispose() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    // Cleanup
    if (this.renderer) {
      this.renderer.dispose();
    }

    if (this.container && this.renderer) {
      this.container.removeChild(this.renderer.domElement);
    }

    window.removeEventListener('resize', () => this.onResize());
  }
}
