/**
 * NBL Simulator Scene - Neutral Buoyancy Lab Zero-G Simulation
 * Simulates astronaut training in microgravity
 */

import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

export class NBLScene {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.astronaut = null;
    this.velocity = new THREE.Vector3();
    this.direction = new THREE.Vector3();
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;
    this.prevTime = performance.now();
    this.animationId = null;
    this.objects = [];
    this.currentMission = null;
    this.interactables = [];
    this.heldObject = null; // Object currently held by player
    this.physicsBall = null; // Reference to physics ball
    this.starfield = null; // Reference to starfield for animation

    // Electromagnetic Boots System
    this.magBoots = null; // Reference to boots object
    this.bootsEquipped = false; // Whether boots are equipped
    this.electromagneticLevel = 0; // 0-100, controls artificial gravity strength
    this.maxGravityForce = 15; // Maximum downward force when at 100%

    this.init();
  }

  init() {
    this.createScene();
    this.createCamera();
    this.createRenderer();
    this.createLights();
    this.createEnvironment();
    this.createAstronaut();
    this.createControls();
    this.setupKeyboard();
    this.animate();

    window.addEventListener('resize', () => this.onResize());
  }

  createScene() {
    this.scene = new THREE.Scene();
    // Space background instead of underwater blue
    this.scene.background = new THREE.Color(0x000000); // Black space
    // Remove fog for space (space doesn't have fog)
    // this.scene.fog = new THREE.Fog(0x1a3a52, 10, 50);

    // Add starfield
    this.createStarfield();
  }

  createStarfield() {
    // Create a sphere of stars around the scene
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 3000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      // Random position in a large sphere
      const radius = 80 + Math.random() * 20; // 80-100 units away
      const theta = Math.random() * Math.PI * 2; // Random angle around Y
      const phi = Math.acos((Math.random() * 2) - 1); // Random angle from pole

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Star colors - mostly white, some blue, yellow
      const colorChoice = Math.random();
      if (colorChoice > 0.95) {
        // Blue stars (5%)
        colors[i * 3] = 0.7;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 1.0;
      } else if (colorChoice > 0.90) {
        // Yellow stars (5%)
        colors[i * 3] = 1.0;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 0.7;
      } else {
        // White stars (90%)
        const brightness = 0.8 + Math.random() * 0.2;
        colors[i * 3] = brightness;
        colors[i * 3 + 1] = brightness;
        colors[i * 3 + 2] = brightness;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    this.starfield = stars; // Save reference for animation
    this.scene.add(stars);

    console.log('✨ Created starfield with', starCount, 'stars');
  }

  createCamera() {
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      100
    );
    this.camera.position.set(0, 1.6, 5); // Start further back to see the scene
    this.camera.lookAt(0, 0, -8); // Look at the ISS module
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    console.log('NBL Scene container size:', width, 'x', height);

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    console.log('✅ NBL Renderer created and appended to container');
  }

  createLights() {
    // Ambient light (space ambient - very low)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambientLight);

    // Directional light (sunlight - bright and harsh)
    const dirLight = new THREE.DirectionalLight(0xfff5e1, 0.8); // Warm sunlight
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.camera.near = 0.1;
    dirLight.shadow.camera.far = 50;
    dirLight.shadow.camera.left = -10;
    dirLight.shadow.camera.right = 10;
    dirLight.shadow.camera.top = 10;
    dirLight.shadow.camera.bottom = -10;
    this.scene.add(dirLight);

    // Point lights (ISS interior lights - white/blue)
    const pointLight1 = new THREE.PointLight(0xe6f2ff, 0.6, 20); // Cool white
    pointLight1.position.set(-5, 3, -5);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xe6f2ff, 0.6, 20); // Cool white
    pointLight2.position.set(5, 3, 5);
    this.scene.add(pointLight2);
  }

  createEnvironment() {
    // Pool floor
    const floorGeometry = new THREE.PlaneGeometry(30, 30);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a4a62,
      roughness: 0.8
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Pool walls
    this.createWalls();

    // ISS Decoration - Create ambient environment
    this.createISSDecoration();

    // Training objects
    this.createTrainingObjects();

    // Floating particles (bubbles)
    this.createParticles();
  }

  createWalls() {
    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0x3a5a72,
      roughness: 0.7,
      side: THREE.DoubleSide
    });

    const wallGeometry = new THREE.PlaneGeometry(30, 15);

    // Back wall (behind player start)
    const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
    backWall.position.set(0, 2.5, -15);
    this.scene.add(backWall);

    // Front wall (closes the room)
    const frontWall = new THREE.Mesh(wallGeometry, wallMaterial);
    frontWall.rotation.y = Math.PI; // Flip to face inward
    frontWall.position.set(0, 2.5, 15);
    this.scene.add(frontWall);

    // Left wall
    const sideWall1 = new THREE.Mesh(wallGeometry, wallMaterial);
    sideWall1.rotation.y = Math.PI / 2;
    sideWall1.position.set(-15, 2.5, 0);
    this.scene.add(sideWall1);

    // Right wall
    const sideWall2 = new THREE.Mesh(wallGeometry, wallMaterial);
    sideWall2.rotation.y = -Math.PI / 2;
    sideWall2.position.set(15, 2.5, 0);
    this.scene.add(sideWall2);

    console.log('🧱 Created 4 walls (no ceiling - open to space)');
  }

  createISSDecoration() {
    // Materials
    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0xaaaaaa,
      metalness: 0.7,
      roughness: 0.3
    });

    const equipmentMaterial = new THREE.MeshStandardMaterial({
      color: 0x888888,
      metalness: 0.5,
      roughness: 0.5
    });

    const cableMaterial = new THREE.MeshStandardMaterial({
      color: 0x333333,
      metalness: 0.2,
      roughness: 0.8
    });

    const storageMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.6,
      roughness: 0.4
    });

    // ========== BACK WALL DECORATIONS ==========

    // Equipment racks on back wall
    for (let i = 0; i < 3; i++) {
      const rackGeometry = new THREE.BoxGeometry(1.5, 2, 0.3);
      const rack = new THREE.Mesh(rackGeometry, equipmentMaterial);
      rack.position.set(-6 + i * 6, 3, -14.8);
      this.scene.add(rack);

      // Small boxes inside racks (equipment)
      for (let j = 0; j < 3; j++) {
        const boxGeometry = new THREE.BoxGeometry(0.4, 0.5, 0.15);
        const box = new THREE.Mesh(boxGeometry, storageMaterial);
        box.position.set(-6 + i * 6 - 0.4 + j * 0.4, 3, -14.7);
        this.scene.add(box);
      }
    }

    // Control panels on back wall
    const controlPanelGeometry = new THREE.BoxGeometry(2, 1.5, 0.2);
    const controlPanel1 = new THREE.Mesh(controlPanelGeometry, panelMaterial);
    controlPanel1.position.set(-4, 5, -14.8);
    this.scene.add(controlPanel1);

    const controlPanel2 = new THREE.Mesh(controlPanelGeometry, panelMaterial);
    controlPanel2.position.set(4, 5, -14.8);
    this.scene.add(controlPanel2);

    // ========== LEFT WALL DECORATIONS ==========

    // Storage lockers on left wall
    for (let i = 0; i < 4; i++) {
      const lockerGeometry = new THREE.BoxGeometry(0.3, 1.2, 0.8);
      const locker = new THREE.Mesh(lockerGeometry, storageMaterial);
      locker.position.set(-14.8, 1 + i * 1.5, -8 + i * 2);
      this.scene.add(locker);
    }

    // Piping/conduits on left wall
    for (let i = 0; i < 5; i++) {
      const pipeGeometry = new THREE.CylinderGeometry(0.08, 0.08, 10, 8);
      const pipe = new THREE.Mesh(pipeGeometry, cableMaterial);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(-14.7, 2 + i * 0.5, -5);
      this.scene.add(pipe);
    }

    // ========== RIGHT WALL DECORATIONS ==========

    // Equipment boxes on right wall
    const boxSizes = [
      { w: 0.6, h: 0.8, d: 0.4, y: 2, z: -10 },
      { w: 0.8, h: 1.0, d: 0.5, y: 3.5, z: -7 },
      { w: 0.5, h: 0.6, d: 0.3, y: 1.5, z: -4 },
      { w: 0.7, h: 0.9, d: 0.4, y: 4, z: -1 }
    ];

    boxSizes.forEach(box => {
      const geometry = new THREE.BoxGeometry(box.d, box.h, box.w);
      const mesh = new THREE.Mesh(geometry, equipmentMaterial);
      mesh.position.set(14.8, box.y, box.z);
      this.scene.add(mesh);
    });

    // Cables running along right wall
    for (let i = 0; i < 8; i++) {
      const cableGeometry = new THREE.CylinderGeometry(0.05, 0.05, 12, 6);
      const cable = new THREE.Mesh(cableGeometry, cableMaterial);
      cable.rotation.x = Math.PI / 2;
      cable.position.set(14.7, 1 + Math.random() * 4, 0);
      this.scene.add(cable);
    }

    // ========== FLOATING EQUIPMENT (ambiente zero-G) ==========

    // Floating tablets/devices
    const tabletGeometry = new THREE.BoxGeometry(0.3, 0.4, 0.02);
    const tabletMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.8,
      roughness: 0.2
    });

    const tablet1 = new THREE.Mesh(tabletGeometry, tabletMaterial);
    tablet1.position.set(-5, 4, -6);
    tablet1.rotation.set(0.3, 0.5, 0.2);
    this.scene.add(tablet1);

    const tablet2 = new THREE.Mesh(tabletGeometry, tabletMaterial);
    tablet2.position.set(6, 3, -4);
    tablet2.rotation.set(-0.2, 0.8, -0.3);
    this.scene.add(tablet2);

    // Floating tools
    const toolGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8);
    const toolMaterial = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      metalness: 0.6,
      roughness: 0.3
    });

    for (let i = 0; i < 4; i++) {
      const tool = new THREE.Mesh(toolGeometry, toolMaterial);
      tool.position.set(
        -8 + Math.random() * 16,
        2 + Math.random() * 3,
        -10 + Math.random() * 8
      );
      tool.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      this.scene.add(tool);
    }

    // ========== OVERHEAD STRUCTURES ==========

    // Overhead cable trays
    const trayGeometry = new THREE.BoxGeometry(20, 0.1, 0.4);
    const trayMaterial = new THREE.MeshStandardMaterial({
      color: 0x555555,
      metalness: 0.7,
      roughness: 0.4
    });

    const tray1 = new THREE.Mesh(trayGeometry, trayMaterial);
    tray1.position.set(0, 7, -8);
    this.scene.add(tray1);

    const tray2 = new THREE.Mesh(trayGeometry, trayMaterial);
    tray2.position.set(0, 7, -4);
    this.scene.add(tray2);

    // Hanging equipment modules
    const moduleGeometry = new THREE.BoxGeometry(1, 0.8, 0.8);
    const module1 = new THREE.Mesh(moduleGeometry, panelMaterial);
    module1.position.set(-6, 6.5, -6);
    this.scene.add(module1);

    const module2 = new THREE.Mesh(moduleGeometry, panelMaterial);
    module2.position.set(6, 6.5, -6);
    this.scene.add(module2);

    // ========== FLOOR AREA ==========

    // Floor storage containers
    const containerGeometry = new THREE.BoxGeometry(1.2, 0.6, 1);
    const container1 = new THREE.Mesh(containerGeometry, storageMaterial);
    container1.position.set(-8, 0.3, -10);
    this.scene.add(container1);

    const container2 = new THREE.Mesh(containerGeometry, storageMaterial);
    container2.position.set(8, 0.3, -10);
    this.scene.add(container2);

    // Laptop/screens on floor level
    const screenGeometry = new THREE.BoxGeometry(0.4, 0.3, 0.02);
    const screenMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x1a3a5a,
      emissiveIntensity: 0.3
    });

    const screen1 = new THREE.Mesh(screenGeometry, screenMaterial);
    screen1.position.set(-8, 0.9, -10);
    screen1.rotation.x = -0.3;
    this.scene.add(screen1);

    const screen2 = new THREE.Mesh(screenGeometry, screenMaterial);
    screen2.position.set(8, 0.9, -10);
    screen2.rotation.x = -0.3;
    this.scene.add(screen2);

    // ========== CABLES Y CONDUCTOS ==========

    // Cable bundles crisscrossing the space
    for (let i = 0; i < 12; i++) {
      const bundleGeometry = new THREE.CylinderGeometry(0.03, 0.03,
        8 + Math.random() * 6, 6);
      const bundle = new THREE.Mesh(bundleGeometry, cableMaterial);

      // Random positions and rotations for natural look
      bundle.position.set(
        -10 + Math.random() * 20,
        1 + Math.random() * 5,
        -12 + Math.random() * 10
      );
      bundle.rotation.set(
        Math.random() * Math.PI / 4,
        Math.random() * Math.PI / 4,
        Math.random() * Math.PI
      );
      this.scene.add(bundle);
    }

    console.log('✅ ISS Decoration created - ambient environment ready');
  }

  createTrainingObjects() {
    // ========== PLATFORM MATERIALS ==========
    const platformMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a4a6a,
      metalness: 0.7,
      roughness: 0.3
    });

    const platformAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a90e2,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x4a90e2,
      emissiveIntensity: 0.2
    });

    // ========== PHYSICS BALL PLATFORM (Left side) ==========

    // Main platform base
    const ballPlatformGeometry = new THREE.CylinderGeometry(0.8, 0.9, 0.15, 32);
    const ballPlatform = new THREE.Mesh(ballPlatformGeometry, platformMaterial);
    ballPlatform.position.set(-5, 0.075, -2);
    ballPlatform.raycast = () => {}; // Disable raycasting
    this.scene.add(ballPlatform);

    // Platform accent ring (glowing edge)
    const ballRingGeometry = new THREE.TorusGeometry(0.85, 0.05, 16, 32);
    const ballRing = new THREE.Mesh(ballRingGeometry, platformAccentMaterial);
    ballRing.rotation.x = Math.PI / 2;
    ballRing.position.set(-5, 0.16, -2);
    ballRing.raycast = () => {}; // Disable raycasting
    this.scene.add(ballRing);

    // Central pedestal
    const ballPedestalGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.6, 16);
    const ballPedestal = new THREE.Mesh(ballPedestalGeometry, platformMaterial);
    ballPedestal.position.set(-5, 0.45, -2);
    ballPedestal.raycast = () => {}; // Disable raycasting
    this.scene.add(ballPedestal);

    // Label plate on platform
    const ballLabelGeometry = new THREE.BoxGeometry(1.2, 0.02, 0.2);
    const ballLabelMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x9333EA,
      emissiveIntensity: 0.3
    });
    const ballLabel = new THREE.Mesh(ballLabelGeometry, ballLabelMaterial);
    ballLabel.position.set(-5, 0.17, -1.2);
    ballLabel.rotation.x = -Math.PI / 2;
    ballLabel.raycast = () => {}; // Disable raycasting
    this.scene.add(ballLabel);

    // Physics Ball - PURPLE - for zero-G demonstration
    const ballGeometry = new THREE.SphereGeometry(0.25, 32, 32);
    const ballMaterial = new THREE.MeshStandardMaterial({
      color: 0x9333EA, // Purple
      metalness: 0.3,
      roughness: 0.4,
      emissive: 0x9333EA,
      emissiveIntensity: 0.6
    });
    const physicsBall = new THREE.Mesh(ballGeometry, ballMaterial);
    physicsBall.position.set(-5, 1.0, -2); // On platform
    physicsBall.castShadow = true;
    physicsBall.userData = {
      type: 'physics-ball',
      interactable: true,
      name: 'Physics Ball',
      isThrowable: true,
      velocity: new THREE.Vector3(0, 0, 0), // For physics simulation
      isHeld: false // Tracking if player is holding it
    };
    this.scene.add(physicsBall);
    this.objects.push(physicsBall);
    this.interactables.push(physicsBall);
    this.physicsBall = physicsBall; // Store reference

    // Add glow marker above physics ball
    this.addInteractionMarker(physicsBall, 0x9333EA);

    // ========== ELECTROMAGNETIC BOOTS PLATFORM (Right side) ==========

    // Main platform base
    const bootsPlatformGeometry = new THREE.CylinderGeometry(1.0, 1.1, 0.15, 32);
    const bootsPlatform = new THREE.Mesh(bootsPlatformGeometry, platformMaterial);
    bootsPlatform.position.set(5, 0.075, -2);
    bootsPlatform.raycast = () => {}; // Disable raycasting
    this.scene.add(bootsPlatform);

    // Platform accent ring (glowing edge)
    const bootsRingGeometry = new THREE.TorusGeometry(1.05, 0.05, 16, 32);
    const bootsRing = new THREE.Mesh(bootsRingGeometry, platformAccentMaterial);
    bootsRing.rotation.x = Math.PI / 2;
    bootsRing.position.set(5, 0.16, -2);
    bootsRing.raycast = () => {}; // Disable raycasting
    this.scene.add(bootsRing);

    // Central display base (low profile to not block boots)
    const bootsDisplayGeometry = new THREE.BoxGeometry(0.6, 0.15, 0.6);
    const bootsDisplay = new THREE.Mesh(bootsDisplayGeometry, platformMaterial);
    bootsDisplay.position.set(5, 0.225, -2);
    bootsDisplay.raycast = () => {}; // Disable raycasting
    this.scene.add(bootsDisplay);

    // Label plate on platform
    const bootsLabelGeometry = new THREE.BoxGeometry(1.4, 0.02, 0.2);
    const bootsLabelMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x3066BE,
      emissiveIntensity: 0.3
    });
    const bootsLabel = new THREE.Mesh(bootsLabelGeometry, bootsLabelMaterial);
    bootsLabel.position.set(5, 0.17, -1.2);
    bootsLabel.rotation.x = -Math.PI / 2;
    bootsLabel.raycast = () => {}; // Disable raycasting
    this.scene.add(bootsLabel);

    // Electromagnetic Boots - BLUE/SILVER - for gravity control
    const bootsGroup = new THREE.Group();

    // Left boot
    const leftBootGeometry = new THREE.BoxGeometry(0.15, 0.3, 0.25);
    const bootMaterial = new THREE.MeshStandardMaterial({
      color: 0x3066BE, // Blue metallic
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x3066BE,
      emissiveIntensity: 0.4
    });
    const leftBoot = new THREE.Mesh(leftBootGeometry, bootMaterial);
    leftBoot.position.set(-0.1, 0, 0);
    bootsGroup.add(leftBoot);

    // Right boot
    const rightBoot = new THREE.Mesh(leftBootGeometry, bootMaterial);
    rightBoot.position.set(0.1, 0, 0);
    bootsGroup.add(rightBoot);

    // Electromagnetic coils (visual effect)
    const coilGeometry = new THREE.TorusGeometry(0.1, 0.02, 8, 16);
    const coilMaterial = new THREE.MeshStandardMaterial({
      color: 0x00FFFF, // Cyan glow
      emissive: 0x00FFFF,
      emissiveIntensity: 0.8
    });

    // Left boot coils
    const leftCoil1 = new THREE.Mesh(coilGeometry, coilMaterial);
    leftCoil1.rotation.x = Math.PI / 2;
    leftCoil1.position.set(-0.1, -0.1, 0);
    bootsGroup.add(leftCoil1);

    const leftCoil2 = new THREE.Mesh(coilGeometry, coilMaterial);
    leftCoil2.rotation.x = Math.PI / 2;
    leftCoil2.position.set(-0.1, 0.1, 0);
    bootsGroup.add(leftCoil2);

    // Right boot coils
    const rightCoil1 = new THREE.Mesh(coilGeometry, coilMaterial);
    rightCoil1.rotation.x = Math.PI / 2;
    rightCoil1.position.set(0.1, -0.1, 0);
    bootsGroup.add(rightCoil1);

    const rightCoil2 = new THREE.Mesh(coilGeometry, coilMaterial);
    rightCoil2.rotation.x = Math.PI / 2;
    rightCoil2.position.set(0.1, 0.1, 0);
    bootsGroup.add(rightCoil2);

    // Position the boots on the platform (right side) - above the display base
    bootsGroup.position.set(5, 0.45, -2);
    bootsGroup.castShadow = true;
    bootsGroup.userData = {
      type: 'mag-boots',
      interactable: true,
      name: 'Electromagnetic Boots',
      isEquippable: true,
      isEquipped: false,
      coils: [leftCoil1, leftCoil2, rightCoil1, rightCoil2] // For animation
    };
    this.scene.add(bootsGroup);
    this.objects.push(bootsGroup);
    this.interactables.push(bootsGroup);
    this.magBoots = bootsGroup; // Store reference

    // Add glow marker above boots
    this.addInteractionMarker(bootsGroup, 0x3066BE);
  }

  addInteractionMarker(object, color) {
    // Create a glowing sphere above the object
    const markerGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const markerMaterial = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.8
    });
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.position.y = 0.5; // Above the object
    object.add(marker);

    // Store reference for animation
    object.userData.marker = marker;
  }

  createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 200;
    const posArray = new Float32Array(particlesCnt * 3);

    for (let i = 0; i < particlesCnt * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 30;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xffffff,
      transparent: true,
      opacity: 0.6
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    this.scene.add(particlesMesh);
  }

  createAstronaut() {
    // Simple astronaut representation (sphere for now)
    const geometry = new THREE.SphereGeometry(0.3, 16, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.5
    });
    this.astronaut = new THREE.Mesh(geometry, material);
    this.astronaut.position.copy(this.camera.position);
    this.astronaut.castShadow = true;
    // Don't add to scene (it's the camera/player)
  }

  createControls() {
    this.controls = new PointerLockControls(this.camera, this.renderer.domElement);

    // Lock pointer on click
    this.renderer.domElement.addEventListener('click', () => {
      this.controls.lock();
    });

    this.controls.addEventListener('lock', () => {
      console.log('🎮 Controls locked - Use WASD to move, Space/Shift for up/down');
    });

    this.controls.addEventListener('unlock', () => {
      console.log('🎮 Controls unlocked');
    });

    // PointerLockControls modifies the camera directly, no need to add to scene
    // The camera is already in the scene
  }

  setupKeyboard() {
    const onKeyDown = (event) => {
      switch (event.code) {
        case 'KeyW': this.moveForward = true; break;
        case 'KeyS': this.moveBackward = true; break;
        case 'KeyA': this.moveLeft = true; break;
        case 'KeyD': this.moveRight = true; break;
        case 'Space':
          event.preventDefault(); // Prevent page scroll
          // If holding an object, throw it. Otherwise, move up
          if (this.heldObject) {
            this.throwObject();
          } else {
            this.moveUp = true;
          }
          break;
        case 'ShiftLeft': this.moveDown = true; break;
        case 'KeyE':
          console.log('⌨️ E key pressed!');
          event.preventDefault();
          this.interact();
          break;
        case 'KeyQ':
          // Decrease electromagnetic level
          if (this.bootsEquipped) {
            event.preventDefault();
            this.adjustElectromagnetism(-5); // Decrease by 5%
          }
          break;
        case 'KeyR':
          // Increase electromagnetic level
          if (this.bootsEquipped) {
            event.preventDefault();
            this.adjustElectromagnetism(5); // Increase by 5%
          }
          break;
      }
    };

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW': this.moveForward = false; break;
        case 'KeyS': this.moveBackward = false; break;
        case 'KeyA': this.moveLeft = false; break;
        case 'KeyD': this.moveRight = false; break;
        case 'Space':
          // Only stop upward movement if not holding object
          if (!this.heldObject) {
            this.moveUp = false;
          }
          break;
        case 'ShiftLeft': this.moveDown = false; break;
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    console.log('⌨️ Keyboard controls initialized');
  }

  interact() {
    if (!this.controls.isLocked) {
      console.log('⚠️ Controls not locked - click to lock first');
      return;
    }

    // Raycast from camera center (where player is looking)
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);

    // Raycast against all interactable objects (recursive to check children)
    const intersects = raycaster.intersectObjects(this.interactables, true);

    console.log('🔍 Raycast results:', {
      totalIntersects: intersects.length,
      interactablesCount: this.interactables.length,
      playerPosition: this.camera.position,
      intersects: intersects.map(i => ({
        type: i.object.userData.type,
        distance: i.distance.toFixed(2),
        position: i.object.position
      }))
    });

    if (intersects.length > 0) {
      const nearest = intersects[0];
      if (nearest.distance < 3) {
        // Find the interactable object (might be a parent of the intersected mesh)
        let object = nearest.object;
        while (object && !object.userData.interactable) {
          object = object.parent;
        }

        if (object && object.userData.interactable) {
          console.log('✅ Interacting with:', object.userData.type, 'at distance:', nearest.distance.toFixed(2));
          this.onInteract(object);
        } else {
          console.log('⚠️ Intersected object has no interactable parent');
        }
      } else {
        console.log('⚠️ Too far! Distance:', nearest.distance.toFixed(2), 'meters (max: 3m)');
      }
    } else {
      console.log('⚠️ Not pointing at any interactable object');
    }
  }

  onInteract(object) {
    // Check if object is equippable (mag boots)
    if (object.userData.isEquippable) {
      this.equipBoots(object);
      return;
    }

    // Check if object is throwable (physics ball)
    if (object.userData.isThrowable) {
      if (this.heldObject === object) {
        // Already holding it, do nothing (use SPACE to throw)
        console.log('💡 Press SPACE to throw the ball!');
      } else {
        // Pick it up
        this.pickUpObject(object);
      }
      return;
    }

    // Emit interaction event for other objects (mission system)
    if (this.onInteractionCallback) {
      this.onInteractionCallback(object.userData.type);
    }
  }

  pickUpObject(object) {
    this.heldObject = object;
    object.userData.isHeld = true;

    console.log('🤲 Picked up:', object.userData.name);

    // Visual feedback: make marker glow brighter
    if (object.userData.marker) {
      object.userData.marker.material.opacity = 1;
      object.userData.marker.material.emissiveIntensity = 1;
    }

    // Emit event to update UI
    if (this.onInteractionCallback) {
      this.onInteractionCallback(object.userData.type);
    }
  }

  throwObject() {
    if (!this.heldObject) return;

    const object = this.heldObject;
    console.log('🚀 Throwing:', object.userData.name);

    // Get camera direction
    const direction = new THREE.Vector3();
    this.camera.getWorldDirection(direction);

    // Set throw velocity (simulating push in zero-G)
    const throwSpeed = 5; // meters per second
    object.userData.velocity.copy(direction).multiplyScalar(throwSpeed);

    // Add slight rotation for visual effect
    object.userData.angularVelocity = new THREE.Vector3(
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2
    );

    // Release the object
    object.userData.isHeld = false;
    this.heldObject = null;

    // Visual feedback: restore marker
    if (object.userData.marker) {
      object.userData.marker.material.opacity = 0.8;
      object.userData.marker.material.emissiveIntensity = 0.6;
    }

    console.log('✅ Object released! Velocity:', object.userData.velocity.length().toFixed(2), 'm/s');
    console.log('🎓 PHYSICS: In zero-G, the ball will continue moving forever (Newton\'s First Law)!');
  }

  equipBoots(bootsObject) {
    if (this.bootsEquipped) {
      // Already equipped, unequip them
      this.bootsEquipped = false;
      this.electromagneticLevel = 0;
      bootsObject.userData.isEquipped = false;

      // Make boots visible again in original position
      bootsObject.visible = true;

      console.log('👢 Electromagnetic boots unequipped');
      console.log('🎓 PHYSICS: Back to zero-G! No artificial gravity.');

      // Emit event to hide UI slider
      if (this.onBootsEquipCallback) {
        this.onBootsEquipCallback(false, 0);
      }
    } else {
      // Equip boots
      this.bootsEquipped = true;
      this.electromagneticLevel = 50; // Start at 50%
      bootsObject.userData.isEquipped = true;

      // Hide boots from scene (player is wearing them)
      bootsObject.visible = false;

      console.log('👢 Electromagnetic boots equipped!');
      console.log('🧲 Electromagnetism at 50% - Use Q/R to adjust');
      console.log('🎓 PHYSICS: Boots create artificial gravity by magnetic force!');

      // Emit event to show UI slider
      if (this.onBootsEquipCallback) {
        this.onBootsEquipCallback(true, this.electromagneticLevel);
      }

      // Emit interaction for mission system
      if (this.onInteractionCallback) {
        this.onInteractionCallback(bootsObject.userData.type);
      }
    }
  }

  adjustElectromagnetism(delta) {
    if (!this.bootsEquipped) return;

    // Update level (clamp between 0 and 100)
    this.electromagneticLevel = Math.max(0, Math.min(100, this.electromagneticLevel + delta));

    console.log(`🧲 Electromagnetism: ${this.electromagneticLevel}% (${delta > 0 ? '↑' : '↓'})`);

    // Calculate gravity effect
    const gravityPercent = (this.electromagneticLevel / 100 * 100).toFixed(0);
    console.log(`⬇️ Artificial Gravity: ${gravityPercent}% of Earth gravity`);

    // Update coil glow intensity based on electromagnetic level
    if (this.magBoots && this.magBoots.userData.coils) {
      const intensity = (this.electromagneticLevel / 100) * 1.5;
      this.magBoots.userData.coils.forEach(coil => {
        coil.material.emissiveIntensity = intensity;
      });
    }

    // Emit event to update UI
    if (this.onBootsEquipCallback) {
      this.onBootsEquipCallback(true, this.electromagneticLevel);
    }
  }

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate());

    const time = performance.now();
    const delta = (time - this.prevTime) / 1000;
    const elapsed = time * 0.001; // Convert to seconds

    // Rotate starfield slowly for dynamic space background
    if (this.starfield) {
      this.starfield.rotation.y += 0.00005; // Very slow rotation
      this.starfield.rotation.x += 0.00002;
    }

    // Animate interaction markers (pulse effect)
    this.interactables.forEach(obj => {
      if (obj.userData.marker) {
        const scale = 1 + Math.sin(elapsed * 3) * 0.2;
        obj.userData.marker.scale.set(scale, scale, scale);
        obj.userData.marker.position.y = 0.5 + Math.sin(elapsed * 2) * 0.1;
      }
    });

    // Check what player is looking at (for crosshair feedback)
    if (this.controls && this.controls.isLocked) {
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
      const intersects = raycaster.intersectObjects(this.interactables, true);

      // Update targeted object
      const previousTarget = this.targetedObject;
      if (intersects.length > 0 && intersects[0].distance < 3) {
        // Find the interactable object (might be a parent of the intersected mesh)
        let targetObject = intersects[0].object;
        while (targetObject && !targetObject.userData.interactable) {
          targetObject = targetObject.parent;
        }

        if (targetObject && targetObject.userData.interactable) {
          this.targetedObject = targetObject;

          // Highlight the marker
          if (this.targetedObject.userData.marker) {
            this.targetedObject.userData.marker.material.opacity = 1;
            this.targetedObject.userData.marker.scale.set(1.5, 1.5, 1.5);
          }

          // Remove highlight from previous target
          if (previousTarget && previousTarget !== this.targetedObject && previousTarget.userData.marker) {
            previousTarget.userData.marker.material.opacity = 0.8;
          }
        } else {
          this.targetedObject = null;
        }
      } else {
        // No target - reset previous highlight
        if (previousTarget && previousTarget.userData.marker) {
          previousTarget.userData.marker.material.opacity = 0.8;
        }
        this.targetedObject = null;
      }
    }

    // Update physics only when controls are locked
    if (this.controls && this.controls.isLocked) {
      // Zero-G physics simulation
      const dampingFactor = 0.95; // Slow deceleration in water/zero-g

      this.velocity.x -= this.velocity.x * (1 - dampingFactor) * delta;
      this.velocity.y -= this.velocity.y * (1 - dampingFactor) * delta;
      this.velocity.z -= this.velocity.z * (1 - dampingFactor) * delta;

      this.direction.z = Number(this.moveForward) - Number(this.moveBackward);
      this.direction.x = Number(this.moveRight) - Number(this.moveLeft);
      this.direction.y = Number(this.moveUp) - Number(this.moveDown);
      this.direction.normalize();

      const speed = 8.0; // m/s

      if (this.moveForward || this.moveBackward) {
        this.velocity.z -= this.direction.z * speed * delta;
      }
      if (this.moveLeft || this.moveRight) {
        this.velocity.x -= this.direction.x * speed * delta;
      }
      if (this.moveUp || this.moveDown) {
        this.velocity.y += this.direction.y * speed * delta;
      }

      // Apply electromagnetic boots artificial gravity
      if (this.bootsEquipped && this.electromagneticLevel > 0) {
        // Calculate downward force based on electromagnetic level
        // 100% = maxGravityForce (15 m/s²), similar to Earth gravity (9.8 m/s²)
        const gravityForce = (this.electromagneticLevel / 100) * this.maxGravityForce;

        // Apply downward acceleration (negative Y direction)
        this.velocity.y -= gravityForce * delta;

        // Prevent sinking through floor when boots are active
        if (this.camera.position.y < 0.5) {
          this.camera.position.y = 0.5;
          this.velocity.y = Math.max(0, this.velocity.y); // Stop downward velocity
        }

        // Apply "traction" - electromagnetic boots create friction with floor
        // Higher magnetism = more grip = slower lateral movement (like walking on Earth)
        // Lower magnetism = less grip = slippery movement (like ice skating in space)
        const tractionFactor = (this.electromagneticLevel / 100);
        const frictionDamping = 1 - (tractionFactor * 0.35); // Up to 35% damping at 100%

        // Apply friction only when near floor (boots touching ground)
        if (this.camera.position.y < 1.0) {
          this.velocity.x *= Math.pow(frictionDamping, delta * 12);
          this.velocity.z *= Math.pow(frictionDamping, delta * 12);
        }
      }

      this.controls.moveRight(-this.velocity.x * delta);
      this.controls.moveForward(-this.velocity.z * delta);
      this.camera.position.y += this.velocity.y * delta;

      // Boundaries
      this.camera.position.x = Math.max(-14, Math.min(14, this.camera.position.x));
      this.camera.position.y = Math.max(-4, Math.min(8, this.camera.position.y));
      this.camera.position.z = Math.max(-14, Math.min(14, this.camera.position.z));
    }

    // Update physics for throwable objects (Zero-G simulation)
    if (this.physicsBall && this.physicsBall.userData.velocity) {
      const ball = this.physicsBall;

      // If held, position in front of camera
      if (this.heldObject === ball) {
        const offset = new THREE.Vector3(0.5, -0.3, -1); // Right and down, in front
        const worldOffset = offset.applyQuaternion(this.camera.quaternion);
        ball.position.copy(this.camera.position).add(worldOffset);

        // Reset velocity when held
        ball.userData.velocity.set(0, 0, 0);
      } else {
        // Free-floating: Apply zero-G physics
        if (ball.userData.velocity.length() > 0.01) {
          // Newton's First Law: Object in motion stays in motion
          ball.position.add(ball.userData.velocity.clone().multiplyScalar(delta));

          // Apply rotation if thrown
          if (ball.userData.angularVelocity) {
            ball.rotation.x += ball.userData.angularVelocity.x * delta;
            ball.rotation.y += ball.userData.angularVelocity.y * delta;
            ball.rotation.z += ball.userData.angularVelocity.z * delta;
          }

          // Very slight air resistance (even in "zero-G" there's a tiny bit)
          const airResistance = 0.98; // 2% reduction per second
          ball.userData.velocity.multiplyScalar(Math.pow(airResistance, delta));

          // Boundary collision (simple bounce)
          const bounds = { x: 14, y: 8, z: 14 };
          const bounceDamping = 0.7; // Lose 30% energy on bounce

          if (Math.abs(ball.position.x) > bounds.x) {
            ball.userData.velocity.x *= -bounceDamping;
            ball.position.x = Math.sign(ball.position.x) * bounds.x;
          }
          if (ball.position.y < -4 || ball.position.y > bounds.y) {
            ball.userData.velocity.y *= -bounceDamping;
            ball.position.y = ball.position.y < -4 ? -4 : bounds.y;
          }
          if (Math.abs(ball.position.z) > bounds.z) {
            ball.userData.velocity.z *= -bounceDamping;
            ball.position.z = Math.sign(ball.position.z) * bounds.z;
          }
        }
      }
    }

    this.prevTime = time;

    // Always render the scene
    this.renderer.render(this.scene, this.camera);
  }

  onResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  dispose() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    window.removeEventListener('resize', () => this.onResize());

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

    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    }
  }
}
