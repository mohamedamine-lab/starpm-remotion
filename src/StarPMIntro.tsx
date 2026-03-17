import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

const COLORS = {
  bg: '#0B0514',
  accent: '#C6F135',
  secondary: '#FF4D8D',
  text: '#F5F0FF',
  muted: '#9B8FB8',
};

const LETTERS = 'StarPM'.split('');

const PRODUCTS = [
  { name: 'DataPM', icon: '📋', color: '#C6F135', desc: 'AI artifacts for data projects' },
  { name: 'PostPM', icon: '📊', color: '#FF4D8D', desc: 'Post-mortem automation' },
  { name: '+', icon: '✨', color: '#9B8FB8', desc: 'Coming soon' },
];

export const StarPMIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Letters assemble (frames 0-60)
  // Phase 2: Tagline fades in (frames 50-80)
  const taglineOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [50, 70], [15, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 3: Product icons slide in (frames 80-140)
  // Phase 4: URL fades in (frames 150-180)
  const urlOpacity = interpolate(frame, [150, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Subtle background gradient animation
  const gradientAngle = interpolate(frame, [0, 210], [0, 360]);

  return (
    <AbsoluteFill style={{
      backgroundColor: COLORS.bg,
      backgroundImage: `radial-gradient(ellipse at 50% 50%, ${COLORS.accent}08 0%, transparent 70%)`,
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        width: 600, height: 600,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${COLORS.accent}0A, transparent)`,
        transform: `rotate(${gradientAngle}deg)`,
        top: '20%', left: '30%',
      }} />

      {/* Letter assembly */}
      <Sequence from={0} durationInFrames={210}>
        <div style={{
          position: 'absolute', top: '30%', left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 4,
        }}>
          {LETTERS.map((letter, i) => {
            const delay = i * 5;
            const letterSpring = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 150 } });
            const opacity = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const y = (1 - letterSpring) * 40;
            const isStar = i < 4; // "Star" in accent, "PM" in text

            return (
              <span key={i} style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 96,
                fontWeight: 900,
                color: isStar ? COLORS.accent : COLORS.text,
                opacity,
                transform: `translateY(${y}px)`,
                letterSpacing: -2,
                textShadow: isStar ? `0 0 40px ${COLORS.accent}44` : 'none',
              }}>
                {letter}
              </span>
            );
          })}
        </div>
      </Sequence>

      {/* Tagline */}
      <Sequence from={50} durationInFrames={160}>
        <div style={{
          position: 'absolute', top: '48%', left: 0, right: 0,
          textAlign: 'center',
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
        }}>
          <span style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 28,
            fontWeight: 400,
            color: COLORS.muted,
            letterSpacing: 2,
          }}>
            Tools built for data professionals
          </span>
        </div>
      </Sequence>

      {/* Product icons */}
      <Sequence from={80} durationInFrames={130}>
        <div style={{
          position: 'absolute', top: '60%', left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 40,
        }}>
          {PRODUCTS.map((product, i) => {
            const delay = i * 10;
            const slideX = spring({ frame: frame - 80 - delay, fps, config: { damping: 18, stiffness: 120 } });
            const opacity = interpolate(frame, [80 + delay, 90 + delay], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const startX = i === 0 ? -100 : i === 2 ? 100 : 0;

            return (
              <div key={i} style={{
                opacity,
                transform: `translateX(${(1 - slideX) * startX}px)`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                background: `${product.color}11`,
                border: `1px solid ${product.color}33`,
                borderRadius: 20, padding: '28px 36px', minWidth: 200,
              }}>
                <span style={{ fontSize: 48 }}>{product.icon}</span>
                <span style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 22, fontWeight: 700, color: product.color,
                }}>
                  {product.name}
                </span>
                <span style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 13, color: COLORS.muted, textAlign: 'center',
                }}>
                  {product.desc}
                </span>
              </div>
            );
          })}
        </div>
      </Sequence>

      {/* URL */}
      <Sequence from={150} durationInFrames={60}>
        <div style={{
          position: 'absolute', bottom: 80, left: 0, right: 0,
          textAlign: 'center', opacity: urlOpacity,
        }}>
          <span style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 20, color: COLORS.accent, fontWeight: 500,
            letterSpacing: 1, opacity: 0.7,
          }}>
            starpm.dev
          </span>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
