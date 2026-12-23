import type { SiteConfig } from '../types';

export const site = {
  "profile": {
    "name": "ShadowstarDev",
    "brand": "Shadow Software",
    "minecraft": "Shadowstar_2",
    "discord": "shadowstar_2",
    "email": "shadowstardev@gmail.com",
    "github": "https://github.com/Shadowstar2",
    "positioning": "I create tools for software systems and theoretical research.",
    "about": "I'm Yang, also known as ShadowstarDev and as Shadowstar_2 in Minecraft. I enjoy taking a question from a rough idea to something I can run, inspect, and improve. I work independently, learning the tools a project needs and breaking bigger problems into small experiments. I track progress through incremental GitHub commits, use Python and Colab to explore simulations, and build web and edge software to turn useful ideas into working tools. My interests range from practical server utilities to exploratory research; across both, I value clear explanations, testable assumptions, and steady iteration."
  },
  "projects": [
    {
      "slug": "shadow-proxy", "name": "Shadow Proxy", "category": "Web & Tools", "accent": "violet", "status": "ACTIVE", "version": "v1.4", "updated": "2025-02-18",
      "summary": "An edge-relayed web proxy with a service worker and a deliberately short session lifecycle.",
      "image": "/images/shadow-proxy.svg", "imageAlt": "Shadow Proxy architecture diagram",
      "description": "A lightweight browsing layer routed through the edge. The client service worker coordinates requests while a one-hour session lifecycle keeps temporary state bounded.",
      "repository": "https://github.com/Shadowstar2", "externalName": "Shadow Software",
      "architecture": ["Browser UI submits a destination to the relay.", "Edge worker validates and forwards the request.", "An active service worker coordinates client navigation and cached shell assets.", "Session state expires after 1h; a new session starts cleanly."],
      "presets": [{"label":"Example documentation","url":"https://developer.mozilla.org"},{"label":"Example research","url":"https://arxiv.org"}],
      "changelog": [{"date":"2025-02-18","text":"Refined session expiry and service-worker lifecycle handling."},{"date":"2025-01-30","text":"Moved relay routing into the edge request path."}],
      "termsText": "The proxy is an experimental browsing tool. Users are responsible for requests they make and for respecting the policies of destination services."
    },
    {
      "slug": "cipher", "name": "Cipher", "category": "Cryptography", "accent": "mint", "status": "ACTIVE", "version": "v1.1.1", "updated": "2026-12-20",
      "summary": "A two-mode cryptography app: an educational wave transform and browser-native AES-GCM authenticated encryption.",
      "image": "/images/cipher.svg", "imageAlt": "Cipher modular wave diagram",
      "description": "Cipher is a client-side React, Vite, and TypeScript app with two distinct modes. The Wave Encryption Lab visualizes a reversible four-stage transform; Secure Mode uses the browser Web Crypto API for authenticated AES-GCM encryption. Text processing and key derivation stay in the browser.",
      "repository": "https://github.com/Shadowstar2/cipher", "externalName": "Shadow Software",
      "stages": ["Index and hex: map supported symbols into a custom 95-character alphabet; normalize unsupported symbols and reversibly escape line breaks, em dashes, and literal tildes.","Binary expansion: display each custom index as eight bits. These bits represent the alphabet index, not the character's ASCII code.","Modular wave: shift each index by floor(amplitude × sin(frequency × position)), modulo 95; reverse the same offset when decoding.","Keyed Base85: seed a Fisher–Yates shuffle for a key-specific alphabet, then encode transformed values as base-95 digits with a leading sentinel into that Base85 alphabet."],
      "parameters": [{"name":"Amplitude","value":"Sets the maximum modular displacement of the wave."},{"name":"Frequency","value":"Controls how quickly the sine wave changes across character positions."},{"name":"Secret key","value":"The Wave Lab needs the same key, amplitude, and frequency for decryption."},{"name":"Patristocrat mode","value":"Removes horizontal whitespace before encoding while preserving line breaks."}],
      "secureMode": [{"name":"Cipher","value":"AES-256-GCM authenticated encryption using the browser Web Crypto API."},{"name":"Key derivation","value":"PBKDF2-HMAC-SHA256 with 600,000 iterations and the exact UTF-8 passphrase bytes."},{"name":"Fresh randomness","value":"Each encryption gets a random 16-byte salt and 12-byte nonce."},{"name":"Payload","value":"Versioned cpro1. Base64url payload; wrong keys and modified ciphertext fail authentication."},{"name":"Key handling","value":"Keys remain in component memory; text and key processing stay on the client. Secure Mode needs HTTPS or localhost."}],
      "changelog": [{"date":"2026-12-20","text":"Added a security policy and clarified vulnerability reporting scope."},{"date":"2026-12-19","text":"Released Secure Mode with PBKDF2-SHA256, AES-256-GCM, versioned Base64url payloads, and tamper detection."},{"date":"2026-12-14","text":"Released the four-stage educational Wave Encryption Lab."}],
      "termsText": "The Wave Encryption Lab is an educational visual transform and does not provide secure encryption. Secure Mode uses browser Web Crypto AES-GCM but has not had an independent security audit. Do not rely on the Wave Lab for sensitive information; evaluate your needs before using Secure Mode for important data."
    },
    {
      "slug": "quantum-mind-research", "name": "Quantum Mind Research", "category": "Research", "accent": "cyan", "status": "IN PROGRESS", "version": "sweep 03", "updated": "2026-12-08",
      "summary": "Python toy models for three-phase state transitions, reduced-state checks, and integrity decay.",
      "image": "/images/quantum-mind-research.svg", "imageAlt": "Quantum Mind Research integrity sweep plot",
      "description": "A computational notebook exploring a speculative three-phase model. The work treats each result as a property of the simulation and tests behavior through small reproducible experiments.",
      "repository": "https://github.com/Shadowstar2",
      "phases": [{"name":"Phase I","state":"Active","detail":"The modeled system retains its active state."},{"name":"Phase II","state":"Suppressed","detail":"Integrity decreases while the state remains recoverable."},{"name":"Phase III","state":"True Death","detail":"The model crosses its terminal integrity cutoff."}],
      "experiments": ["Reduced-state no-signaling checks compare local marginals across remote settings.", "Integrity decay sweeps use a 0.15 cutoff to mark terminal transitions.", "Gradual decay preserves intermediate states; a hard threshold crossing produces a clearer terminal boundary but discards transition detail."],
      "notebooks": [{"name":"01_three_phases_toy.ipynb","url":"https://github.com/Shadowstar2"},{"name":"03_no_signaling_and_sweeps.ipynb","url":"https://github.com/Shadowstar2"}],
      "changelog": [{"date":"2026-12-08","text":"Ran integrity decay sweeps with a 0.15 cutoff."},{"date":"2025-02-08","text":"Added reduced-state no-signaling checks."},{"date":"2025-01-19","text":"Outlined the three-phase toy model."}]
    },
    {
      "slug": "simplebroadcast", "name": "SimpleBroadcast", "category": "Web & Tools", "accent": "amber", "status": "OPEN SOURCE", "version": "v1.3.0",
      "summary": "A Kotlin broadcast plugin with separate Paper server and Velocity proxy modules.",
      "image": "/images/simplebroadcast.svg", "imageAlt": "SimpleBroadcast Paper and Velocity module diagram",
      "description": "SimpleBroadcast provides configurable broadcasts for Minecraft servers and proxy networks. The multi-module Gradle project has standalone Paper and Velocity plugins, with MiniMessage formatting, optional sound, scheduled messages, and permission or trusted-user access controls.",
      "repository": "https://github.com/Shadowstar2/simplebroadcast",
      "modules": [
        {"name":"Paper","detail":"Server plugin for broadcasts to online players and console, with optional PlaceholderAPI support."},
        {"name":"Velocity","detail":"Proxy plugin for network-wide or backend-targeted broadcasts, with live command synchronization."}
      ],
      "features": ["MiniMessage formatting for colors, gradients, hover text, and click actions.","Scheduled auto-broadcasts with configurable intervals and random or sequential message selection.","Optional broadcast sounds and minimum-player thresholds.","Strict default-deny command access, with operator, permission, and trusted-user controls.","Smart tab completion for commands, players, servers, and formatting tags."],
      "commands": [
        {"platform":"Paper","command":"/broadcast <message>","aliases":"/bc · /bcast · /announce","permission":"simplebroadcast.use"},
        {"platform":"Paper","command":"/simplebroadcast reload","aliases":"—","permission":"simplebroadcast.reload"},
        {"platform":"Velocity","command":"/broadcast <all|server> <message>","aliases":"/bc · /bcast · /announce","permission":"simplebroadcast.use"},
        {"platform":"Velocity","command":"/simplebroadcastvelocity reload","aliases":"/sbv","permission":"simplebroadcast.reload"}
      ],
      "requirements": ["Paper 1.21+","Velocity 3.4+","Kotlin 2.1","Gradle multi-module build"]
    }
  ],
  "logs": [
    {"date":"2026-12-20","text":"Added a security policy and clarified vulnerability reporting for Cipher","project":"cipher"},
    {"date":"2026-12-19","text":"Released Cipher Secure Mode with AES-256-GCM authenticated encryption","project":"cipher"},
    {"date":"2026-12-08","text":"Ran integrity decay sweeps at a 0.15 cutoff","project":"quantum-mind-research"},
    {"date":"2025-02-18","text":"Tightened the proxy session lifecycle","project":"shadow-proxy"},
    {"date":"2025-02-08","text":"Added reduced-state signaling checks","project":"quantum-mind-research"}
  ],
  "stack": [
    {"title":"Languages","items":["Python","TypeScript / JavaScript","Kotlin","Java","HTML + CSS"]},
    {"title":"Research & Simulation","items":["NumPy","Jupyter Notebooks","Google Colab","Toy models","Parameter sweeps"]},
    {"title":"Web & Deployment","items":["React","React Router","Vite","Tailwind CSS","Cloudflare Workers","Cloudflare Pages","Service Workers"]},
    {"title":"Build & Dev Tools","items":["Git / GitHub","Gradle","Paper","Velocity","OpenCode","Google Antigravity"]}
  ],
  "focus": [
    {"project":"quantum-mind-research","phase":"Integrity decay sweeps · cutoff 0.15"},
    {"project":"cipher","phase":"Wave Lab + Secure Mode · v1.1.1"},
    {"project":"shadow-proxy","phase":"1h session lifecycle · v1.4"}
  ]
} satisfies SiteConfig;

