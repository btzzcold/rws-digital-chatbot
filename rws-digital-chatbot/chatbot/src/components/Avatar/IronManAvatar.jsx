import React from 'react';
import { motion } from 'framer-motion';
import './IronManAvatar.css';

const IronManAvatar = ({ state = 'idle' }) => {
  const expressions = {
    idle: { scale: 1, opacity: 1 },
    listening: { scale: 1.05, opacity: 1 },
    thinking: { scale: 0.95, opacity: 0.8 },
    speaking: { scale: 1, opacity: 1 },
    happy: { scale: 1.1, opacity: 1 },
    error: { scale: 0.9, opacity: 1 },
  };

  const eyeAnimation = {
    idle: { rotateY: 0 },
    thinking: { rotateY: [0, -10, 10, 0] },
    speaking: { rotateY: [0, -5, 5, 0] },
  };

  const mouthAnimation = {
    idle: { scaleY: 1 },
    speaking: { scaleY: [1, 1.3, 1, 1.3, 1] },
    happy: { scaleY: 1.5 },
  };

  const glowAnimation = {
    idle: { boxShadow: '0 0 20px rgba(255, 100, 0, 0.3)' },
    thinking: { boxShadow: '0 0 30px rgba(255, 150, 0, 0.6)' },
    speaking: { boxShadow: '0 0 25px rgba(255, 100, 0, 0.5)' },
    happy: { boxShadow: '0 0 35px rgba(0, 255, 0, 0.6)' },
    error: { boxShadow: '0 0 25px rgba(255, 0, 0, 0.6)' },
  };

  return (
    <motion.div
      className="iron-man-avatar"
      initial={expressions.idle}
      animate={expressions[state] || expressions.idle}
      transition={{ duration: 0.5 }}
      style={{
        ...glowAnimation[state],
        transition: 'box-shadow 0.5s ease',
      }}
    >
      <svg width="200" height="240" viewBox="0 0 200 240" className="avatar-svg">
        {/* Helmet */}
        <g className="helmet">
          <ellipse cx="100" cy="80" rx="50" ry="55" fill="#c41e3a" />
          <path d="M 50 80 L 60 60 L 140 60 L 150 80" fill="#a01829" />

          {/* Eyes */}
          <g className="eyes">
            <motion.ellipse
              cx="75"
              cy="75"
              rx="12"
              ry="16"
              fill="#ffff00"
              animate={eyeAnimation[state] || eyeAnimation.idle}
              transition={{ duration: 0.4, repeat: state === 'thinking' ? Infinity : 0 }}
            />
            <motion.ellipse
              cx="125"
              cy="75"
              rx="12"
              ry="16"
              fill="#ffff00"
              animate={eyeAnimation[state] || eyeAnimation.idle}
              transition={{ duration: 0.4, repeat: state === 'thinking' ? Infinity : 0 }}
            />
            {/* Pupils */}
            <circle cx="75" cy="77" r="6" fill="#000" />
            <circle cx="125" cy="77" r="6" fill="#000" />
          </g>

          {/* Mouth */}
          <g className="mouth">
            <motion.path
              d={state === 'happy' ? 'M 80 105 Q 100 115 120 105' : 'M 80 105 L 120 105'}
              stroke="#ffcc00"
              strokeWidth="3"
              fill="none"
              animate={mouthAnimation[state] || mouthAnimation.idle}
              transition={{ duration: 0.3, repeat: state === 'speaking' ? Infinity : 0 }}
            />
          </g>

          {/* Arc Reactor */}
          <g className="arc-reactor">
            <circle cx="100" cy="155" r="20" fill="none" stroke="#ff6400" strokeWidth="2" />
            <circle cx="100" cy="155" r="15" fill="none" stroke="#ffaa00" strokeWidth="1.5" />
            <motion.circle
              cx="100"
              cy="155"
              r="8"
              fill="#ffff00"
              animate={{
                r: state === 'thinking' ? [8, 12, 8] : 8,
                opacity: state === 'thinking' ? [0.8, 1, 0.8] : 1,
              }}
              transition={{
                duration: 0.6,
                repeat: state === 'thinking' ? Infinity : 0,
              }}
            />
          </g>

          {/* Facial Details */}
          <g className="details">
            <path d="M 70 90 L 75 95 M 130 90 L 125 95" stroke="#ffaa00" strokeWidth="2" />
          </g>
        </g>

        {/* Chest Plate */}
        <g className="chest">
          <rect x="40" y="140" width="120" height="80" rx="10" fill="#c41e3a" />
          <rect x="45" y="145" width="110" height="70" rx="8" fill="#a01829" />

          {/* Central Arc Reactor Indicator */}
          <motion.circle
            cx="100"
            cy="195"
            r="12"
            fill="#ff6400"
            animate={{
              r: state === 'speaking' ? [12, 15, 12] : 12,
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 0.4,
              repeat: state === 'speaking' ? Infinity : 0,
            }}
          />
        </g>

        {/* Shoulder Details */}
        <g className="shoulders">
          <circle cx="30" cy="150" r="15" fill="#c41e3a" opacity="0.7" />
          <circle cx="170" cy="150" r="15" fill="#c41e3a" opacity="0.7" />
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
