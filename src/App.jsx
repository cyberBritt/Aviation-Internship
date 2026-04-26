import { useState } from "react";

const phases = [
  {
    id: 1,
    title: "Phase 1: Lab Environment Setup",
    icon: "🖥️",
    duration: "Days 1-2",
    tag: "FOUNDATION",
    color: "#00d4ff",
    tasks: [
      {
        step: "1.1",
        title: "VM Configuration",
        detail: "Install Kali Linux 2024.x in VirtualBox or VMware. Allocate at minimum 4GB RAM, 2 CPU cores, and 60GB storage. Enable network adapter in NAT mode for internet access during tool installation, then switch to Host-Only for isolated lab traffic during simulations.",
        tools: ["VirtualBox or VMware Workstation Player (free)", "Kali Linux ISO (kali.org)"],
        record: "Screenshot of VM specs page and Kali desktop with system info open (neofetch command output)."
      },
      {
        step: "1.2",
        title: "Install Core Aviation Security Tools",
        detail: "Run the following in Kali terminal: sudo apt update && sudo apt install -y dump1090-fa gr-air-modes python3-pip wireshark tshark. Then install Python libraries: pip3 install pyModeS scapy flask flask-socketio pandas matplotlib.",
        tools: ["dump1090-fa (ADS-B decoder)", "pyModeS (Python ADS-B parser)", "Scapy (packet crafting)", "Wireshark + tshark"],
        record: "Terminal screenshot showing all tools installed successfully with version numbers visible."
      },
      {
        step: "1.3",
        title: "Clone Project Repository Structure",
        detail: "Create your GitHub repo named aviation-cyber-lab. Initialize with a README.md. Create folders: /adsb-spoof-sim, /acars-analyzer, /gps-threat-model, /forensics-logs, /docs, /slides. Push initial structure with git init, git add ., git commit -m 'Initial project scaffold', git push.",
        tools: ["Git", "GitHub account"],
        record: "Screenshot of your GitHub repo showing the folder structure and first commit."
      }
    ]
  },
  {
    id: 2,
    title: "Phase 2: ADS-B Spoofing Simulation",
    icon: "✈️",
    duration: "Days 3-6",
    tag: "CORE SIM",
    color: "#ff6b35",
    tasks: [
      {
        step: "2.1",
        title: "Understand ADS-B Message Structure",
        detail: "ADS-B (Automatic Dependent Surveillance-Broadcast) is an unencrypted, unauthenticated protocol aircraft use to broadcast position, altitude, speed, and ICAO identifier. Study DF17 message format. Use the simulated_adsb_feed.py file provided in this project to decode real-world-format messages without RF hardware.",
        tools: ["pyModeS library", "Simulated data files (provided)"],
        record: "Terminal output showing decoded ADS-B fields: ICAO, latitude, longitude, altitude, callsign."
      },
      {
        step: "2.2",
        title: "Run the ADS-B Ghost Aircraft Injector",
        detail: "Use the provided adsb_spoof_sim.py script. This script generates fake aircraft position broadcasts and logs them as if received by a ground station. Run: python3 adsb_spoof_sim.py --callsign GHOST01 --lat 34.6548 --lon -112.4685 --altitude 35000 --speed 480 --squawk 7700. The squawk 7700 code simulates an emergency beacon, which is a known spoofing attack vector against ATC.",
        tools: ["adsb_spoof_sim.py (provided)", "Python 3", "pyModeS"],
        record: "Screenshot of terminal output showing fake aircraft data being generated. Screenshot of Flask web map showing ghost aircraft plotted."
      },
      {
        step: "2.3",
        title: "Build the ADS-B Traffic Visualizer (Flask App)",
        detail: "Deploy the included flask_adsb_map.py web application. Run: python3 flask_adsb_map.py, then open http://localhost:5000 in your browser. The app reads from adsb_log.json and plots aircraft on a Leaflet.js map. Inject your spoofed aircraft into the log file and watch it appear on the live map. Document how a real ATC operator would have no way to distinguish the ghost from real traffic.",
        tools: ["Flask", "flask_adsb_map.py (provided)", "Leaflet.js (bundled in app)"],
        record: "Browser screenshot of the map showing both legitimate and spoofed aircraft. Note GHOST01 position near Prescott, AZ."
      },
      {
        step: "2.4",
        title: "Capture and Analyze with Wireshark",
        detail: "Use the provided adsb_capture.pcapng file (simulated UDP packets carrying ADS-B data). Open in Wireshark, filter by udp.port == 30003. Export the packet list as CSV. Write a brief analysis: which fields are unencrypted, what an attacker could forge, and what defenses (MLAT, signal fingerprinting) exist. Save analysis as /forensics-logs/adsb_analysis.md.",
        tools: ["Wireshark", "adsb_capture.pcapng (provided)"],
        record: "Wireshark screenshot with filter applied. Exported CSV. Written analysis markdown file committed to GitHub."
      }
    ]
  },
  {
    id: 3,
    title: "Phase 3: ACARS Message Security Analysis",
    icon: "📡",
    duration: "Days 7-9",
    tag: "PROTOCOL ANALYSIS",
    color: "#a855f7",
    tasks: [
      {
        step: "3.1",
        title: "Parse Simulated ACARS Messages",
        detail: "ACARS (Aircraft Communications Addressing and Reporting System) transmits operational data between aircraft and ground in plaintext. Use the provided acars_messages.json dataset (50 simulated messages) and acars_parser.py to extract: message label, aircraft registration, flight ID, and payload. Run: python3 acars_parser.py --input acars_messages.json --output acars_parsed.csv.",
        tools: ["acars_parser.py (provided)", "acars_messages.json (provided)", "Python 3", "pandas"],
        record: "Terminal showing parser output. CSV file committed to /forensics-logs/."
      },
      {
        step: "3.2",
        title: "Identify Sensitive Data Exposure",
        detail: "Open acars_parsed.csv in any spreadsheet viewer or run: python3 acars_sensitive_scan.py. The script flags messages containing: fuel load figures, passenger counts, maintenance codes, and crew identifiers. These data points represent operational security risks if intercepted by a threat actor performing pre-attack reconnaissance on a specific flight. Document 5 message examples with annotations explaining the risk of each.",
        tools: ["acars_sensitive_scan.py (provided)", "LibreOffice Calc or pandas"],
        record: "Annotated screenshot of flagged messages. Markdown analysis file in /docs/acars_threat_analysis.md."
      },
      {
        step: "3.3",
        title: "Simulate a Message Injection Attack Scenario",
        detail: "Using acars_inject_sim.py, craft a fake ACARS message that mimics a maintenance instruction. The script injects the message into the log and generates a diff showing the original vs tampered log. Run: python3 acars_inject_sim.py --flight UAL123 --payload 'MAINT: DISABLE TCAS TEST MODE'. Document why this is a realistic threat: ACARS lacks authentication, so ground systems historically trusted all received messages.",
        tools: ["acars_inject_sim.py (provided)"],
        record: "Side-by-side terminal diff screenshot. Note: this is purely simulated log manipulation, no RF transmission."
      }
    ]
  },
  {
    id: 4,
    title: "Phase 4: GPS Jamming Threat Model",
    icon: "🛰️",
    duration: "Days 10-11",
    tag: "THREAT MODELING",
    color: "#22c55e",
    tasks: [
      {
        step: "4.1",
        title: "Build a STRIDE Threat Model for Aviation GPS",
        detail: "Using the STRIDE framework (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege), create a structured threat model for aviation GPS dependency. Use OWASP Threat Dragon (free tool) or draw the data flow diagram manually. GPS affects: navigation, ADS-B position source, TCAS timing, and ground proximity warning. Model each attack surface.",
        tools: ["OWASP Threat Dragon (threatdragon.com, free)", "Or draw.io for manual DFD"],
        record: "Exported threat model diagram saved to /docs/gps_threat_model.png. Table of threats with DREAD scores in a markdown file."
      },
      {
        step: "4.2",
        title: "Simulate GPS Coordinate Drift",
        detail: "Run gps_drift_sim.py which generates a CSV of GPS coordinates for a simulated flight path, then introduces progressive spoofed drift (the aircraft believes it is 15nm off true position). Plot both the true path and spoofed path using matplotlib. Run: python3 gps_drift_sim.py --route KPRC-KPHX --drift 15 --output gps_drift_plot.png. The output visualizes how a spoofed GPS signal could guide an aircraft into terrain or restricted airspace.",
        tools: ["gps_drift_sim.py (provided)", "matplotlib", "pandas"],
        record: "gps_drift_plot.png saved to /docs/. Terminal output showing coordinate deltas at each waypoint."
      }
    ]
  },
  {
    id: 5,
    title: "Phase 5: Forensics Log Analysis with Splunk",
    icon: "🔍",
    duration: "Days 12-13",
    tag: "DFIR",
    color: "#f59e0b",
    tasks: [
      {
        step: "5.1",
        title: "Ingest Aviation Threat Logs into Splunk Free",
        detail: "Install Splunk Free (splunk.com/download). Import the provided aviation_threat_logs.json into a new index called 'aviation'. This log set contains 200 simulated events: ADS-B anomalies, ACARS injection attempts, GPS signal degradation alerts, and normal baseline traffic. Run the provided SPL queries to detect anomalies.",
        tools: ["Splunk Free (local install)", "aviation_threat_logs.json (provided)"],
        record: "Splunk dashboard screenshot showing event count by source type and timeline."
      },
      {
        step: "5.2",
        title: "Write Detection SPL Queries",
        detail: "Write and run the following Splunk queries. Query 1: index=aviation sourcetype=adsb | where altitude_delta > 5000 | table time, callsign, altitude_delta (detects rapid altitude spoofing). Query 2: index=aviation sourcetype=acars | search payload=*MAINT* OR payload=*DISABLE* | table time, flight_id, payload (detects suspicious ACARS commands). Query 3: index=aviation sourcetype=gps | stats avg(accuracy_meters) by hour | where avg(accuracy_meters) > 50 (detects GPS degradation). Save queries as /docs/splunk_detections.md.",
        tools: ["Splunk Free"],
        record: "Screenshots of each query result in Splunk. Export results as CSV and commit to /forensics-logs/."
      },
      {
        step: "5.3",
        title: "Build a Splunk Dashboard",
        detail: "Create a Splunk dashboard named 'Aviation Threat Monitor' with 4 panels: (1) ADS-B event timeline, (2) ACARS anomaly table, (3) GPS accuracy over time line chart, (4) threat count by category pie chart. Export the dashboard as a PDF and save to /docs/splunk_dashboard.pdf.",
        tools: ["Splunk Free"],
        record: "Full dashboard screenshot. PDF export committed to repo."
      }
    ]
  },
  {
    id: 6,
    title: "Phase 6: GitHub Documentation and LinkedIn Slides",
    icon: "📄",
    duration: "Days 14-15",
    tag: "DELIVERABLES",
    color: "#06b6d4",
    tasks: [
      {
        step: "6.1",
        title: "Write the GitHub README",
        detail: "Your README.md must include: Project title and badge (ISC2 CC, Sec+), Problem statement (why aviation cybersecurity matters, reference FAA and CISA advisories), Architecture diagram (draw.io export), Tools used with brief descriptions, Simulation methodology (ethical note: all simulated, no RF transmission), Key findings from each phase, Lessons learned and real-world mitigation recommendations, and Your contact/LinkedIn link.",
        tools: ["Markdown", "draw.io (diagrams.net, free)", "Shields.io for badges"],
        record: "Final README.md rendered on GitHub repo public page. Screenshot of repo front page."
      },
      {
        step: "6.2",
        title: "Create LinkedIn Carousel Slides",
        detail: "Build a 10-slide carousel using Canva (free) or PowerPoint. Slide 1: Hook ('I simulated ADS-B spoofing. Here is what I found.'). Slides 2-4: ADS-B threat with your Wireshark + Flask map screenshots. Slides 5-6: ACARS plaintext risk with your flagged message screenshots. Slide 7: GPS drift plot. Slide 8: Splunk dashboard. Slide 9: Key takeaways (3 mitigations). Slide 10: Call to action (link to GitHub, open to internship/federal roles). Export as PDF for LinkedIn native carousel post.",
        tools: ["Canva (free)", "Your screenshots from all prior phases"],
        record: "PDF carousel file saved to /slides/. At least 1 LinkedIn draft post caption written and saved to /docs/linkedin_post.md."
      }
    ]
  }
];

const simFiles = [
  { name: "adsb_spoof_sim.py", desc: "Generates fake ADS-B position broadcasts and logs them to JSON", phase: "Phase 2" },
  { name: "flask_adsb_map.py", desc: "Flask web app that plots ADS-B traffic (real + spoofed) on a Leaflet map", phase: "Phase 2" },
  { name: "adsb_capture.pcapng", desc: "Simulated Wireshark capture of UDP ADS-B packets for analysis", phase: "Phase 2" },
  { name: "acars_messages.json", desc: "50 simulated ACARS messages with plaintext operational data", phase: "Phase 3" },
  { name: "acars_parser.py", desc: "Parses ACARS JSON dataset and exports structured CSV", phase: "Phase 3" },
  { name: "acars_sensitive_scan.py", desc: "Flags ACARS messages containing sensitive operational data", phase: "Phase 3" },
  { name: "acars_inject_sim.py", desc: "Simulates a message injection by tampering with log entries", phase: "Phase 3" },
  { name: "gps_drift_sim.py", desc: "Generates a flight path then introduces GPS spoofing drift and plots both", phase: "Phase 4" },
  { name: "aviation_threat_logs.json", desc: "200 simulated security events for Splunk ingestion and SPL query practice", phase: "Phase 5" },
];

const deliverables = [
  "Public GitHub repo with all 6 phase folders populated",
  "README.md with architecture diagram and methodology",
  "adsb_analysis.md: Wireshark findings + ADS-B vulnerability writeup",
  "acars_threat_analysis.md: Sensitive data exposure + injection scenario",
  "gps_threat_model.png + DREAD scoring table",
  "gps_drift_plot.png: Visualized GPS spoofing coordinate shift",
  "splunk_detections.md: 3 working SPL queries with result screenshots",
  "splunk_dashboard.pdf: Exported Aviation Threat Monitor dashboard",
  "LinkedIn carousel PDF (10 slides) in /slides/",
  "linkedin_post.md: Draft caption for carousel post",
];

export default function App() {
  const [activePhase, setActivePhase] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  return (
    <div style={{
      background: "#0f1624",
      minHeight: "100vh",
      fontFamily: "'Courier New', 'Lucida Console', monospace",
      color: "#c8d8e8",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0d1829 0%, #0a1628 50%, #060d1a 100%)",
        borderBottom: "1px solid #1e3a5f",
        padding: "40px 32px 32px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(0,212,255,0.05) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(255,107,53,0.04) 0%, transparent 50%)",
          pointerEvents: "none"
        }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ color: "#00d4ff", fontSize: 9, letterSpacing: 4, fontWeight: "bold" }}>CYBERSECURITY PROJECTS // AVIATION</span>
          </div>
          <h1 style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "bold",
            color: "#ffffff",
            margin: "0 0 8px",
            lineHeight: 1.1,
            letterSpacing: "-0.5px",
          }}>
            Aviation Cybersecurity<br />
            <span style={{ color: "#00d4ff" }}>Threat Simulation Lab</span>
          </h1>
          <p style={{ color: "#b8d0e4", fontSize: 11, margin: "12px auto 0", maxWidth: 600, lineHeight: 1.7, textAlign: "center" }}>
            A 15-day hands-on internship project covering ADS-B spoofing, ACARS security, GPS jamming threat modeling, and digital forensics. All simulation. No RF hardware required. All deliverables published to GitHub.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap", justifyContent: "center" }}>
            {["ISC2 CC", "Security+", "Kali Linux", "Python", "Splunk", "Wireshark"].map(b => (
              <span key={b} style={{
                background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)",
                color: "#00d4ff", fontSize: 13, padding: "4px 10px", borderRadius: 3, letterSpacing: 2,
              }}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Overview */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 0" }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#7aaac8", marginBottom: 16 }}>PROJECT PHASES // 15 DAYS</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32, justifyContent: "center" }}>
          {phases.map(p => (
            <button
              key={p.id}
              onClick={() => setActivePhase(activePhase === p.id ? null : p.id)}
              style={{
                background: activePhase === p.id ? `rgba(${p.color === "#00d4ff" ? "0,212,255" : p.color === "#ff6b35" ? "255,107,53" : p.color === "#a855f7" ? "168,85,247" : p.color === "#22c55e" ? "34,197,94" : p.color === "#f59e0b" ? "245,158,11" : "6,182,212"},0.15)` : "rgba(255,255,255,0.03)",
                border: `1px solid ${activePhase === p.id ? p.color : "#1e3a5f"}`,
                color: activePhase === p.id ? p.color : "#b8d0e4",
                padding: "8px 14px",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 14,
                letterSpacing: 1,
                transition: "all 0.2s",
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: "bold", marginBottom: 2 }}>{p.icon} Phase {p.id}</div>
              <div style={{ fontSize: 15, opacity: 0.7 }}>{p.duration}</div>
            </button>
          ))}
        </div>

        {/* Phase Detail */}
        {phases.map(p => activePhase === p.id && (
          <div key={p.id} style={{
            background: "rgba(255,255,255,0.02)",
            border: `1px solid ${p.color}33`,
            borderRadius: 8,
            marginBottom: 32,
            overflow: "hidden",
          }}>
            <div style={{
              background: `linear-gradient(90deg, ${p.color}15 0%, transparent 100%)`,
              padding: "20px 24px",
              borderBottom: `1px solid ${p.color}22`,
              display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8,
            }}>
              <div>
                <span style={{ color: p.color, fontSize: 15, letterSpacing: 3, fontWeight: "bold" }}>{p.tag}</span>
                <h2 style={{ color: "#fff", margin: "4px 0 0", fontSize: 18 }}>{p.icon} {p.title}</h2>
              </div>
              <span style={{ color: p.color, fontSize: 14, background: `${p.color}15`, border: `1px solid ${p.color}44`, padding: "4px 12px", borderRadius: 3 }}>{p.duration}</span>
            </div>

            <div style={{ padding: "20px 24px" }}>
              {p.tasks.map((task, ti) => (
                <div key={ti} style={{
                  marginBottom: 16,
                  border: "1px solid #1e3a5f",
                  borderRadius: 6,
                  overflow: "hidden",
                }}>
                  <button
                    onClick={() => setActiveTask(activeTask === `${p.id}-${ti}` ? null : `${p.id}-${ti}`)}
                    style={{
                      width: "100%", textAlign: "center", background: activeTask === `${p.id}-${ti}` ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.01)",
                      border: "none", color: "#c8d8e8", padding: "14px 18px", cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                    }}
                  >
                    <span style={{ fontSize: 13 }}>
                      <span style={{ color: p.color, fontWeight: "bold", marginRight: 10 }}>STEP {task.step}</span>
                      {task.title}
                    </span>
                    <span style={{ color: "#7aaac8", fontSize: 16 }}>{activeTask === `${p.id}-${ti}` ? "▲" : "▼"}</span>
                  </button>

                  {activeTask === `${p.id}-${ti}` && (
                    <div style={{ padding: "16px 18px", background: "rgba(0,0,0,0.2)", borderTop: "1px solid #1e3a5f" }}>
                      <p style={{ color: "#d4e8f5", fontSize: 15, lineHeight: 1.8, margin: "0 0 16px" }}>{task.detail}</p>

                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 15, letterSpacing: 3, color: "#7aaac8", marginBottom: 8 }}>TOOLS NEEDED</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {task.tools.map((t, i) => (
                            <span key={i} style={{
                              background: "rgba(255,255,255,0.04)", border: "1px solid #2a4a6a",
                              color: "#7ab5cc", fontSize: 13, padding: "3px 10px", borderRadius: 3,
                            }}>{t}</span>
                          ))}
                        </div>
                      </div>

                      <div style={{ background: `${p.color}08`, border: `1px solid ${p.color}33`, borderRadius: 4, padding: "10px 14px" }}>
                        <div style={{ fontSize: 15, letterSpacing: 3, color: p.color, marginBottom: 6 }}>RECORD / DOCUMENT</div>
                        <p style={{ color: "#d4e8f5", fontSize: 14, margin: 0, lineHeight: 1.7 }}>{task.record}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Sim Files Section */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 13, letterSpacing: 4, color: "#7aaac8", marginBottom: 16 }}>SIMULATED FILES PROVIDED</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
            {simFiles.map((f, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid #1e3a5f",
                borderRadius: 6, padding: "12px 14px",
              }}>
                <div style={{ color: "#00d4ff", fontSize: 14, fontWeight: "bold", marginBottom: 4 }}>{f.name}</div>
                <div style={{ color: "#b8d0e4", fontSize: 13, lineHeight: 1.6, marginBottom: 8 }}>{f.desc}</div>
                <span style={{ color: "#7aaac8", fontSize: 15, letterSpacing: 2 }}>{f.phase}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 13, letterSpacing: 4, color: "#7aaac8", marginBottom: 16 }}>REQUIRED GITHUB DELIVERABLES</div>
          <div style={{
            background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.2)",
            borderRadius: 8, padding: "20px 24px",
          }}>
            {deliverables.map((d, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 12, padding: "8px 0",
                borderBottom: i < deliverables.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}>
                <span style={{ color: "#00d4ff", fontSize: 14, flexShrink: 0, marginTop: 1 }}>
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <span style={{ color: "#d4e8f5", fontSize: 14, lineHeight: 1.7 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ethical Note */}
        <div style={{
          background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.3)",
          borderRadius: 6, padding: "16px 20px", marginBottom: 40,
        }}>
          <div style={{ fontSize: 15, letterSpacing: 3, color: "#f59e0b", marginBottom: 8 }}>ETHICAL RESEARCH NOTICE</div>
          <p style={{ color: "#d4e8f5", fontSize: 14, margin: 0, lineHeight: 1.8 }}>
            All simulations in this project are software-only. No RF signals are transmitted. No real ADS-B, ACARS, or GPS receivers are targeted. All data sets are synthetically generated to mimic real protocol structures for educational analysis only. This project follows responsible disclosure principles. Include this notice in your GitHub README.
          </p>
        </div>
      </div>
    </div>
  );
}
