# SDI-style Work-Style Snapshot

A single-file questionnaire (`index.html`) with a Blue / Red / Green work-style result and an optional lead form.
This is a simple SDI-inspired set of questions for self-reflection. For the full SDI assessment, contact Leadership Resources Malaysia.

## Send responses to Google Sheets
1. Create a sheet with headers: Timestamp, First name, Email, Company, Primary style, Secondary style, Blue score, Red score, Green score, Hardest to work with.
2. Paste `apps-script/Code.gs` into Extensions > Apps Script.
3. Deploy > New deployment > Web app (Execute as: Me, Access: Anyone). Copy the **/exec** URL.
4. Set `CONFIG.WEBHOOK_URL` at the top of the script in `index.html`.

## Host it
Open `index.html` directly, or host on any static site (GitHub Pages, Netlify, your own server).
