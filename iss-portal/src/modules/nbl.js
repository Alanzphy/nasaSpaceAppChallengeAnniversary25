/**
 * NBL Zero-G Simulator Module
 * Neutral Buoyancy Lab training simulation
 */

import { NBLScene } from '../3d/nbl-sim.js';
import { createButton } from '../components/button.js';
import { createNavbar } from '../components/navbar.js';
import { NBL_MISSIONS } from '../utils/constants.js';
import { $, createElement } from '../utils/dom.js';

let nblScene = null;
let currentMission = null;
let missionProgress = [];
let completedMissions = []; // Track completed missions

export function renderNBL() {
  const app = $('#app');

  app.appendChild(createNavbar());
  app.appendChild(createNBLContainer());

  // Wait for DOM to be ready
  setTimeout(() => {
    initNBLScene();
  }, 200); // Increased timeout
}

function createNBLContainer() {
  return createElement('div', { className: 'nbl-module' }, [
    // 3D Scene container
    createElement('div', {
      id: 'nbl-scene-container',
      className: 'nbl-scene-container'
    }),

    // UI Overlay
    createUIOverlay(),

    // Mission Panel
    createMissionPanel(),

    // Controls Instructions (shown initially)
    createControlsOverlay()
  ]);
}

function createUIOverlay() {
  return createElement('div', { className: 'nbl-ui-overlay' }, [
    // Crosshair
    createElement('div', {
      id: 'nbl-crosshair',
      className: 'nbl-crosshair'
    }, [
      createElement('div', { className: 'nbl-crosshair-dot' })
    ]),

    // Interaction Prompt
    createElement('div', {
      id: 'nbl-interaction-prompt',
      className: 'nbl-interaction-prompt'
    }, [
      'Press ',
      createElement('kbd', {}, 'E'),
      ' to interact'
    ]),

    // Header
    createElement('div', { className: 'nbl-header' }, [
      createElement('h1', { className: 'nbl-title' }, [
        createElement('span', { className: 'nbl-icon' }, '🎈'),
        'NBL Zero-G Simulator'
      ]),
      createElement('p', { className: 'nbl-subtitle' },
        'Train like an astronaut in the Neutral Buoyancy Laboratory'
      )
    ]),

    // Stats HUD
    createStatsHUD(),

    // Mission Toggle Button
    createElement('button', {
      id: 'mission-toggle-btn',
      className: 'mission-toggle-btn',
      onclick: () => toggleMissionPanel()
    }, [
      createElement('span', { className: 'mission-toggle-icon' }, '📋'),
      createElement('span', { className: 'mission-toggle-text' }, 'Missions')
    ]),

    // Electromagnetic Boots Control (hidden by default)
    createElement('div', {
      id: 'mag-boots-control',
      className: 'mag-boots-control hidden'
    }, [
      createElement('div', { className: 'mag-boots-header' }, [
        createElement('span', { className: 'mag-boots-icon' }, '🧲'),
        createElement('span', { className: 'mag-boots-title' }, 'Electromagnetic Boots')
      ]),
      createElement('div', { className: 'mag-boots-slider-container' }, [
        createElement('div', { className: 'mag-boots-label' }, [
          createElement('span', {}, 'Magnetism Level'),
          createElement('span', {
            id: 'mag-boots-value',
            className: 'mag-boots-value'
          }, '50%')
        ]),
        createElement('input', {
          type: 'range',
          id: 'mag-boots-slider',
          className: 'mag-boots-slider',
          min: '0',
          max: '100',
          value: '50',
          step: '5'
        }),
        createElement('div', { className: 'mag-boots-markers' }, [
          createElement('span', {}, '0%'),
          createElement('span', {}, '50%'),
          createElement('span', {}, '100%')
        ])
      ]),
      createElement('div', { className: 'mag-boots-info' }, [
        createElement('kbd', {}, 'Q'),
        ' Decrease | ',
        createElement('kbd', {}, 'R'),
        ' Increase'
      ])
    ])
  ]);
}

function createStatsHUD() {
  return createElement('div', { className: 'nbl-stats-hud' }, [
    createElement('div', { className: 'nbl-stat-item' }, [
      createElement('span', { className: 'nbl-stat-label' }, 'Depth'),
      createElement('span', {
        id: 'stat-depth',
        className: 'nbl-stat-value'
      }, '0.0m')
    ]),
    createElement('div', { className: 'nbl-stat-item' }, [
      createElement('span', { className: 'nbl-stat-label' }, 'Velocity'),
      createElement('span', {
        id: 'stat-velocity',
        className: 'nbl-stat-value'
      }, '0.0 m/s')
    ]),
    createElement('div', { className: 'nbl-stat-item' }, [
      createElement('span', { className: 'nbl-stat-label' }, 'Mission'),
      createElement('span', {
        id: 'stat-mission',
        className: 'nbl-stat-value'
      }, 'Free Roam')
    ])
  ]);
}

function createMissionPanel() {
  return createElement('div', { className: 'nbl-mission-panel' }, [
    createElement('h3', { className: 'mission-panel-title' }, 'Training Missions'),
    createElement('div', { className: 'mission-list' },
      NBL_MISSIONS.map(mission => createMissionCard(mission))
    )
  ]);
}

function createMissionCard(mission) {
  const isCompleted = completedMissions.includes(mission.id);
  const isActive = currentMission && currentMission.id === mission.id;

  const cardClasses = `mission-card ${isCompleted ? 'mission-completed' : ''} ${isActive ? 'mission-active' : ''}`;

  const card = createElement('div', { className: cardClasses }, [
    createElement('div', { className: 'mission-card-header' }, [
      createElement('h4', { className: 'mission-card-title' }, [
        isCompleted ? createElement('span', { className: 'completion-badge' }, '✓ ') : null,
        mission.title
      ]),
      createElement('span', {
        className: 'mission-difficulty badge badge-nbl'
      }, mission.difficulty || 'Medium')
    ]),
    createElement('p', { className: 'mission-card-description' }, mission.description),
    createElement('div', { className: 'mission-objectives' }, [
      createElement('div', { className: 'objectives-label' }, 'Objectives:'),
      createElement('ul', { className: 'objectives-list' },
        mission.objectives.slice(0, 3).map(obj =>
          createElement('li', {}, obj)
        )
      )
    ]),
    isCompleted
      ? createElement('div', { className: 'mission-completed-badge' }, '✓ Completed')
      : createButton({
          text: isActive ? 'In Progress...' : 'Start Mission',
          variant: 'primary',
          size: 'sm',
          onClick: () => !isActive && startMission(mission)
        })
  ]);

  return card;
}

function createControlsOverlay() {
  return createElement('div', {
    id: 'controls-overlay',
    className: 'nbl-controls-overlay'
  }, [
    createElement('div', { className: 'controls-overlay-content' }, [
      createElement('h2', {}, '🎮 Controls'),
      createElement('div', { className: 'controls-grid' }, [
        createControlItem('W / S', 'Move Forward / Backward'),
        createControlItem('A / D', 'Move Left / Right'),
        createControlItem('Space', 'Move Up'),
        createControlItem('Shift', 'Move Down'),
        createControlItem('Mouse', 'Look Around'),
        createControlItem('E', 'Interact with Objects')
      ]),
      createElement('p', { className: 'controls-hint' },
        'Click anywhere to start. Press ESC to unlock mouse.'
      ),
      createButton({
        text: 'Start Training',
        variant: 'primary',
        size: 'lg',
        onClick: () => hideControlsOverlay()
      })
    ])
  ]);
}

function createControlItem(key, action) {
  return createElement('div', { className: 'control-item' }, [
    createElement('kbd', { className: 'control-key' }, key),
    createElement('span', { className: 'control-action' }, action)
  ]);
}

function hideControlsOverlay() {
  const overlay = $('#controls-overlay');
  if (overlay) {
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 300);
  }
}

// NBL Scene functions
function initNBLScene() {
  const container = $('#nbl-scene-container');
  if (!container) {
    console.error('NBL scene container not found');
    return;
  }

  nblScene = new NBLScene(container);

  // Setup interaction callback
  nblScene.onInteractionCallback = (objectType) => {
    handleInteraction(objectType);
  };

  // Setup boots equip callback
  nblScene.onBootsEquipCallback = (equipped, level) => {
    handleBootsEquip(equipped, level);
  };

  // Setup slider event listener
  const slider = $('#mag-boots-slider');
  if (slider) {
    slider.addEventListener('input', (e) => {
      const level = parseInt(e.target.value);
      if (nblScene && nblScene.bootsEquipped) {
        nblScene.electromagneticLevel = level;
        updateBootsUI(level);
      }
    });
  }

  // Start stats update loop
  startStatsUpdate();

  // Start crosshair update loop
  startCrosshairUpdate();

  console.log('✅ NBL scene initialized');
}

function startCrosshairUpdate() {
  setInterval(() => {
    const crosshair = $('#nbl-crosshair');
    const prompt = $('#nbl-interaction-prompt');
    if (!crosshair || !prompt || !nblScene) return;

    // Check if holding an object
    if (nblScene.heldObject) {
      crosshair.classList.add('holding');
      prompt.classList.add('visible');
      prompt.innerHTML = `Press <kbd>SPACE</kbd> to throw the <strong>${nblScene.heldObject.userData.name}</strong> 🚀`;
      prompt.style.color = '#9333EA'; // Purple for physics demo
      return;
    }

    prompt.style.color = ''; // Reset color

    // Check if player is targeting an interactable object
    if (nblScene.targetedObject) {
      crosshair.classList.add('targeting');
      crosshair.classList.remove('holding');
      prompt.classList.add('visible');

      // Update prompt text with object name and color hint
      const objectType = nblScene.targetedObject.userData.type;
      const objectName = nblScene.targetedObject.userData.name || objectType;

      const colorMap = {
        'solar-panel': '🔵',
        'tool-box': '🟠',
        'experiment': '🟢',
        'physics-ball': '🟣',
        'mag-boots': '🧲'
      };

      const icon = colorMap[objectType] || '⚪';

      // Special message for physics ball
      if (objectType === 'physics-ball') {
        prompt.innerHTML = `Press <kbd>E</kbd> to pick up ${icon} <strong>${objectName}</strong>`;
      } else if (objectType === 'mag-boots') {
        prompt.innerHTML = `Press <kbd>E</kbd> to equip ${icon} <strong>${objectName}</strong>`;
      } else {
        prompt.innerHTML = `Press <kbd>E</kbd> to interact with ${icon} <strong>${objectName}</strong>`;
      }
    } else {
      crosshair.classList.remove('targeting');
      crosshair.classList.remove('holding');
      prompt.classList.remove('visible');
    }
  }, 50); // Update at 20fps for smooth feedback
}

function startStatsUpdate() {
  setInterval(() => {
    if (nblScene && nblScene.camera) {
      // Update depth (Y position)
      const depth = Math.abs(nblScene.camera.position.y).toFixed(1);
      const depthEl = $('#stat-depth');
      if (depthEl) depthEl.textContent = `${depth}m`;

      // Update velocity
      if (nblScene.velocity) {
        const velocity = nblScene.velocity.length().toFixed(1);
        const velocityEl = $('#stat-velocity');
        if (velocityEl) velocityEl.textContent = `${velocity} m/s`;
      }
    }
  }, 100);
}

function startMission(mission) {
  currentMission = mission;
  currentMission.startTime = Date.now();
  missionProgress = [];

  // Update UI
  const missionEl = $('#stat-mission');
  if (missionEl) missionEl.textContent = mission.title;

  // Show mission objectives overlay
  showMissionObjectives(mission);

  // Hide mission panel
  const panel = $('.nbl-mission-panel');
  if (panel) {
    panel.style.transform = 'translateX(100%)';
  }

  console.log('🎯 Mission started:', mission.title);
}

function showMissionObjectives(mission) {
  // Remove any existing objectives panel
  const existingPanel = $('.mission-objectives-panel');
  if (existingPanel) existingPanel.remove();

  // Build legend based on required objects
  const requiredObjects = mission.requiredObjects || ['solar-panel', 'tool-box', 'experiment'];
  const legendItems = [];

  const legendMap = {
    'solar-panel': { color: 'solar-panel', text: 'Blue = Solar Panel' },
    'tool-box': { color: 'tool-box', text: 'Orange = Tool Box' },
    'experiment': { color: 'experiment', text: 'Green = Experiment' }
  };

  requiredObjects.forEach(obj => {
    if (legendMap[obj]) {
      legendItems.push(
        createElement('div', { className: 'legend-item' }, [
          createElement('span', { className: `legend-marker ${legendMap[obj].color}` }, '●'),
          createElement('span', {}, legendMap[obj].text)
        ])
      );
    }
  });

  // Add order hint if required
  if (mission.requireOrder) {
    legendItems.push(
      createElement('div', { className: 'legend-hint' }, '⚠️ Complete objectives in order!')
    );
  }

  // Create persistent objectives panel
  const panel = createElement('div', {
    id: 'mission-objectives-panel',
    className: 'mission-objectives-panel'
  }, [
    createElement('div', { className: 'objectives-panel-header' }, [
      createElement('h3', {}, mission.title),
      createElement('button', {
        className: 'objectives-close-btn',
        onclick: () => panel.remove()
      }, '×')
    ]),
    createElement('div', { className: 'objectives-panel-content' }, [
      createElement('div', { className: 'objectives-legend' }, legendItems),
      createElement('ul', { className: 'objectives-list-panel' },
        mission.objectives.map((obj, i) =>
          createElement('li', {
            id: `objective-${i}`,
            className: 'objective-item-panel'
          }, [
            createElement('span', { className: 'objective-checkbox' }, mission.requireOrder ? `${i + 1}.` : '☐'),
            createElement('span', { className: 'objective-text' }, obj)
          ])
        )
      )
    ])
  ]);

  const container = $('.nbl-module');
  if (container) {
    container.appendChild(panel);
  }
}

function handleInteraction(objectType) {
  if (!currentMission) {
    console.log('⚠️ No active mission! Interacted with:', objectType);
    console.log('💡 TIP: Start a mission from the mission panel (right side) to track progress');

    // Show a helpful notification
    showNotification(`Discovered: ${objectType}`, 'Start a mission to track your progress!');
    return;
  }

  // Check if this object is required for current mission
  const requiredObjects = currentMission.requiredObjects || ['solar-panel', 'tool-box', 'experiment'];

  if (!requiredObjects.includes(objectType)) {
    console.log('⚠️ This object is not part of the current mission');
    showNotification('Wrong Object', 'This is not needed for the current mission');
    return;
  }

  // Check order requirement
  if (currentMission.requireOrder) {
    const expectedIndex = missionProgress.length;
    const expectedObject = requiredObjects[expectedIndex];

    if (objectType !== expectedObject) {
      const objectNames = {
        'solar-panel': 'Solar Panel',
        'tool-box': 'Tool Box',
        'experiment': 'Experiment'
      };
      console.log(`⚠️ Wrong order! Expected: ${expectedObject}, got: ${objectType}`);
      showNotification('Wrong Order!', `You need to get ${objectNames[expectedObject]} first`);
      return;
    }
  }

  // Check if already completed
  if (missionProgress.includes(objectType)) {
    console.log('⚠️ Already completed this objective');
    showNotification('Already completed', 'This objective is already done');
    return;
  }

  // Complete the objective
  const objectiveIndex = requiredObjects.indexOf(objectType);
  missionProgress.push(objectType);
  markObjectiveComplete(objectiveIndex);

  console.log(`✅ Objective ${objectiveIndex + 1} completed!`);
  showNotification('Objective Complete! ✅', currentMission.objectives[objectiveIndex]);

  // Check if mission complete
  if (missionProgress.length === requiredObjects.length) {
    completeMission();
  }
}

function markObjectiveComplete(index) {
  const objectiveEl = $(`#objective-${index}`);
  if (objectiveEl) {
    objectiveEl.classList.add('completed');

    // Update checkbox/number
    const checkbox = objectiveEl.querySelector('.objective-checkbox');
    if (checkbox) {
      // If it's a number (ordered mission), change to checkmark
      if (currentMission.requireOrder) {
        checkbox.textContent = '✓';
      } else {
        // If it's a checkbox, mark it
        checkbox.textContent = '☑';
      }
      checkbox.style.color = 'var(--success-green)';
    }

    // Strike through text
    const text = objectiveEl.querySelector('.objective-text');
    if (text) {
      text.style.textDecoration = 'line-through';
      text.style.opacity = '0.6';
    }
  }
}

function completeMission() {
  console.log('🎉 Mission Complete!');

  // Mark mission as completed
  if (currentMission && !completedMissions.includes(currentMission.id)) {
    completedMissions.push(currentMission.id);
  }

  // Remove objectives panel
  const objectivesPanel = $('.mission-objectives-panel');
  if (objectivesPanel) objectivesPanel.remove();

  const timeElapsed = ((Date.now() - (currentMission.startTime || Date.now())) / 1000).toFixed(0);
  const requiredCount = currentMission.requiredObjects?.length || currentMission.objectives.length;

  // Show completion overlay
  const overlay = createElement('div', {
    className: 'mission-complete-overlay animate-fade-in-up'
  }, [
    createElement('div', { className: 'card card-overlay mission-complete-card' }, [
      createElement('h2', { className: 'mission-complete-title' }, '🎉 Mission Complete!'),
      createElement('p', {}, `You've successfully completed: ${currentMission.title}`),
      createElement('div', { className: 'mission-stats' }, [
        createElement('div', {}, `Objectives: ${requiredCount}/${requiredCount} ✓`),
        createElement('div', {}, `Time: ${timeElapsed}s`),
        createElement('div', {}, `Difficulty: ${currentMission.difficulty}`)
      ]),
      createElement('div', { className: 'mission-complete-actions' }, [
        createButton({
          text: 'Next Mission',
          variant: 'primary',
          onClick: () => {
            overlay.remove();
            const nextMissionIndex = NBL_MISSIONS.findIndex(m => m.id === currentMission.id) + 1;

            // Clear current mission first
            currentMission = null;
            missionProgress = [];

            if (nextMissionIndex < NBL_MISSIONS.length) {
              // Refresh panel and start next mission
              refreshMissionPanel();
              startMission(NBL_MISSIONS[nextMissionIndex]);
            } else {
              // Show mission panel again for mission selection
              showNotification('All Missions Complete! 🎊', 'You\'ve completed all training missions!');
              refreshMissionPanel();
              toggleMissionPanel();

              const missionEl = $('#stat-mission');
              if (missionEl) missionEl.textContent = 'Free Roam';
            }
          }
        }),
        createButton({
          text: 'Free Roam',
          variant: 'secondary',
          onClick: () => {
            overlay.remove();
            currentMission = null;
            missionProgress = [];
            refreshMissionPanel();

            const missionEl = $('#stat-mission');
            if (missionEl) missionEl.textContent = 'Free Roam';
          }
        })
      ])
    ])
  ]);

  const container = $('.nbl-module');
  if (container) container.appendChild(overlay);
}

function handleBootsEquip(equipped, level) {
  const bootsControl = $('#mag-boots-control');
  if (!bootsControl) return;

  if (equipped) {
    // Show the boots control panel
    bootsControl.classList.remove('hidden');
    updateBootsUI(level);

    console.log('🧲 Boots UI shown');
  } else {
    // Hide the boots control panel
    bootsControl.classList.add('hidden');

    console.log('🧲 Boots UI hidden');
  }
}

function updateBootsUI(level) {
  const slider = $('#mag-boots-slider');
  const valueDisplay = $('#mag-boots-value');

  if (slider) {
    slider.value = level;
  }

  if (valueDisplay) {
    valueDisplay.textContent = `${level}%`;

    // Color code based on level
    if (level === 0) {
      valueDisplay.style.color = '#888'; // Gray for zero
    } else if (level < 50) {
      valueDisplay.style.color = '#3066BE'; // Blue for low
    } else if (level < 80) {
      valueDisplay.style.color = '#10b981'; // Green for medium
    } else {
      valueDisplay.style.color = '#F29295'; // Pink for high
    }
  }
}

function showNotification(title, message) {
  const notification = createElement('div', {
    className: 'nbl-notification animate-fade-in-up'
  }, [
    createElement('div', { className: 'notification-title' }, title),
    createElement('div', { className: 'notification-message' }, message)
  ]);

  const container = $('.nbl-module');
  if (container) {
    container.appendChild(notification);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

function toggleMissionPanel() {
  const panel = $('.nbl-mission-panel');
  if (!panel) return;

  const isHidden = panel.style.transform === 'translateX(100%)';
  panel.style.transform = isHidden ? 'translateX(0)' : 'translateX(100%)';
}

function refreshMissionPanel() {
  const panel = $('.nbl-mission-panel');
  if (!panel) return;

  // Get the mission list container
  const missionList = panel.querySelector('.mission-list');
  if (!missionList) return;

  // Clear and rebuild mission cards
  missionList.innerHTML = '';
  NBL_MISSIONS.forEach(mission => {
    missionList.appendChild(createMissionCard(mission));
  });
}

// Cleanup
export function cleanupNBL() {
  if (nblScene) {
    nblScene.dispose();
    nblScene = null;
  }

  currentMission = null;
  missionProgress = [];

  console.log('🧹 NBL module cleaned up');
}
