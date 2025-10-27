---
title: "Home Lab Infrastructure with TrueNAS"
excerpt: "Resilient, secure, and automated homelab: ZFS (RAIDZ1 + mirrored SSD vdev), Traefik TLS, Tailscale mesh, VLAN-segmented network, apps like Immich/OpenProject/Jellyfin, Pi-hole VM, MySQL databases, proactive SMART/scrubs, and automated backups."
layout: single
author_profile: true
classes: wide
toc: true
toc_sticky: true
read_time: true
date: 2024-08-01
last_modified_at: 2025-10-26
tags: [TrueNAS, ZFS, Traefik, Tailscale, Jellyfin, Immich, OpenProject, Pi-hole, UniFi, VLAN, MySQL, Home Lab, DevOps]
header:
  overlay_image: /assets/images/homelab-rack-hero.jpg   # replace with your image
  overlay_filter: 0.3
  caption: "TrueNAS-based homelab with VLAN segmentation and TLS everywhere"
teaser: /assets/images/homelab-teaser.jpg               # replace with your image
---

**Project Date:** August 2024 – Present

## Overview

I built and operate a TrueNAS-backed homelab to host personal and research tooling with production-style reliability: **ZFS RAIDZ1** array for bulk media, a **mirrored SSD vdev** for low-latency apps, **Traefik** for HTTPS and routing, **Tailscale** for private mesh access, and **UniFi** for VLAN-segmented networking. The stack runs **Immich**, **OpenProject**, **Jellyfin**, a **Pi-hole VM**, and multiple **MySQL** databases, with **email alerts**, **scheduled SMART tests**, **ZFS scrubs**, and **automated backups**.

---

## Architecture at a Glance

- **Storage:**  
  - Array: **4× 18 TB Seagate IronWolf Pro** (RAIDZ1) ≈ 54 TB usable (pre-overhead)  
  - Apps/fast storage: **SSD mirror vdev** (metadata-heavy apps, DBs, logs)
- **Compute & Orchestration:** Containers + one **Pi-hole VM**
- **Ingress & Certificates:** **Traefik** with Let’s Encrypt (DNS/HTTP challenges), HSTS, and TLS 1.2/1.3
- **Private Mesh:** **Tailscale** for internal access; **VPS** joined to Tailscale for selective external exposure/reverse-proxy
- **Network:** **UniFi** backbone with **VLANs** (Default/Servers/IoT/Guests/Media), inter-VLAN rules (least-privilege)
- **Monitoring & Alerts:** System email, SMART, ZFS events; (optional) Grafana/Loki/Prometheus
- **Data Protection:** SMART short/long tests, monthly **ZFS scrubs**, **snapshots + off-box backups**

```mermaid
flowchart LR
  Internet-->Traefik[Traefik Reverse Proxy]
  Traefik--TLS-->Apps[Containers on TrueNAS]
  VPS[VPS (Tailscale Node)]<-->Tailscale[Tailscale Mesh]<-->TrueNAS
  UniFi[UniFi Gateway + Switches]---|VLANs| TrueNAS
  subgraph ZFS
    A[RAIDZ1: 4×18TB]:::disk
    B[SSD Mirror vdev]:::disk
  end
  TrueNAS---A
  TrueNAS---B
  classDef disk fill:#f0f0f0,stroke:#aaa
