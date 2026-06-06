# Domestic Violence (DV) Covert Evidence Vault Workflow

This document outlines the end-to-end workflow and technical lifecycle of the DV Covert Evidence Vault module.

## 1. Entry & Coercion Mitigation Workflow

The web application operates in stealth mode, designed to look like a standard website feature until specific triggers are met.

- **The Trigger:** The user clicks an "Other Features" button or link, revealing a covert 4-digit keypad.
- **PIN Entry & Routing:**
  - **Safe PIN (e.g., 1234):** Routes the user to the **True Vault** (GATHERING_EVIDENCE state).
  - **Distress PIN:** Routes the user to a **Dummy Vault** filled with decoy files, while silently triggering an **ACTIVE_SOS** in the background.

## 2. Core Operational States

The FastAPI backend and client strictly govern the session state for data security and event triggers:

### A. DORMANT
- **Description:** The website functions normally as a public facade.
- **Background Actions:** A background script (Web Frontend) listens for specific panic keyboard shortcuts and sends cryptographic heartbeats to the backend.

### B. GATHERING_EVIDENCE
- **Description:** Manual trigger inside the True Vault.
- **Actions:** 
  - Victim captures multimodal evidence (photos, audio) silently.
  - **Offline-First Caching:** Data is encrypted and written immediately to local browser storage (e.g., IndexedDB).
  - **Cloud Sync:** A background worker polls for network connectivity. Upon detection, a batch-sync process pushes blobs to a heavily restricted Firebase Storage bucket and drops local caches once verified.

### C. VERIFYING
- **Description:** Forced unlock mitigation phase.
- **Actions:** Prompts for a PIN. It accepts either the Safe PIN (returns to Vault) or Distress PIN (triggers SOS).

### D. ACTIVE_SOS
- **Description:** Emergency event triggered.
- **Triggers:** Distress PIN entered, Decoy Settings changed, Panic Shortcut (specific keyboard combination), or Dead Man's Switch (missed heartbeats).
- **Actions:**
  - **Silent Recording:** Starts recording audio chunks invisibly.
  - **Automated Dispatch:** Triggers silent Twilio SMS alerts with live tracking to emergency contacts.
  - **AI Processing:** Gemini API generates human-readable threat summaries from audio transcripts for first responders.

## 3. Defense Mechanisms & Failsafes

- **Panic Shortcut:** Pressing a specific keyboard combination silently starts recording and forces an ACTIVE_SOS.
- **Dead Man's Switch:** If the browser window is forcefully closed or internet is disconnected, a missed server heartbeat (TTL expiration) triggers a cron job that executes the ACTIVE_SOS notification logic.
- **Burn Protocol:** If forced to change the PIN in the True Vault, entering the Distress PIN visually empties the local vault (clearing the local browser storage) to securely eliminate evidence footprints, while alerting authorities.
- **Decoy Settings Trap:** Navigating to Settings in the Dummy Vault to change the PIN flashes a fake success message and triggers a Level 10 SOS.
