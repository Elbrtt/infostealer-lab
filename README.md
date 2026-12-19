# Infostealer Simulation Lab

A containerized lab designed to demonstrate the basic concepts behind how infostealer malware operates in a controlled environment.

This project simulates a simplified infostealer workflow, where multiple hosts collect and transmit simulated system information to a centralized listener. It is intended strictly for **educational and research purposes**. No real malware is involved, and the payload located at `payload/sample.py` is designed for simulation only.

## Requirements

Before running the lab, make sure you have:

- **Docker** — CLI or Docker Desktop
- **Git** — CLI or GitHub Desktop
- **Storage** — Approximately 400–700 MB of free space

## Getting Started

Follow these steps to set up and launch the lab:

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the repository root and start the containers:

   ```bash
   docker compose up -d
   ```

3. Once the containers are running, open the dashboard:

   **http://localhost:2112/**

The lab environment will start automatically through Docker Compose.

## Listener Dashboard

The centralized listener provides a dashboard for monitoring and viewing simulated information collected from the different hosts.

<img width="1483" height="834" alt="IS-lab" src="https://github.com/user-attachments/assets/5ddc4e63-7a44-4a24-bf93-6e44980edb76" />

## Lab Architecture

The environment consists of **four Docker containers**, representing three simulated hosts and one centralized listener.

Each host runs a different Linux environment, allowing the lab to demonstrate how the same simulation behaves across different distributions.

### Containers & Images

| Container | Base Image | Role |
|---|---|---|
| `listener` | Server image | Receives and displays collected information |
| `host-A` | Ubuntu | Simulated host |
| `host-B` | Debian Bookworm | Simulated host |
| `host-C` | Ubuntu | Simulated host |

The containers are configured through **three separate Docker configuration files** located in `/docker_file`. The overall environment and service orchestration are defined in `compose.yaml`.

<img width="1110" height="691" alt="image" src="https://github.com/user-attachments/assets/9addde4b-3621-4185-8fb0-5e71b56c17bc" />

## Technology Stack

- **Python 3.12** — Simulation scripts and backend logic
- **Docker & Docker Compose** — Containerization and lab orchestration
- **HTML** — Dashboard structure
- **CSS** — Dashboard styling
- **JavaScript** — Dashboard interactivity

---

*This project is intended for isolated lab environments and educational demonstrations only. Do not deploy the simulation against systems or networks without authorization.*
