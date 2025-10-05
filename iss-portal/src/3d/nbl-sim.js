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
    this.scene.background = new THREE.Color(0x1a3a52); // Underwater blue
    this.scene.fog = new THREE.Fog(0x1a3a52, 10, 50);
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
    // Ambient light (underwater ambient)
    const ambientLight = new THREE.AmbientLight(0x4a90e2, 0.4);
    this.scene.add(ambientLight);

    // Directional light (pool lights from above)
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.camera.near = 0.1;
    dirLight.shadow.camera.far = 50;
    dirLight.shadow.camera.left = -10;
    dirLight.shadow.camera.right = 10;
    dirLight.shadow.camera.top = 10;
    dirLight.shadow.camera.bottom = -10;
    this.scene.add(dirLight);

    // Point lights (underwater lights)
    const pointLight1 = new THREE.PointLight(0x4a90e2, 1, 20);
    pointLight1.position.set(-5, 3, -5);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x4a90e2, 1, 20);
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

    // ISS Module mock-up
    this.createISSModule();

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

    // Back wall
    const wallGeometry = new THREE.PlaneGeometry(30, 15);
    const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
    backWall.position.set(0, 2.5, -15);
    this.scene.add(backWall);

    // Side walls
    const sideWall1 = new THREE.Mesh(wallGeometry, wallMaterial);
    sideWall1.rotation.y = Math.PI / 2;
    sideWall1.position.set(-15, 2.5, 0);
    this.scene.add(sideWall1);

    const sideWall2 = new THREE.Mesh(wallGeometry, wallMaterial);
    sideWall2.rotation.y = -Math.PI / 2;
    sideWall2.position.set(15, 2.5, 0);
    this.scene.add(sideWall2);
  }

  createISSModule() {
    // Main module body
    const moduleGeometry = new THREE.CylinderGeometry(1.5, 1.5, 8, 16);
    const moduleMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.6,
      roughness: 0.4
    });
    const module = new THREE.Mesh(moduleGeometry, moduleMaterial);
    module.rotation.z = Math.PI / 2;
    module.position.set(0, 2, -8);
    module.castShadow = true;
    this.scene.add(module);
    this.objects.push(module);

    // Solar panel (simplified) - Make it more visible
    const panelGeometry = new THREE.BoxGeometry(6, 0.1, 2);
    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a2a5a,
      metalness: 0.8,
      emissive: 0x4a4a9a,
      emissiveIntensity: 0.3
    });
    const panel = new THREE.Mesh(panelGeometry, panelMaterial);
    panel.position.set(0, 4, -8);
    panel.castShadow = true;
    panel.userData = { type: 'solar-panel', interactable: true, name: 'Solar Panel' };
    this.scene.add(panel);
    this.objects.push(panel);
    this.interactables.push(panel);

    // Add interaction marker to solar panel
    this.addInteractionMarker(panel, 0x6a6aff);

    // Handrails
    this.createHandrails(module);
  }

  createHandrails(parentModule) {
    const railGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2, 8);
    const railMaterial = new THREE.MeshStandardMaterial({
      color: 0xffcc00,
      metalness: 0.7
    });

    for (let i = 0; i < 4; i++) {
      const rail = new THREE.Mesh(railGeometry, railMaterial);
      const angle = (i / 4) * Math.PI * 2;
      rail.position.set(
        Math.cos(angle) * 1.6,
        0,
        Math.sin(angle) * 1.6
      );
      rail.rotation.z = Math.PI / 2;
      parentModule.add(rail);
    }
  }

  createTrainingObjects() {
    // Tool box - ORANGE and glowing
    const boxGeometry = new THREE.BoxGeometry(0.5, 0.3, 0.4);
    const boxMaterial = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      metalness: 0.5,
      emissive: 0xff3300,
      emissiveIntensity: 0.5
    });
    const toolBox = new THREE.Mesh(boxGeometry, boxMaterial);
    toolBox.position.set(-3, 1, -5);
    toolBox.castShadow = true;
    toolBox.userData = { type: 'tool-box', interactable: true, name: 'Tool Box' };
    this.scene.add(toolBox);
    this.objects.push(toolBox);
    this.interactables.push(toolBox);

    // Add glow marker above tool box
    this.addInteractionMarker(toolBox, 0xff6600);

    // Experiment container - GREEN and glowing
    const containerGeometry = new THREE.BoxGeometry(0.6, 0.6, 0.6);
    const containerMaterial = new THREE.MeshStandardMaterial({
      color: 0x00cc66,
      metalness: 0.4,
      emissive: 0x00ff66,
      emissiveIntensity: 0.5
    });
    const container = new THREE.Mesh(containerGeometry, containerMaterial);
    container.position.set(3, 2, -6);
    container.castShadow = true;
    container.userData = { type: 'experiment', interactable: true, name: 'Experiment Container' };
    this.scene.add(container);
    this.objects.push(container);
    this.interactables.push(container);

    // Add glow marker above experiment
    this.addInteractionMarker(container, 0x00cc66);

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
    physicsBall.position.set(0, 1.5, -3); // Center, floating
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

    // Position the boots in the scene
    bootsGroup.position.set(-2, 0.5, -8);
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

    // Raycast against all interactable objects
    const intersects = raycaster.intersectObjects(this.interactables, false);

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
        const object = nearest.object;
        console.log('✅ Interacting with:', object.userData.type, 'at distance:', nearest.distance.toFixed(2));
        this.onInteract(object);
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
      const intersects = raycaster.intersectObjects(this.interactables, false);

      // Update targeted object
      const previousTarget = this.targetedObject;
      if (intersects.length > 0 && intersects[0].distance < 3) {
        this.targetedObject = intersects[0].object;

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
