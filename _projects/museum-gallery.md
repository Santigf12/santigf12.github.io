---
title: "Museum Gallery"
excerpt: "Python + MySQL app to catalog and browse 50+ artworks with role-based admin, image processing, and search."
layout: single
author_profile: true
classes: wide
toc: true
toc_sticky: true
read_time: true
date: 2022-10-01
last_modified_at: 2025-10-26
tags: [Python, Flask, MySQL, SQL, Auth, REST, Web]
header:
  overlay_image: /assets/images/projects/museum-hero.jpg   # replace
  overlay_filter: 0.3
  caption: "Artwork catalog and gallery views"
teaser: /assets/images/projects/museum-teaser.jpg          # replace
---

## Overview

A Flask + MySQL web app for managing a small museum’s collection: ingest metadata and images, apply basic image pipelines (resize/thumbnail), and publish a searchable public gallery. Admins can bulk-import from CSV, edit records inline, and moderate visibility.

---

## Architecture at a Glance

- **Frontend:** Jinja templates + vanilla JS (lightweight, fast)  
- **Backend:** Flask REST endpoints (Flask-Login, WTForms)  
- **Database:** MySQL (InnoDB) with indexes on `artist`, `period`, `medium`, `year`  
- **Storage:** Images on disk with hashed paths; thumbnails generated on upload  
- **Auth:** Role-based (admin, curator, viewer)
