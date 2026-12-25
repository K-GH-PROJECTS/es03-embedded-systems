# ES03 Embedded Systems – Classroom Record Automation

Standalone add-on files for the **ES03 Embedded Systems** repository (`https://github.com/K-GH-PROJECTS/es03-embedded-systems`). These files can be uploaded directly to the repository root **without modifying any existing files**.

## Included Files
- `classroom-automation.html` – Standalone GitHub Pages webpage documenting the automation workflow with quick links to the repository, course website, and CO-PO assessment dashboard.
- `ES03_Classroom_Automation.gs` – Complete Google Apps Script for Attendance (75% threshold), Marks (/60), and Exit-Ticket Reflection Summaries (Gemini AI + rule-based fallback).
- `README_Classroom_Automation.md` – Setup and upload instructions (this file).

## Quick Links
- **GitHub Repository:** https://github.com/K-GH-PROJECTS/es03-embedded-systems
- **Course Website:** https://k-gh-projects.github.io/es03-embedded-systems/
- **Assessment Page (CO-PO Dashboard):** https://k-gh-projects.github.io/es03-embedded-systems/co-po-dashboard.html
- **Live Automation Page (after upload):** https://k-gh-projects.github.io/es03-embedded-systems/classroom-automation.html

## How to Upload to GitHub (Without Changing Existing Files)
1. Open the repository: https://github.com/K-GH-PROJECTS/es03-embedded-systems
2. Click **Add file → Upload files**.
3. Upload `classroom-automation.html`, `ES03_Classroom_Automation.gs`, and `README_Classroom_Automation.md` to the root folder.
4. Click **Commit changes**.
5. Once GitHub Pages rebuilds, the new page will be live at `https://k-gh-projects.github.io/es03-embedded-systems/classroom-automation.html`.

## Data & Security Notice
- Uses **dummy student records only** (`ES03-001` through `ES03-012`).
- **Never commit your `GEMINI_API_KEY`** to this repository; store it strictly inside **Apps Script → Project Settings → Script Properties**.
