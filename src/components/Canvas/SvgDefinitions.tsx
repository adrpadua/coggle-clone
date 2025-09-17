import React from 'react';

interface SvgDefinitionsProps {
  colors: string[];
}

const SvgDefinitions: React.FC<SvgDefinitionsProps> = ({ colors }) => (
  <defs>
    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
      <rect
        x="0"
        y="0"
        width="80"
        height="80"
        fill="var(--colorNeutralBackground2,#edebe9)"
        opacity="0.35"
      />
      <path
        d="M 80 0 L 0 0 0 80"
        fill="none"
        stroke="var(--colorNeutralStroke3,#d2d0ce)"
        strokeWidth="0.5"
      />
      <path
        d="M 40 0 L 40 80 M 0 40 L 80 40"
        fill="none"
        stroke="var(--colorNeutralStroke2,#c8c6c4)"
        strokeWidth="0.5"
        opacity="0.5"
      />
      <circle
        cx="40"
        cy="40"
        r="1.2"
        fill="var(--colorNeutralStroke1,#8a8886)"
        opacity="0.2"
      />
    </pattern>

    {colors.map((color, index) => (
      <marker
        key={`arrow-${index}`}
        id={`arrow-${color.replace('#', '')}`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 2 L 10 5 L 0 8 L 3 5 z" fill={color} opacity="0.8" />
      </marker>
    ))}

    <style>
      {`
        @keyframes drawPath {
          from {
            stroke-dashoffset: 1;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 0.7;
          }
        }

        .path-animated {
          animation: drawPath 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards,
                    fadeIn 0.4s ease-out forwards;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          filter: drop-shadow(0 0 8px currentColor);
        }

        .node-pop-in {
          animation: nodePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes nodePop {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}
    </style>
  </defs>
);

export default SvgDefinitions;
