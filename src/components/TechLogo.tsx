import React from 'react';

interface TechLogoProps {
  name: string;
  className?: string;
}

export const TechLogo: React.FC<TechLogoProps> = ({ name, className = 'h-4 w-4 shrink-0' }) => {
  const lower = name.toLowerCase();

  // Angular
  if (lower.includes('angular')) {
    return (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Angular">
        <path d="M12 1 2 4.5l1.6 14L12 23l8.4-4.5L22 4.5 12 1z" fill="#dd0031" />
        <path d="M12 1v22l8.4-4.5L22 4.5 12 1z" fill="#c3002f" />
        <path d="m12 4-6.4 14h2.5l1.3-3.2h5.2l1.3 3.2h2.5L12 4zm0 4.7 1.7 4.1h-3.4L12 8.7z" fill="#fff" />
      </svg>
    );
  }

  // PixiJS
  if (lower.includes('pixi')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="PixiJS">
        <rect width="24" height="24" rx="5" fill="#e72264" />
        <path d="M7.5 18V6h5.2a4.3 4.3 0 0 1 0 8.6H10V18H7.5zm2.5-5.6h2.6a2.1 2.1 0 0 0 0-4.2H10v4.2z" fill="#ffffff" />
        <circle cx="17.5" cy="16.5" r="1.5" fill="#ffffff" />
      </svg>
    );
  }

  // Docker Desktop
  if (lower.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Docker Desktop">
        <rect width="24" height="24" rx="5" fill="#0db7ed" />
        <path d="M3.5 14c.5-2.2 2.6-3.2 4.8-3.2 1.3 0 2.6.4 3.5 1.3.9-.9 2.2-1.3 3.5-1.3 2.2 0 4.3 1 4.8 3.2-1.3 3.5-4.8 5.2-8.3 5.2S4.8 17.5 3.5 14z" fill="#ffffff" />
        <rect x="5.5" y="9" width="1.8" height="1.8" fill="#ffffff" />
        <rect x="8.2" y="9" width="1.8" height="1.8" fill="#ffffff" />
        <rect x="10.9" y="9" width="1.8" height="1.8" fill="#ffffff" />
        <rect x="8.2" y="6.6" width="1.8" height="1.8" fill="#ffffff" />
        <rect x="10.9" y="6.6" width="1.8" height="1.8" fill="#ffffff" />
        <rect x="13.6" y="9" width="1.8" height="1.8" fill="#ffffff" />
      </svg>
    );
  }

  // Postman
  if (lower.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Postman">
        <circle cx="12" cy="12" r="11" fill="#ff6c37" />
        <path d="M12 4a8 8 0 0 1 8 8c0 4.4-3.6 8-8 8s-8-3.6-8-8a8 8 0 0 1 8-8zm-1 5l-3 4 3 1v3l5-4-5-4z" fill="#ffffff" />
      </svg>
    );
  }

  // phpMyAdmin
  if (lower.includes('phpmyadmin')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="phpMyAdmin">
        <rect width="24" height="24" rx="5" fill="#f39c12" />
        <path d="M5 18L10 6l4 7 4-7v12" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Mailtrap
  if (lower.includes('mailtrap')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Mailtrap">
        <rect width="24" height="24" rx="5" fill="#1a202c" />
        <path d="M4.5 8l7.5 5 7.5-5v8.5H4.5V8z" fill="#22c55e" />
        <path d="M4.5 8l7.5 5 7.5-5H4.5z" fill="#16a34a" />
      </svg>
    );
  }

  // Gmail
  if (lower.includes('gmail')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Gmail">
        <rect width="24" height="24" rx="5" fill="#ffffff" />
        <path d="M4 6.5v11h3V10l5 3.5 5-3.5v7.5h3v-11l-8 5.5L4 6.5z" fill="#ea4335" />
      </svg>
    );
  }

  // Jira
  if (lower.includes('jira')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Jira">
        <rect width="24" height="24" rx="5" fill="#0052cc" />
        <path d="M12 4l5 5-5 5-5-5 5-5zm0 6l3 3-3 3-3-3 3-3z" fill="#ffffff" />
      </svg>
    );
  }

  // Trello
  if (lower.includes('trello')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Trello">
        <rect width="24" height="24" rx="5" fill="#0079bf" />
        <rect x="6" y="6" width="4.5" height="12" rx="1" fill="#ffffff" />
        <rect x="13.5" y="6" width="4.5" height="8" rx="1" fill="#ffffff" />
      </svg>
    );
  }

  // Cursor IDE
  if (lower.includes('cursor')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Cursor IDE">
        <rect width="24" height="24" rx="5" fill="#171717" />
        <path d="M7 6l10 5.5-5 1.5-1.5 5L7 6z" fill="#ffffff" />
      </svg>
    );
  }

  // VS Code
  if (lower.includes('vs code') || lower.includes('vscode')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="VS Code">
        <path d="M17.5 2.5l-9.8 8.8L4.2 8.4 2 9.7l4.3 3.4L2 16.5l2.2 1.3 3.5-2.9 9.8 8.8 4.5-2.2V4.7l-4.5-2.2zM17 18.2l-6-5.1 6-5.1v10.2z" fill="#007acc" />
      </svg>
    );
  }

  // Google Antigravity
  if (lower.includes('antigravity') || lower.includes('anti gravity') || lower.includes('agy')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Google Antigravity">
        <rect width="24" height="24" rx="5" fill="#090d16" />
        <path d="M12 3v18M3 12h18M6 6l12 12M6 18L18 6" stroke="url(#agyGradLogo)" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="agyGradLogo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Claude Code / Claude
  if (lower.includes('claude')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Claude Code">
        <rect width="24" height="24" rx="5" fill="#fef3c7" />
        <path d="M13.5 4h-3v5H5.5v3h5v5h3v-5h5v-3h-5V4z" fill="#d97706" transform="rotate(45 12 12)" />
        <circle cx="12" cy="12" r="3" fill="#b45309" />
      </svg>
    );
  }

  // OpenAI Codex
  if (lower.includes('codex') || lower.includes('openai')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="OpenAI Codex">
        <rect width="24" height="24" rx="5" fill="#10a37f" />
        <path d="M12 6a6 6 0 0 1 6 6v1h-2v-1a4 4 0 0 0-4-4H9.4l1.3-1.3A6 6 0 0 1 12 6zM6 12a6 6 0 0 1 6-6h1v2h-1a4 4 0 0 0-4 4v2.6l-1.3-1.3A6 6 0 0 1 6 12zm12 0a6 6 0 0 1-6 6h-1v-2h1a4 4 0 0 0 4-4v-2.6l1.3 1.3c.4.8.7 1.7.7 2.7zm-6 6a6 6 0 0 1-6-6v-1h2v1a4 4 0 0 0 4 4h2.6l-1.3 1.3A6 6 0 0 1 12 18z" fill="#ffffff" />
      </svg>
    );
  }

  // Google Gemini
  if (lower.includes('gemini')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Google Gemini">
        <path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" fill="url(#geminiGradLogo)" />
        <defs>
          <linearGradient id="geminiGradLogo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a73e8" />
            <stop offset="50%" stopColor="#8ab4f8" />
            <stop offset="100%" stopColor="#c58af9" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Ollama
  if (lower.includes('ollama')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Ollama">
        <rect width="24" height="24" rx="5" fill="#ffffff" />
        <path d="M8 6h3v4h2V6h3v5l-2 2v4h-2v-3h-2v3H8v-5l-1-2V6h1zm2 2v2h1V8h-1zm4 0v2h1V8h-1z" fill="#090a0f" />
      </svg>
    );
  }

  // Qwen / Qwen Code
  if (lower.includes('qwen')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Qwen Code">
        <rect width="24" height="24" rx="5" fill="url(#qwenGradLogo)" />
        <circle cx="11" cy="11" r="5" fill="none" stroke="#ffffff" strokeWidth="2" />
        <path d="M15 15l4 4" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="qwenGradLogo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Vue
  if (lower.includes('vue')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Vue.js">
        <path d="M2 3h3.5L12 15 18.5 3H22L12 21 2 3z" fill="#42b883" />
        <path d="M6.5 3h3L12 7.5 14.5 3h3L12 12.5 6.5 3z" fill="#35495e" />
      </svg>
    );
  }

  // React / React Native
  if (lower.includes('react')) {
    return (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} aria-label="React">
        <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // TypeScript
  if (lower.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="TypeScript">
        <rect width="24" height="24" rx="4" fill="#3178c6" />
        <text x="12" y="16.5" fontFamily="system-ui, sans-serif" fontWeight="bold" fontSize="12" fill="#fff" textAnchor="middle">
          TS
        </text>
      </svg>
    );
  }

  // JavaScript
  if (lower.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="JavaScript">
        <rect width="24" height="24" rx="4" fill="#f7df1e" />
        <text x="12" y="16.5" fontFamily="system-ui, sans-serif" fontWeight="bold" fontSize="12" fill="#000" textAnchor="middle">
          JS
        </text>
      </svg>
    );
  }

  // Tailwind CSS
  if (lower.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" fill="#38bdf8" className={className} aria-label="Tailwind CSS">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    );
  }

  // Laravel
  if (lower.includes('laravel')) {
    return (
      <svg viewBox="0 0 24 24" fill="#ff2d20" className={className} aria-label="Laravel">
        <path d="M21.5 6.7l-9-5.2c-.3-.2-.7-.2-1 0l-9 5.2c-.3.2-.5.5-.5.8v10.4c0 .3.2.7.5.8l9 5.2c.3.2.7.2 1 0l9-5.2c.3-.2.5-.5.5-.8V7.5c0-.3-.2-.6-.5-.8zM12 3.1l7.3 4.2-3.1 1.8L8.9 4.9 12 3.1zm-8 4.2l7 4v7.7l-7-4V7.3zm9 11.7V11.3l2.8-1.6v3.2c0 .3.2.6.5.8l3.7 2.1v-6.6l1-0.6v8.4l-8 4.6z" />
      </svg>
    );
  }

  // PHP
  if (lower.includes('php')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="PHP">
        <ellipse cx="12" cy="12" rx="11" ry="7" fill="#777bb4" />
        <text x="12" y="15" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="9" fill="#fff" textAnchor="middle">
          php
        </text>
      </svg>
    );
  }

  // MySQL
  if (lower.includes('mysql') || lower.includes('database')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="MySQL">
        <rect width="24" height="24" rx="4" fill="#00758f" />
        <text x="12" y="15.5" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="8" fill="#f29111" textAnchor="middle">
          SQL
        </text>
      </svg>
    );
  }

  // Pinia
  if (lower.includes('pinia')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Pinia">
        <circle cx="12" cy="13" r="6" fill="#ffe066" />
        <path d="M12 4c-1 2-2 3-2 4h4c0-1-1-2-2-4z" fill="#42b883" />
        <circle cx="10" cy="12" r="1" fill="#333" />
        <circle cx="14" cy="12" r="1" fill="#333" />
        <path d="M10 15c1 1 3 1 4 0" stroke="#333" strokeWidth="1" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  // Inertia.js
  if (lower.includes('inertia')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Inertia.js">
        <rect width="24" height="24" rx="4" fill="#9553e9" />
        <path d="M6 8l4 4-4 4h4l4-4-4-4H6zm6 0l4 4-4 4h4l4-4-4-4h-4z" fill="#ffffff" />
      </svg>
    );
  }

  // AWS / S3 / DMS
  if (lower.includes('aws') || lower.includes('s3') || lower.includes('dms')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="AWS">
        <rect width="24" height="24" rx="4" fill="#232f3e" />
        <text x="12" y="13.5" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="7.5" fill="#ff9900" textAnchor="middle">
          AWS
        </text>
        <path d="M6 16.5c3.5 2 8.5 2 12 0" stroke="#ff9900" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  // Vite
  if (lower.includes('vite')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Vite">
        <path d="M21.5 3.5l-9.2 17c-.3.5-1 .5-1.3 0L1.8 3.5c-.3-.5.1-1.1.7-1l9.3 2 9-2c.6-.1 1 .5.7 1z" fill="url(#viteGradTech)" />
        <path d="M12.8 3.2L5.5 17.5l5.5-2.5-2.2 4.5 7.8-12-5.5 2.5 1.7-6.8z" fill="#ffc700" />
        <defs>
          <linearGradient id="viteGradTech" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#41d1ff" />
            <stop offset="100%" stopColor="#bd34fe" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Git / GitHub / GitLab
  if (lower.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Git">
        <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L9 4.4l2.6 2.6c.6-.2 1.3 0 1.8.5.5.5.7 1.2.5 1.8l2.6 2.6c.6-.2 1.3 0 1.8.5.8.8.8 2.1 0 2.9-.8.8-2.1.8-2.9 0-.6-.6-.7-1.4-.4-2.1l-2.4-2.4v5.3c.2.2.4.5.4.8 0 1.1-.9 2-2 2s-2-.9-2-2c0-.8.5-1.5 1.2-1.8v-5.6c-.7-.3-1.2-1-1.2-1.8 0-.6.3-1.2.7-1.6L2.4 10.9c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.6c.6-.5.6-1.4 0-2z" fill="#f05032" />
      </svg>
    );
  }

  // NPM / Package
  if (lower.includes('npm')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="NPM">
        <rect width="24" height="24" rx="4" fill="#cb3837" />
        <path d="M5 6h14v12h-7v-9h-3v9H5V6z" fill="#ffffff" />
      </svg>
    );
  }

  // Lerna
  if (lower.includes('lerna')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="Lerna">
        <rect width="24" height="24" rx="4" fill="#9333ea" />
        <circle cx="12" cy="12" r="5" fill="#facc15" />
        <circle cx="8" cy="8" r="2.5" fill="#38bdf8" />
        <circle cx="16" cy="16" r="2.5" fill="#ef4444" />
      </svg>
    );
  }

  // SASS / SCSS
  if (lower.includes('sass') || lower.includes('scss')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="SASS">
        <rect width="24" height="24" rx="4" fill="#cc6699" />
        <text x="12" y="16" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="8" fill="#ffffff" textAnchor="middle">
          SASS
        </text>
      </svg>
    );
  }

  // HTML5 / Canvas
  if (lower.includes('html') || lower.includes('canvas')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-label="HTML5 / Canvas">
        <path d="M3 2l1.6 18.2L12 23l7.4-2.8L21 2H3zm14.5 5.5h-9l.2 2.5h8.6l-.6 6.8-4.7 1.4-4.7-1.4-.3-3.4h2.5l.2 1.7 2.3.6 2.3-.6.3-3.1H7.8L7 4.5h11l-.5 3z" fill="#e34f26" />
      </svg>
    );
  }

  // Default fallback
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
};
