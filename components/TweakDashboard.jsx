'use client';

import { useMemo, useState } from 'react';

const categories = [
  {
    id: 'fps',
    label: 'FPS Boost Core',
    blurb: 'Maximize frame throughput and GPU consistency.'
  },
  {
    id: 'latency',
    label: 'Input & Delay',
    blurb: 'Trim render latency, queue depth, and background noise.'
  },
  {
    id: 'ethernet',
    label: 'Ethernet Stack',
    blurb: 'Hardline network tuning for stable low ping.'
  },
  {
    id: 'wifi',
    label: 'Wi-Fi Stack',
    blurb: 'Wireless optimizations for clean spectrum usage.'
  },
  {
    id: 'monitoring',
    label: 'Monitoring & Maintenance',
    blurb: 'Track thermals, throughput, and regressions over time.'
  }
];

const tweakMap = {
  fps: [
    {
      title: 'Balanced Power & Thermal Envelope',
      impact: ['FPS', 'Thermals'],
      difficulty: 'Easy',
      description:
        'Force Windows and your GPU to stay in performance boost states without triggering thermal throttling.',
      steps: [
        {
          title: 'Switch Windows to High Performance',
          notes:
            'Settings → System → Power → Additional power settings → Ultimate Performance / High Performance plan.'
        },
        {
          title: 'Lock GPU Power Management',
          notes:
            'NVIDIA Control Panel → Manage 3D Settings → Power management mode → Prefer maximum performance (or AMD → Radeon Software → Gaming → Tuning → Set to High).'
        },
        {
          title: 'Cap Background Apps',
          notes:
            'Settings → System → Power & battery → Battery usage → Disable background activity for non-essential apps.'
        }
      ],
      notes:
        'Combine with a clean airflow path: dust filters cleaned, exhaust fans at 60%+ to stop thermal cycling.'
    },
    {
      title: 'Game Mode & Scheduling Stack',
      impact: ['Frame Time'],
      difficulty: 'Easy',
      description:
        'Reduce context-switching overhead by letting Windows prioritize your foreground game.',
      steps: [
        {
          title: 'Enable Game Mode',
          notes: 'Settings → Gaming → Game Mode → On.'
        },
        {
          title: 'Turn on Hardware-Accelerated GPU Scheduling',
          notes: 'Settings → System → Display → Graphics → Default settings → Hardware-accelerated GPU scheduling.'
        },
        {
          title: 'Add Game to High Priority',
          notes:
            'Task Manager (Ctrl+Shift+Esc) → Details tab → Right-click game → Set priority → High. Use a shortcut script if you want auto-apply on launch.'
        }
      ],
      notes: 'Skip Realtime priority unless you have a dedicated streaming PC—Realtime can starve drivers.'
    },
    {
      title: 'DirectX and Shader Cache Hygiene',
      impact: ['Consistency'],
      difficulty: 'Medium',
      description:
        'Clearing corrupt caches stops shader compilation stalls after driver updates or game patches.',
      steps: [
        {
          title: 'Purge DirectX Shader Cache',
          notes:
            'Disk Cleanup (cleanmgr) → Select OS drive → Check DirectX Shader Cache → OK. Reboot afterwards.'
        },
        {
          title: 'Update GPU Driver Cleanly',
          notes:
            'Use Display Driver Uninstaller (DDU) in Safe Mode, then install the latest WHQL driver with clean install option.'
        },
        {
          title: 'Rebuild Game-Specific Cache',
          notes:
            'Launch the game once and let shaders compile fully before competitive play. Many titles show progress in settings menus.'
        }
      ],
      notes: 'Schedule cache resets every major driver update to avoid partial invalidation.'
    }
  ],
  latency: [
    {
      title: 'Render Queue & Reflex Suite',
      impact: ['Input Delay'],
      difficulty: 'Easy',
      description:
        'Shrink render queue depth and align frame delivery to match your monitor refresh.',
      steps: [
        {
          title: 'Enable NVIDIA Reflex / AMD Anti-Lag+ / Intel Low Latency',
          notes:
            'Most esports titles expose this in Video or Graphics settings. Use the "On + Boost" variant if available.'
        },
        {
          title: 'Set Max Frame Rate',
          notes:
            'Cap FPS to monitor refresh minus 3 (e.g., 240 Hz → 237 FPS) using driver control panel or RTSS to avoid VSYNC jitter.'
        },
        {
          title: 'Disable Additional Frame Queues',
          notes:
            'In NVIDIA Control Panel → Low Latency Mode → On/Ultra. For AMD, use Radeon Settings → Graphics → Anti-Lag+.'
        }
      ],
      notes: 'Pair with G-SYNC/FreeSync ON + V-SYNC OFF in game, ON in control panel for fastest path.'
    },
    {
      title: 'Peripheral Fast Path',
      impact: ['Input Delay'],
      difficulty: 'Easy',
      description:
        'Ensure mouse, keyboard, and headset share a dedicated controller without power saving delays.',
      steps: [
        {
          title: 'Force USB Hubs to Performance Mode',
          notes:
            'Device Manager → Universal Serial Bus controllers → Right-click hubs → Properties → Power Management → Uncheck "Allow the computer to turn off this device."'
        },
        {
          title: 'Use Direct Motherboard Ports',
          notes:
            'Plug mouse/keyboard into rear I/O ports. Avoid front panel hubs or unpowered USB switches.'
        },
        {
          title: 'Switch to 1000Hz+ Polling',
          notes:
            'Set mouse to 1000 Hz (or 2000 Hz/8000 Hz if supported and your game supports it) in vendor software.'
        }
      ],
      notes: 'Verify DPC latency stays under 500 µs using LatencyMon while peripherals are active.'
    }
  ],
  ethernet: [
    {
      title: 'Driver & Adapter Baseline',
      impact: ['Ping Stability'],
      difficulty: 'Medium',
      description:
        'Install fresh NIC drivers and disable offloading features that add jitter.',
      steps: [
        {
          title: 'Update NIC Driver',
          notes:
            'Download the latest Intel/Realtek driver from motherboard/OEM. Avoid Microsoft default versions for gaming.'
        },
        {
          title: 'Disable Interrupt Moderation',
          notes:
            'Device Manager → Network adapters → Adapter → Advanced tab → Interrupt Moderation → Disabled. Also set Interrupt Moderation Rate → Off.'
        },
        {
          title: 'Turn Off Energy Efficient Ethernet',
          notes:
            'Same Advanced tab → Energy Efficient Ethernet / Green Ethernet → Disabled to stop power-saving spikes.'
        }
      ],
      notes: 'Document original values in case you troubleshoot later.'
    },
    {
      title: 'Packet Prioritization',
      impact: ['Low Ping'],
      difficulty: 'Medium',
      description:
        'Prioritize game traffic and drop jumbo packets to keep latency spikes out of the queue.',
      steps: [
        {
          title: 'Enable QoS Packet Scheduler',
          notes: 'Control Panel → Network Connections → Adapter → Properties → Check QoS Packet Scheduler.'
        },
        {
          title: 'Set DSCP/TOS for Game Executable',
          notes:
            'Group Policy Editor (gpedit.msc) → Computer Configuration → Windows Settings → Policy-based QoS → Create new policy, target game .exe, assign DSCP value 46 (EF).'
        },
        {
          title: 'Disable Jumbo Packets',
          notes: 'Adapter advanced settings → Jumbo Frame / Large Send Offload → Disabled.'
        }
      ],
      notes: 'Requires router that respects DSCP markings for end-to-end prioritization.'
    }
  ],
  wifi: [
    {
      title: 'Spectrum Hygiene',
      impact: ['Ping Stability'],
      difficulty: 'Medium',
      description:
        'Move your Wi-Fi link onto a clean channel with the lowest interference and highest duty cycle.',
      steps: [
        {
          title: 'Survey Channels',
          notes:
            'Use Wi-Fi Analyzer (Windows Store) or NetSpot to find the quietest 5 GHz/6 GHz channel.'
        },
        {
          title: 'Lock Router Channel Width',
          notes:
            'Router admin → Wireless → Channel width → 80 MHz (5 GHz) or 160 MHz (6 GHz) only if clean; otherwise 40 MHz to cut overlap.'
        },
        {
          title: 'Pin Device to Preferred Band',
          notes:
            'In Windows → Wi-Fi properties → Preferred band → 5 GHz first. Forget auto band steering for latency-sensitive device.'
        }
      ],
      notes: 'Avoid DFS channels if you experience forced channel changes mid-session.'
    },
    {
      title: 'Adapter Feature Trim',
      impact: ['Low Ping'],
      difficulty: 'Medium',
      description:
        'Disable roaming aggressiveness and low-power states that cause spikes during gameplay.',
      steps: [
        {
          title: 'Disable Power Saving',
          notes:
            'Device Manager → Network adapters → Wi-Fi adapter → Power Management → Uncheck power saving. Advanced tab → PSP (Power Save Polling) → Off.'
        },
        {
          title: 'Set Preferred Roaming to Lowest',
          notes:
            'Adapter advanced settings → Roaming Aggressiveness → Lowest to stop band hopping. Also set Preferred Band to 5 GHz.'
        },
        {
          title: 'Disable 802.11b/g Legacy Modes',
          notes:
            'Router wireless settings → Set mode to 802.11ax/ac only. Keeps airtime from legacy clients.'
        }
      ],
      notes: 'Pair with Ethernet for tournaments; use Wi-Fi only when cable is impossible.'
    }
  ],
  monitoring: [
    {
      title: 'Performance Overlay & Alerts',
      impact: ['Consistency'],
      difficulty: 'Easy',
      description:
        'Keep a lightweight overlay to alert you before FPS or latency dips reach gameplay.',
      steps: [
        {
          title: 'Enable MSI Afterburner RTSS Overlay',
          notes:
            'Add FPS, frametime, CPU/GPU usage, and RAM usage counters. Set frametime graph to visible.'
        },
        {
          title: 'Configure Audio Alerts',
          notes:
            'Use HWiNFO64 or OCCT to set temp alerts (e.g., GPU 80°C, CPU 85°C) that play audio notifications.'
        },
        {
          title: 'Log Sessions to CSV',
          notes:
            'RTSS → Setup → Enable framerate logging. Review logs weekly to catch creeping regressions.'
        }
      ],
      notes: 'Keep overlay under 1% GPU usage: disable extra graphs in competitive matches.'
    },
    {
      title: 'Scheduled Maintenance Loop',
      impact: ['Long-term Stability'],
      difficulty: 'Easy',
      description:
        'Automate cleanup tasks so tweaks stay effective over months.',
      steps: [
        {
          title: 'Create Task Scheduler Jobs',
          notes:
            'Schedule weekly disk cleanup (`cleanmgr /sagerun:11`), monthly `sfc /scannow`, and driver update checks.'
        },
        {
          title: 'Run Netsh Reset Snapshot',
          notes:
            'Monthly: `netsh int ip reset` and `netsh winsock reset`, then reboot if you notice increasing latency.'
        },
        {
          title: 'Back Up Custom Configs',
          notes:
            'Export registry tweaks (`reg export`) and router configs after each change to revert quickly.'
        }
      ],
      notes: 'Document tweaks in a changelog so you can undo anything that adds instability.'
    }
  ]
};

const quickWins = [
  'Close overlays from Discord/GeForce Experience when measuring frametimes.',
  'Wire controller / headset via USB instead of Bluetooth during competitive play.',
  'Use a 1 ms GtG monitor in overdrive mode that avoids inverse ghosts.',
  'Keep Ethernet cable under 50 m Cat6/Cat7 with shielded connectors.'
];

const tools = [
  { name: 'LatencyMon', purpose: 'Diagnose driver-level latency spikes.', url: 'https://resplendence.com/latencymon' },
  { name: 'RTSS', purpose: 'Frame limiter with frame-time logging.', url: 'https://www.guru3d.com/download/rtss-rivatuner-statistics-server/' },
  { name: 'NetSpot / Wi-Fi Analyzer', purpose: 'Visualize Wi-Fi channel congestion.', url: 'https://www.netspotapp.com/netspotpro-pc/' },
  { name: 'DNS Benchmark', purpose: 'Find the fastest DNS resolver in your region.', url: 'https://www.grc.com/dns/benchmark.htm' }
];

function Step({ id, checked, onToggle, title, notes }) {
  return (
    <li className="step-item" data-complete={checked}>
      <input
        className="step-checkbox"
        type="checkbox"
        id={id}
        checked={checked}
        onChange={() => onToggle(id)}
      />
      <label htmlFor={id}>
        <p className="step-title">{title}</p>
        {notes ? <p className="step-notes">{notes}</p> : null}
      </label>
    </li>
  );
}

export default function TweakDashboard() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [completed, setCompleted] = useState(() => new Set());

  const activeTweaks = useMemo(() => tweakMap[activeCategory] ?? [], [activeCategory]);

  const trackedCounts = useMemo(() => {
    const total = activeTweaks.reduce((sum, item) => sum + item.steps.length, 0);
    const completedCount = [...completed].filter((key) => key.startsWith(`${activeCategory}::`)).length;
    return { total, completed: completedCount };
  }, [activeTweaks, completed, activeCategory]);

  const toggleStep = (id) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="dashboard">
      <div className="layout-grid">
        <nav className="panel nav-menu" aria-label="Optimization categories">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className="nav-button"
                aria-current={isActive}
                onClick={() => setActiveCategory(category.id)}
              >
                <strong>{category.label}</strong>
                <small>{category.blurb}</small>
              </button>
            );
          })}
        </nav>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">{categories.find((c) => c.id === activeCategory)?.label}</h2>
              <p className="panel-subtitle">
                {categories.find((c) => c.id === activeCategory)?.blurb}
              </p>
            </div>
            <span className="panel-hint">
              {trackedCounts.completed}/{trackedCounts.total} steps tracked
            </span>
          </div>

          <div className="tweak-grid">
            {activeTweaks.map((tweak, tweakIndex) => (
              <article key={tweak.title} className="tweak-card">
                <header className="tweak-header">
                  <div>
                    <h3 className="tweak-title">{tweak.title}</h3>
                    <p className="tweak-description">{tweak.description}</p>
                  </div>
                  <div className="pill-group" aria-label="Impact tags">
                    {tweak.impact.map((tag) => (
                      <span key={tag} className="pill pill--accent">
                        {tag}
                      </span>
                    ))}
                    <span className="pill">{tweak.difficulty}</span>
                  </div>
                </header>

                <ul className="step-list">
                  {tweak.steps.map((step, stepIndex) => {
                    const stepId = `${activeCategory}::${tweakIndex}::${stepIndex}`;
                    return (
                      <Step
                        key={stepId}
                        id={stepId}
                        title={step.title}
                        notes={step.notes}
                        checked={completed.has(stepId)}
                        onToggle={toggleStep}
                      />
                    );
                  })}
                </ul>

                {tweak.notes ? (
                  <div className="highlight-box">
                    <strong>Pro Insight</strong>
                    <span>{tweak.notes}</span>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Quick Wins</h2>
            <p className="panel-subtitle">
              These micro-adjustments stack with the main tweaks to shave off additional delay.
            </p>
          </div>
        </div>
        <div className="tweak-grid">
          {quickWins.map((tip) => (
            <div key={tip} className="highlight-box">
              <strong>Tip</strong>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Toolkit</h2>
            <p className="panel-subtitle">
              Keep these utilities pinned for fast diagnostics when latency spikes or FPS dips return.
            </p>
          </div>
        </div>
        <div className="badge-row">
          {tools.map((tool) => (
            <a key={tool.name} className="badge" href={tool.url} target="_blank" rel="noreferrer">
              {tool.name} — {tool.purpose}
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>
          Need a clean slate? Run `sfc /scannow`, `DISM /Online /Cleanup-Image /RestoreHealth`, and flush caches
          before reapplying tweaks. Log every change in a text file to undo experiments quickly.
        </span>
        <strong>Stay wired, stay cool, and benchmark monthly.</strong>
      </footer>
    </div>
  );
}
