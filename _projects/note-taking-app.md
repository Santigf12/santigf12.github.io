---
title: "Note Taking App"
excerpt: "React + Netlify front-end with Google Sign-In and a serverless AWS DynamoDB backend for fast, personal note capture."
layout: single
author_profile: true
classes: wide
toc: true
toc_sticky: true
read_time: true
date: 2023-03-01
last_modified_at: 2025-10-26
tags: [React, TypeScript, AWS, DynamoDB, Auth, Serverless, Netlify]
header:
  overlay_image: /assets/images/projects/notes-hero.jpg     # replace
  overlay_filter: 0.3
  caption: "Lightweight serverless notes with Google auth"
teaser: /assets/images/projects/notes-teaser.jpg            # replace
---

## Overview

A fast, low-friction note app: **React** front-end deployed on **Netlify**, **Google Sign-In** for auth, and a **serverless backend** (AWS API Gateway + Lambda + DynamoDB). Notes are stored per-user with optimistic UI updates and offline-first caching.

---

## Architecture at a Glance

- **Frontend:** React + TypeScript, React Router, lightweight state hooks  
- **Backend:** API Gateway → Lambda (Node.js) → DynamoDB (single-table design)  
- **Auth:** Google Identity; ID token verified in Lambda  
- **CI/CD:** Netlify build & preview deploys on PRs
