const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    color-scheme: dark;
    --bg: #070a13;
    --surface: rgba(18, 2, 46, 0.92);
    --surface-strong: #0d101b;
    --surface-soft: #090c15;
    --surface-muted: #11172d;
    --border-accent: rgba(138, 33, 183, 0.2);
    --border-accent-strong: rgba(138, 33, 183, 0.28);
    --accent: #8a21b7;
    --accent-soft: #7a2cb5;
    --accent-strong: #641368;
    --text-main: #f4eeff;
    --text-muted: #cfc3f5;
    --text-secondary: #d8c8ff;
    --text-faint: #8e8ab2;
    --input-bg: #090a16;
    --input-border: rgba(138, 33, 183, 0.2);
    --button-text: #ffffff;
    --footer-bg: #060912;
    --shadow-glow: 0 0 22px rgba(106, 58, 176, 0.18);
  }

  body[data-theme='light'] {
    color-scheme: light;
    --bg: #f8f6ff;
    --surface: #ffffff;
    --surface-strong: #f5f2ff;
    --surface-soft: #fbf8ff;
    --surface-muted: #eceaf7;
    --border-accent: rgba(138, 33, 183, 0.18);
    --border-accent-strong: rgba(138, 33, 183, 0.24);
    --accent: #7f5ec9;
    --accent-soft: #c5b1ff;
    --accent-strong: #8a4ef2;
    --text-main: #221f36;
    --text-muted: #6f6a86;
    --text-secondary: #564f7a;
    --text-faint: #8a84a9;
    --input-bg: #ffffff;
    --input-border: rgba(138, 33, 183, 0.18);
    --button-text: #241e3c;
    --footer-bg: #f6f2ff;
    --shadow-glow: 0 0 18px rgba(138, 33, 183, 0.12);
  }

  body {
    margin: 0;
    background: var(--bg);
    color: var(--text-main);
  }

  .app-shell {
    background: var(--bg);
    color: var(--text-main);
  }
  .surface {
    background: var(--surface);
  }
  .surface-strong {
    background: var(--surface-strong);
  }
  .surface-soft {
    background: var(--surface-soft);
  }
  .surface-muted {
    background: var(--surface-muted);
  }
  .border-accent {
    border-color: var(--border-accent);
  }
  .border-accent-strong {
    border-color: var(--border-accent-strong);
  }
  .text-main {
    color: var(--text-main);
  }
  .text-secondary {
    color: var(--text-secondary);
  }
  .text-muted {
    color: var(--text-muted);
  }
  .text-faint {
    color: var(--text-faint);
  }
  .btn-accent {
    background: linear-gradient(90deg, var(--accent-soft), var(--accent));
    color: var(--button-text);
  }
  .btn-accent:hover {
    filter: brightness(1.05);
  }
  .btn-toggle {
    border-color: var(--border-accent);
    color: var(--text-main);
    background: var(--surface-soft);
  }
  .input-field {
    background: var(--input-bg);
    border-color: var(--input-border);
    color: var(--text-main);
  }
  .accent-dot {
    background: var(--accent);
  }
  .card {
    background: var(--surface);
    border-color: var(--border-accent);
  }
  .card-strong {
    background: var(--surface-strong);
  }
  .panel {
    background: var(--surface);
    border-color: var(--border-accent);
  }
  .footer-shell {
    background: var(--footer-bg);
    border-color: var(--border-accent);
    color: var(--text-muted);
  }
  .glow-violet {
    box-shadow: 0 0 18px rgba(165, 92, 179, 0.22);
  }
  .glow-violet-strong {
    box-shadow: 0 0 28px rgba(165, 92, 179, 0.45);
  }
  .glow-cosmic {
    box-shadow: var(--shadow-glow);
  }

  ::-webkit-scrollbar {
    width: 7px;
  }
  ::-webkit-scrollbar-track {
    background: #fff0;
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(146, 97, 192, 0.7);
    border-radius: 9999px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(117, 71, 231, 0.95);
  }

  .stars {
    background-image:
      radial-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.2) 1px, transparent 28px),
      radial-gradient(rgba(193, 116, 239, 0.55), rgba(193, 116, 239, 0.08) 1px, transparent 30px),
      radial-gradient(rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.08) 2px, transparent 35px);
    background-size: 520px 520px, 340px 340px, 240px 240px;
    background-position: 0 0, 50px 70px, 160px 250px;
    animation: orbit 120s linear infinite;
  }

  @keyframes orbit {
    from { background-position: 0 0, 50px 70px, 160px 250px; }
    to { background-position: 520px 520px, 430px 430px, 380px 520px; }
  }
`;

export default customStyles;