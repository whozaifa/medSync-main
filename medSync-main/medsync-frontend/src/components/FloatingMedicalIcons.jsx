import React from 'react';

// Theme-aware Capsule (pill with two colored halves)
const CapsuleIcon = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    {/* Main capsule body */}
    <rect x="14" y="18" width="20" height="12" rx="6" fill="url(#capsuleGradient)" />
    {/* Top half - vibrant red that works in both themes */}
    <rect x="14" y="18" width="10" height="12" rx="6" fill="#f87171" />
    {/* Bottom half - vibrant blue that works in both themes */}
    <rect x="24" y="18" width="10" height="12" rx="6" fill="#60a5fa" />
    {/* Highlight on top half */}
    <ellipse cx="19" cy="21" rx="2" ry="1.5" fill="#fff" fillOpacity="0.5" />
    {/* Highlight on bottom half */}
    <ellipse cx="29" cy="21" rx="2" ry="1.5" fill="#fff" fillOpacity="0.4" />
    {/* Shadow line in middle */}
    <rect x="23.5" y="18" width="1" height="12" fill="var(--icon-shadow, rgba(0,0,0,0.15))" />
    
    <defs>
      <linearGradient id="capsuleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="50%" stopColor="#f87171" />
        <stop offset="50%" stopColor="#60a5fa" />
      </linearGradient>
    </defs>
  </svg>
);

// Theme-aware Tablet (round with score line)
const TabletIcon = (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    {/* Main tablet body with theme-aware colors */}
    <circle cx="22" cy="22" r="12" fill="var(--tablet-bg, #f8fafc)" stroke="var(--tablet-border, #cbd5e1)" strokeWidth="1.5" />
    {/* Gradient overlay */}
    <circle cx="22" cy="22" r="12" fill="url(#tabletGradient)" />
    {/* Score line (break line) */}
    <rect x="21" y="12" width="2" height="20" rx="1" fill="var(--tablet-score, #475569)" fillOpacity="0.8" />
    {/* Subtle highlight */}
    <ellipse cx="18" cy="18" rx="3" ry="2" fill="#fff" fillOpacity="0.4" />
    {/* Brand marking (small dots) */}
    <circle cx="17" cy="26" r="0.5" fill="var(--tablet-text, #334155)" fillOpacity="0.7" />
    <circle cx="19" cy="26" r="0.5" fill="var(--tablet-text, #334155)" fillOpacity="0.7" />
    <circle cx="21" cy="26" r="0.5" fill="var(--tablet-text, #334155)" fillOpacity="0.7" />
    
    <defs>
      <radialGradient id="tabletGradient" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
        <stop offset="70%" stopColor="var(--tablet-gradient-mid, #f1f5f9)" stopOpacity="0.7" />
        <stop offset="100%" stopColor="var(--tablet-gradient-end, #cbd5e1)" stopOpacity="0.8" />
      </radialGradient>
    </defs>
  </svg>
);

// Theme-aware Syringe (medical injection)
const SyringeIcon = (
  <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
    {/* Needle - metallic gray that works in both themes */}
    <rect x="8" y="25" width="16" height="2" fill="#94a3b8" />
    <polygon points="8,25 8,27 4,26" fill="#64748b" />
    
    {/* Syringe barrel with theme-aware colors */}
    <rect x="24" y="20" width="20" height="12" rx="2" fill="var(--syringe-bg, #f8fafc)" stroke="var(--syringe-border, #cbd5e1)" strokeWidth="1.5" />
    <rect x="24" y="20" width="20" height="12" rx="2" fill="url(#syringeGradient)" />
    
    {/* Plunger - consistent gray */}
    <rect x="44" y="22" width="4" height="8" rx="1" fill="#6b7280" />
    <rect x="46" y="20" width="4" height="2" rx="1" fill="#9ca3af" />
    
    {/* Medicine inside - vibrant cyan that works in both themes */}
    <rect x="26" y="22" width="12" height="8" rx="1" fill="#22d3ee" fillOpacity="0.7" />
    
    {/* Measurement marks */}
    <rect x="28" y="19" width="1" height="2" fill="var(--syringe-marks, #475569)" fillOpacity="0.7" />
    <rect x="32" y="19" width="1" height="2" fill="var(--syringe-marks, #475569)" fillOpacity="0.7" />
    <rect x="36" y="19" width="1" height="2" fill="var(--syringe-marks, #475569)" fillOpacity="0.7" />
    <rect x="40" y="19" width="1" height="2" fill="var(--syringe-marks, #475569)" fillOpacity="0.7" />
    
    {/* Needle hub */}
    <rect x="22" y="24" width="4" height="4" rx="1" fill="var(--syringe-hub, #cbd5e1)" />
    
    {/* Highlight on barrel */}
    <rect x="26" y="21" width="16" height="2" rx="1" fill="#fff" fillOpacity="0.4" />
    
    <defs>
      <linearGradient id="syringeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="50%" stopColor="var(--syringe-gradient-mid, #f1f5f9)" stopOpacity="0.7" />
        <stop offset="100%" stopColor="var(--syringe-gradient-end, #cbd5e1)" stopOpacity="0.8" />
      </linearGradient>
    </defs>
  </svg>
);

// Stethoscope Icon
const StethoscopeIcon = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    {/* Main tube body */}
    <path d="M12 8 C12 8, 14 6, 18 6 C22 6, 24 8, 24 8 L24 16 C24 20, 20 24, 16 24 L14 24 C10 24, 6 20, 6 16 L6 12" 
          stroke="var(--steth-tube, #334155)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M24 8 C24 8, 26 6, 30 6 C34 6, 36 8, 36 8 L36 16 C36 20, 32 24, 28 24 L26 24 C22 24, 18 20, 18 16 L18 12" 
          stroke="var(--steth-tube, #334155)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    
    {/* Earpieces */}
    <ellipse cx="15" cy="8" rx="3" ry="2" fill="var(--steth-ear, #475569)" />
    <ellipse cx="33" cy="8" rx="3" ry="2" fill="var(--steth-ear, #475569)" />
    
    {/* Chest piece connection */}
    <rect x="23" y="24" width="2" height="12" fill="var(--steth-tube, #334155)" rx="1" />
    
    {/* Chest piece */}
    <circle cx="24" cy="38" r="6" fill="var(--steth-chest, #64748b)" stroke="var(--steth-chest-border, #475569)" strokeWidth="1.5" />
    <circle cx="24" cy="38" r="4" fill="var(--steth-chest-inner, #94a3b8)" />
    <circle cx="24" cy="38" r="2" fill="var(--steth-chest-center, #334155)" />
  </svg>
);

// Pill Bottle Icon
const PillBottleIcon = (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    {/* Bottle body */}
    <rect x="12" y="16" width="20" height="22" rx="2" fill="var(--bottle-bg, #f8fafc)" stroke="var(--bottle-border, #cbd5e1)" strokeWidth="1.5" />
    
    {/* Bottle cap */}
    <rect x="10" y="12" width="24" height="6" rx="3" fill="var(--bottle-cap, #ef4444)" />
    <rect x="12" y="14" width="20" height="2" rx="1" fill="#fff" fillOpacity="0.3" />
    
    {/* Label */}
    <rect x="14" y="20" width="16" height="8" rx="1" fill="var(--bottle-label, #e2e8f0)" />
    <rect x="16" y="22" width="12" height="1" rx="0.5" fill="var(--bottle-text, #334155)" fillOpacity="0.6" />
    <rect x="16" y="24" width="8" height="1" rx="0.5" fill="var(--bottle-text, #334155)" fillOpacity="0.6" />
    <rect x="16" y="26" width="10" height="1" rx="0.5" fill="var(--bottle-text, #334155)" fillOpacity="0.6" />
    
    {/* Pills inside (visible through bottle) */}
    <ellipse cx="18" cy="32" rx="1.5" ry="1" fill="#22d3ee" fillOpacity="0.7" />
    <ellipse cx="24" cy="30" rx="1.5" ry="1" fill="#f87171" fillOpacity="0.7" />
    <ellipse cx="26" cy="34" rx="1.5" ry="1" fill="#60a5fa" fillOpacity="0.7" />
    
    {/* Bottle highlight */}
    <rect x="14" y="18" width="2" height="18" rx="1" fill="#fff" fillOpacity="0.2" />
  </svg>
);

// Thermometer Icon
const ThermometerIcon = (
  <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
    {/* Thermometer body */}
    <rect x="20" y="8" width="6" height="26" rx="3" fill="var(--thermo-bg, #f8fafc)" stroke="var(--thermo-border, #cbd5e1)" strokeWidth="1.5" />
    
    {/* Mercury bulb */}
    <circle cx="23" cy="36" r="5" fill="#ef4444" />
    <circle cx="23" cy="36" r="3" fill="#dc2626" />
    
    {/* Mercury column */}
    <rect x="21.5" y="20" width="3" height="16" rx="1.5" fill="#ef4444" />
    
    {/* Temperature marks */}
    <rect x="26" y="12" width="3" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    <rect x="26" y="15" width="2" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    <rect x="26" y="18" width="3" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    <rect x="26" y="21" width="2" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    <rect x="26" y="24" width="3" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    <rect x="26" y="27" width="2" height="0.8" rx="0.4" fill="var(--thermo-marks, #334155)" />
    
    {/* Highlight */}
    <rect x="21" y="10" width="1" height="22" rx="0.5" fill="#fff" fillOpacity="0.3" />
  </svg>
);

// Medical Cross Icon
const MedicalCrossIcon = (
  <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
    {/* Outer circle */}
    <circle cx="21" cy="21" r="18" fill="var(--cross-bg, #f8fafc)" stroke="var(--cross-border, #cbd5e1)" strokeWidth="1.5" />
    
    {/* Cross - horizontal bar */}
    <rect x="12" y="18" width="18" height="6" rx="3" fill="#ef4444" />
    
    {/* Cross - vertical bar */}
    <rect x="18" y="12" width="6" height="18" rx="3" fill="#ef4444" />
    
    {/* Highlights on cross */}
    <rect x="13" y="19" width="16" height="1.5" rx="0.75" fill="#fff" fillOpacity="0.4" />
    <rect x="19" y="13" width="1.5" height="16" rx="0.75" fill="#fff" fillOpacity="0.4" />
    
    {/* Circle highlight */}
    <ellipse cx="16" cy="16" rx="4" ry="3" fill="#fff" fillOpacity="0.2" />
  </svg>
);

const icons = [CapsuleIcon, TabletIcon, SyringeIcon, StethoscopeIcon, PillBottleIcon, ThermometerIcon, MedicalCrossIcon];

const floatConfigs = [
  { top: '8%', left: '10%', size: 95, duration: 9, delay: 0 },
  { top: '22%', left: '85%', size: 90, duration: 11, delay: 2 },
  { top: '55%', left: '15%', size: 100, duration: 13, delay: 1 },
  { top: '75%', left: '75%', size: 95, duration: 10, delay: 3 },
  { top: '35%', left: '55%', size: 90, duration: 12, delay: 1.5 },
  { top: '12%', left: '65%', size: 100, duration: 14, delay: 2.5 },
  { top: '45%', left: '25%', size: 85, duration: 15, delay: 0.5 },
  { top: '65%', left: '50%', size: 95, duration: 11, delay: 3.5 },
  { top: '25%', left: '40%', size: 90, duration: 13, delay: 1.8 },
  { top: '80%', left: '30%', size: 100, duration: 12, delay: 2.8 },
  { top: '15%', left: '30%', size: 85, duration: 16, delay: 1.2 },
  { top: '50%', left: '80%', size: 95, duration: 10, delay: 4 },
];

const FloatingMedicalIcons = () => (
  <div className="pointer-events-none absolute inset-0 z-0">
    {floatConfigs.map((cfg, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          top: cfg.top,
          left: cfg.left,
          width: cfg.size,
          height: cfg.size,
          opacity: 0.65,
          animation: `floatY ${cfg.duration}s ease-in-out ${cfg.delay}s infinite alternate`,
          filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.12))',
        }}
        className="theme-adaptive-icon"
      >
        {icons[i % icons.length]}
      </div>
    ))}
    <style>{`
      @keyframes floatY {
        0% { transform: translateY(0px) scale(1) rotate(-6deg); opacity: 0.5; }
        50% { transform: translateY(-30px) scale(1.08) rotate(6deg); opacity: 0.8; }
        100% { transform: translateY(0px) scale(1) rotate(-6deg); opacity: 0.5; }
      }
      
      /* Light theme (default) - Better contrast */
      .theme-adaptive-icon {
        --icon-shadow: rgba(0,0,0,0.2);
        --tablet-bg: #f8fafc;
        --tablet-border: #cbd5e1; 
        --tablet-score: #475569;
        --tablet-text: #334155;
        --tablet-gradient-mid: #f1f5f9;
        --tablet-gradient-end: #cbd5e1;
        --syringe-bg: #f8fafc;
        --syringe-border: #cbd5e1;
        --syringe-marks: #475569;
        --syringe-hub: #cbd5e1;
        --syringe-gradient-mid: #f1f5f9;
        --syringe-gradient-end: #cbd5e1;
        --steth-tube: #334155;
        --steth-ear: #475569;
        --steth-chest: #64748b;
        --steth-chest-border: #475569;
        --steth-chest-inner: #94a3b8;
        --steth-chest-center: #334155;
        --bottle-bg: #f8fafc;
        --bottle-border: #cbd5e1;
        --bottle-cap: #ef4444;
        --bottle-label: #e2e8f0;
        --bottle-text: #334155;
        --thermo-bg: #f8fafc;
        --thermo-border: #cbd5e1;
        --thermo-marks: #334155;
        --cross-bg: #f8fafc;
        --cross-border: #cbd5e1;
      }
      
      /* Dark theme */
      .dark .theme-adaptive-icon,
      [data-theme="dark"] .theme-adaptive-icon,
      .theme-adaptive-icon.dark,
      html.dark .theme-adaptive-icon,
      body.dark .theme-adaptive-icon,
      .dark-mode .theme-adaptive-icon {
        --icon-shadow: rgba(255,255,255,0.15);
        --tablet-bg: #374151;
        --tablet-border: #4b5563;
        --tablet-score: #9ca3af;
        --tablet-text: #d1d5db;
        --tablet-gradient-mid: #4b5563;
        --tablet-gradient-end: #374151;
        --syringe-bg: #374151;
        --syringe-border: #4b5563;
        --syringe-marks: #9ca3af;
        --syringe-hub: #4b5563;
        --syringe-gradient-mid: #4b5563;
        --syringe-gradient-end: #374151;
        --steth-tube: #9ca3af;
        --steth-ear: #6b7280;
        --steth-chest: #4b5563;
        --steth-chest-border: #6b7280;
        --steth-chest-inner: #6b7280;
        --steth-chest-center: #d1d5db;
        --bottle-bg: #374151;
        --bottle-border: #4b5563;
        --bottle-cap: #ef4444;
        --bottle-label: #4b5563;
        --bottle-text: #d1d5db;
        --thermo-bg: #374151;
        --thermo-border: #4b5563;
        --thermo-marks: #d1d5db;
        --cross-bg: #374151;
        --cross-border: #4b5563;
      }
    `}</style>
  </div>
);

export default FloatingMedicalIcons;