import React from 'react';
import { motion } from 'framer-motion';
import './IronManAvatar.css';

// MCU-Accurate Color Palette (Mark 3-7 from Iron Man 2008, Iron Man 2)
const MCU_COLORS = {
  // Armor red (hot rod red)
  armorRed: '#C8102E',
  armorRedDark: '#9B1B30',
  armorRedHighlight: '#E63946',
  
  // Gold/brass (24k gold)
  gold: '#FFD700',
  goldDark: '#B8860B',
  goldHighlight: '#FFED4E',
  
  // Arc reactor (cyan-blue glow)
  reactorBlue: '#00D4FF',
  reactorCore: '#FFFFFF',
  reactorRing: '#4FC3F7',
  
  // Eyes (white-yellow glow)
  eyeGlow: '#FFFFCC',
  eyeCore: '#FFFFFF',
};

const IronManAvatar = ({ state = 'idle' }) => {
  // State-based expression configurations
  const expressions = {
    idle: { scale: 1, opacity: 1 },
    listening: { scale: 1.05, opacity: 1 },
    thinking: { scale: 0.95, opacity: 0.8 },
    speaking: { scale: 1, opacity: 1 },
    happy: { scale: 1.1, opacity: 1 },
    error: { scale: 0.9, opacity: 1 },
  };

  // Eye animations - opacity-based pulsing for different states
  const eyeAnimation = {
    idle: { opacity: [0.9, 1, 0.9] },
    listening: { opacity: 1 },
    thinking: { opacity: [0.7, 1, 0.7] },
    speaking: { opacity: [0.85, 1, 0.85] },
    happy: { opacity: 1 },
    error: { opacity: [1, 0.3, 1, 0.5, 1] },
  };

  const eyeTransition = {
    idle: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
    listening: { duration: 0.3 },
    thinking: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' },
    speaking: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
    happy: { duration: 0.3 },
    error: { duration: 0.4, repeat: Infinity },
  };

  // Arc reactor animations - scale and rotation based on state
  const reactorAnimation = {
    idle: { scale: [1, 1.03, 1], rotate: 0 },
    listening: { scale: [1, 1.05, 1], rotate: 0 },
    thinking: { scale: [1, 1.08, 1], rotate: 360 },
    speaking: { scale: [1, 1.05, 1], rotate: 0 },
    happy: { scale: 1.15, rotate: 0 },
    error: { scale: [1, 0.95, 1.05, 0.98, 1], rotate: 0 },
  };

  const reactorTransition = {
    idle: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
    listening: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
    thinking: { duration: 2, repeat: Infinity, ease: 'linear' },
    speaking: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
    happy: { duration: 0.5 },
    error: { duration: 0.4, repeat: Infinity },
  };

  // State-based glow colors for arc reactor
  const reactorGlowColor = {
    idle: MCU_COLORS.reactorBlue,
    listening: MCU_COLORS.reactorBlue,
    thinking: MCU_COLORS.reactorBlue,
    speaking: MCU_COLORS.reactorBlue,
    happy: '#00FF64', // Green tint
    error: '#FF3232', // Red tint
  };

  return (
    <motion.div
      className="iron-man-avatar"
      data-state={state}
      initial={expressions.idle}
      animate={expressions[state] || expressions.idle}
      transition={{ duration: 0.5 }}
    >
      <svg width="200" height="240" viewBox="0 0 200 240" className="avatar-svg">
        {/* SVG Definitions - Gradients and Filters */}
        <defs>
          {/* Arc Reactor Radial Gradient */}
          <radialGradient id="reactorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={MCU_COLORS.reactorCore} />
            <stop offset="40%" stopColor={reactorGlowColor[state] || MCU_COLORS.reactorBlue} />
            <stop offset="100%" stopColor="#0099CC" stopOpacity="0.6" />
          </radialGradient>

          {/* Eye Glow Filter */}
          <filter id="eyeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Arc Reactor Glow Filter */}
          <filter id="arcGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gold Metallic Gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={MCU_COLORS.goldHighlight} />
            <stop offset="50%" stopColor={MCU_COLORS.gold} />
            <stop offset="100%" stopColor={MCU_COLORS.goldDark} />
          </linearGradient>

          {/* Red Armor Gradient */}
          <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={MCU_COLORS.armorRedHighlight} />
            <stop offset="50%" stopColor={MCU_COLORS.armorRed} />
            <stop offset="100%" stopColor={MCU_COLORS.armorRedDark} />
          </linearGradient>
        </defs>

        {/* Chest Plate & Shoulders */}
        <g className="chest">
          {/* Main Chest Plate */}
          <path
            d="M 35 145 L 45 125 L 155 125 L 165 145 L 165 220 Q 165 235 150 235 L 50 235 Q 35 235 35 220 Z"
            fill="url(#redGradient)"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />
          
          {/* Chest Panel Lines */}
          <path
            d="M 100 125 L 100 145"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 55 140 L 75 150 M 145 140 L 125 150"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
            fill="none"
          />
          
          {/* Gold Chest Trim */}
          <path
            d="M 45 125 L 155 125"
            stroke={MCU_COLORS.gold}
            strokeWidth="3"
            fill="none"
          />
          
          {/* Shoulder Armor - Left */}
          <ellipse
            cx="30"
            cy="140"
            rx="18"
            ry="25"
            fill="url(#redGradient)"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />
          <path
            d="M 20 130 L 40 130"
            stroke={MCU_COLORS.gold}
            strokeWidth="2"
          />
          
          {/* Shoulder Armor - Right */}
          <ellipse
            cx="170"
            cy="140"
            rx="18"
            ry="25"
            fill="url(#redGradient)"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />
          <path
            d="M 160 130 L 180 130"
            stroke={MCU_COLORS.gold}
            strokeWidth="2"
          />

          {/* Arc Reactor */}
          <g className="arc-reactor" filter="url(#arcGlow)">
            {/* Outer Gold Ring */}
            <circle
              cx="100"
              cy="175"
              r="22"
              fill="none"
              stroke={MCU_COLORS.goldDark}
              strokeWidth="3"
            />
            
            {/* 8 Triangular Segments */}
            <motion.g
              animate={reactorAnimation[state] || reactorAnimation.idle}
              transition={reactorTransition[state] || reactorTransition.idle}
              style={{ transformOrigin: '100px 175px' }}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <path
                  key={i}
                  d={`M 100 175 L ${100 + 15 * Math.cos((angle - 15) * Math.PI / 180)} ${175 + 15 * Math.sin((angle - 15) * Math.PI / 180)} L ${100 + 15 * Math.cos((angle + 15) * Math.PI / 180)} ${175 + 15 * Math.sin((angle + 15) * Math.PI / 180)} Z`}
                  fill={reactorGlowColor[state] || MCU_COLORS.reactorBlue}
                  opacity="0.8"
                />
              ))}
            </motion.g>
            
            {/* Middle Ring */}
            <circle
              cx="100"
              cy="175"
              r="12"
              fill="none"
              stroke={MCU_COLORS.reactorRing}
              strokeWidth="2"
            />
            
            {/* Inner Ring */}
            <circle
              cx="100"
              cy="175"
              r="8"
              fill="none"
              stroke={reactorGlowColor[state] || MCU_COLORS.reactorBlue}
              strokeWidth="1.5"
            />
            
            {/* Core Glow */}
            <motion.circle
              cx="100"
              cy="175"
              r="5"
              fill="url(#reactorGlow)"
              animate={{
                opacity: state === 'thinking' ? [0.8, 1, 0.8] : 1,
              }}
              transition={{
                duration: 0.6,
                repeat: state === 'thinking' ? Infinity : 0,
              }}
            />
          </g>
        </g>

        {/* Neck Mechanism */}
        <g className="neck">
          <rect
            x="75"
            y="105"
            width="50"
            height="25"
            rx="5"
            fill={MCU_COLORS.armorRedDark}
          />
          <path
            d="M 80 110 L 120 110 M 80 120 L 120 120"
            stroke={MCU_COLORS.gold}
            strokeWidth="1"
            opacity="0.6"
          />
        </g>

        {/* Helmet */}
        <g className="helmet">
          {/* Helmet Crown (Red Dome) */}
          <path
            d="M 40 75 Q 40 20 100 15 Q 160 20 160 75 L 160 85 L 40 85 Z"
            fill="url(#redGradient)"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />
          
          {/* Forehead Arc Detail */}
          <path
            d="M 55 55 Q 100 40 145 55"
            stroke={MCU_COLORS.gold}
            strokeWidth="2"
            fill="none"
          />
          
          {/* Panel Lines on Crown */}
          <path
            d="M 100 20 L 100 50"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />
          <path
            d="M 60 45 L 75 65 M 140 45 L 125 65"
            stroke={MCU_COLORS.armorRedDark}
            strokeWidth="1"
          />

          {/* Trapezoidal Gold Faceplate */}
          <path
            d="M 55 55 L 45 105 L 70 115 L 100 118 L 130 115 L 155 105 L 145 55 Q 100 45 55 55"
            fill="url(#goldGradient)"
            stroke={MCU_COLORS.goldDark}
            strokeWidth="1.5"
          />
          
          {/* Central Vertical Seam Line */}
          <path
            d="M 100 52 L 100 118"
            stroke={MCU_COLORS.goldDark}
            strokeWidth="1"
            opacity="0.6"
          />
          
          {/* Cheek Panel Lines */}
          <path
            d="M 55 70 L 65 100 M 145 70 L 135 100"
            stroke={MCU_COLORS.goldDark}
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Eye Slits - Horizontal Glowing Rectangles */}
          <g className="eyes" filter="url(#eyeGlow)">
            {/* Left Eye Slit */}
            <motion.rect
              x="60"
              y="70"
              width="25"
              height="8"
              rx="2"
              fill={MCU_COLORS.eyeCore}
              animate={eyeAnimation[state] || eyeAnimation.idle}
              transition={eyeTransition[state] || eyeTransition.idle}
            />
            {/* Left Eye Glow Overlay */}
            <rect
              x="60"
              y="70"
              width="25"
              height="8"
              rx="2"
              fill={MCU_COLORS.eyeGlow}
              opacity="0.5"
            />
            
            {/* Right Eye Slit */}
            <motion.rect
              x="115"
              y="70"
              width="25"
              height="8"
              rx="2"
              fill={MCU_COLORS.eyeCore}
              animate={eyeAnimation[state] || eyeAnimation.idle}
              transition={eyeTransition[state] || eyeTransition.idle}
            />
            {/* Right Eye Glow Overlay */}
            <rect
              x="115"
              y="70"
              width="25"
              height="8"
              rx="2"
              fill={MCU_COLORS.eyeGlow}
              opacity="0.5"
            />
          </g>

          {/* Jaw/Chin Section */}
          <path
            d="M 70 115 L 75 108 L 100 105 L 125 108 L 130 115"
            stroke={MCU_COLORS.goldDark}
            strokeWidth="1"
            fill="none"
          />
        </g>
      </svg>

      {/* Loading spinner for thinking state */}
      {state === 'thinking' && (
        <motion.div
          className="thinking-spinner"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          ⟳
        </motion.div>
      )}
    </motion.div>
  );
};

export default IronManAvatar;
