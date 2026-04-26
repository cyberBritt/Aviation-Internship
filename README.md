# Aviation Cybersecurity Threat Simulation Lab

![ISC2 CC](https://img.shields.io/badge/ISC2-Certified_in_Cybersecurity-0052cc?style=flat-square)
![Security+](https://img.shields.io/badge/CompTIA-Security%2B_In_Progress-e20a17?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.10%2B-3776ab?style=flat-square&logo=python)
![Splunk](https://img.shields.io/badge/Splunk-Free-ff5a00?style=flat-square)
![Ethical Research](https://img.shields.io/badge/Research-Simulation_Only-brightgreen?style=flat-square)

**Author:** Brittany Brinson | [@brittanyobrinson](https://linkedin.com/in/brittanyobrinson)  
**Program:** B.S. Cyber Intelligence and Security -- Embry-Riddle Aeronautical University (Prescott, AZ) -- Fall 2026  
**Background:** U.S. Army Veteran | Signal Support Systems Specialist | COMSEC Certified  

> **Live Interactive Project Brief:** [aviation-internship.vercel.app](https://aviation-internship.vercel.app)

---

## What Is This Project?

Every time a commercial plane flies over your house it is broadcasting its location, speed, altitude, and ID number over radio -- to anyone listening. No password. No encryption. No verification.

That was designed in the 1990s when cybersecurity was not a concern for aviation. This project is a simulation lab that demonstrates three real vulnerabilities in commercial aviation communication systems:

1. **Fake planes can be injected into air traffic radar** -- controllers cannot tell them from real aircraft using standard equipment
2. **Operational messages between planes and ground crews are sent in plain text** -- anyone with a $30 radio can read fuel levels, passenger counts, crew names, and maintenance instructions
3. **GPS signals can be manipulated** -- causing a plane's instruments to show the wrong position while the crew has no idea

All simulations are software-only. No real aircraft, radar systems, or radio signals were involved.

---

## The 15-Day Internship Challenge

This repo is the foundation for a 15-day hands-on cybersecurity simulation project designed for students and early-career professionals. Work through all 6 phases, publish your deliverables to GitHub, and share your findings on LinkedIn.

**[Start the 15-Day Project Brief](https://aviation-internship.vercel.app)**

---

## The Six Phases

### Phase 1 -- Lab Setup (Days 1-2)
Configure a Kali Linux virtual machine with all required aviation security tools including ADS-B decoders, packet analysis software, and Python libraries.

### Phase 2 -- ADS-B Spoofing Simulation (Days 3-6)
Generate fake aircraft position broadcasts and visualize them on a live radar map alongside real traffic. Inject a ghost aircraft with Squawk 7700 (emergency beacon) and document why ATC systems cannot distinguish it from real traffic.

### Phase 3 -- ACARS Security Analysis (Days 7-9)
Parse 50 simulated ACARS messages, scan for sensitive data exposure including fuel loads, crew PII, and security codes, then simulate a message injection attack targeting a plane's collision avoidance system.

### Phase 4 -- GPS Threat Modeling (Days 10-11)
Build a STRIDE threat model for aviation GPS dependency using OWASP Threat Dragon. Simulate 15 nautical miles of coordinate drift using matplotlib and document the real-world impact on approach safety.

### Phase 5 -- Splunk Detection (Days 12-13)
Ingest 200 simulated aviation threat events into Splunk Free. Write SPL detection queries for ADS-B altitude anomalies, suspicious ACARS keywords, and GPS accuracy degradation. Build a four-panel Aviation Threat Monitor dashboard.

### Phase 6 -- Documentation and LinkedIn (Days 14-15)
Write your GitHub README, build a 10-slide LinkedIn carousel documenting your findings, and publish your work publicly.

---

## Simulated Files Included

| File | Purpose | Phase |
|------|---------|-------|
| `adsb_spoof_sim.py` | Generates fake ADS-B aircraft position broadcasts | 2 |
| `flask_adsb_map.py` | Live radar map showing spoofed vs real traffic | 2 |
| `generate_acars_dataset.py` | Creates 50 realistic ACARS messages | 3 |
| `acars_parser.py` | Parses ACARS message dataset to CSV | 3 |
| `acars_sensitive_scan.py` | Flags sensitive data in ACARS messages | 3 |
| `gps_drift_sim.py` | Visualizes GPS spoofing coordinate drift | 4 |
| `generate_splunk_logs.py` | Creates 200 aviation threat events for Splunk | 5 |

---

## Tools Used

| Tool | What It Does |
|------|-------------|
| Kali Linux | Security-focused operating system with pre-installed tools |
| Python 3 | All simulation scripts |
| Flask + Leaflet.js | Live aircraft map web application |
| pyModeS | Decodes ADS-B aircraft broadcast messages |
| Wireshark | Network packet capture and analysis |
| Splunk Free | Log ingestion, SPL queries, and dashboards |
| matplotlib | GPS drift path visualization |
| OWASP Threat Dragon | STRIDE threat model diagrams |

---

## Key Findings

**Finding 1: ADS-B has no authentication.**  
Any device capable of transmitting on 1090 MHz can inject aircraft data that ground systems accept as legitimate. Multilateration can help detect spoofing but is not universally deployed.

**Finding 2: ACARS exposes critical operational data.**  
Fuel state, passenger counts, crew PII, maintenance schedules, and security codes are all transmitted in plain text on frequencies receivable by consumer hardware.

**Finding 3: GPS spoofing is detectable but not prevented at the protocol level.**  
Aviation currently depends on procedural mitigations. Cryptographic authentication of GPS signals exists through Galileo OSNMA but is not yet mandated for aviation use.

**Finding 4: Detection is achievable with existing tools.**  
Splunk SPL queries can flag all three threat types with simple threshold and keyword rules. A mature deployment would add behavioral baselines and cross-source correlation.

---

## Required Deliverables

When you complete the 15-day challenge, your public GitHub repo should include:

- [ ] All 6 phase folders populated with your work
- [ ] `README.md` with architecture diagram and methodology
- [ ] `adsb_analysis.md` -- Wireshark findings and ADS-B vulnerability writeup
- [ ] `acars_threat_analysis.md` -- Sensitive data exposure and injection scenario
- [ ] `gps_threat_model.png` -- STRIDE diagram with DREAD scoring table
- [ ] `gps_drift_plot.png` -- Visualized GPS spoofing coordinate shift
- [ ] `splunk_detections.md` -- 3 working SPL queries with screenshots
- [ ] `splunk_dashboard.pdf` -- Exported Aviation Threat Monitor dashboard
- [ ] LinkedIn carousel PDF in `/slides/`

---

## Ethical Research Notice

All simulations in this project are software-only. No RF signals were transmitted. No real ADS-B receivers, ACARS systems, GPS hardware, or aircraft were targeted or affected. All datasets are synthetically generated to mirror real protocol structures for educational analysis only. This project follows responsible disclosure principles.

---

## References

- ICAO Annex 10 Aeronautical Telecommunications
- FAA Advisory Circular AC 00-63 Use of Civil GNSS
- ARINC 823 ACARS Security Specification
- CISA Aviation Cybersecurity Resources
- pyModeS documentation: https://pypi.org/project/pyModeS/

---

*Questions or want to collaborate? Connect on LinkedIn:* [@brittanyobrinson](https://linkedin.com/in/brittanyobrinson)
