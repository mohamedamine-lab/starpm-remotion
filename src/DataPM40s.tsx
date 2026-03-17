import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';

// Brand colors
const COLORS = {
  bg: '#0B0514',
  surface: '#140A20',
  accent: '#C6F135',
  secondary: '#FF4D8D',
  text: '#F5F0FF',
  muted: '#8B7FA8',
  amber: '#FFB347',
};

const FONT = 'Inter, system-ui, -apple-system, sans-serif';

// ===== SCENE 1: Problem =====
const Scene1Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clockOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const clockScale = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });

  // Clock hands rotation
  const minuteRotation = interpolate(frame, [0, 90], [0, 360]);
  const hourRotation = interpolate(frame, [0, 90], [0, 60]);

  const words = ['Des', 'heures', 'perdues', 'sur', 'vos', 'documents', 'de', 'projet.'];
  const wordDelay = 4;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      {/* Clock icon */}
      <div style={{ opacity: clockOpacity, transform: `scale(${clockScale})`, marginBottom: 40 }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="55" stroke={COLORS.amber} strokeWidth="3" fill="none" opacity={0.6} />
          <circle cx="60" cy="60" r="50" stroke={COLORS.secondary} strokeWidth="1.5" fill="none" opacity={0.3} />
          {/* Hour hand */}
          <line
            x1="60" y1="60" x2={60 + 25 * Math.sin((hourRotation * Math.PI) / 180)} y2={60 - 25 * Math.cos((hourRotation * Math.PI) / 180)}
            stroke={COLORS.amber} strokeWidth="3" strokeLinecap="round"
          />
          {/* Minute hand */}
          <line
            x1="60" y1="60" x2={60 + 35 * Math.sin((minuteRotation * Math.PI) / 180)} y2={60 - 35 * Math.cos((minuteRotation * Math.PI) / 180)}
            stroke={COLORS.secondary} strokeWidth="2" strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="4" fill={COLORS.amber} />
        </svg>
      </div>

      {/* Text word by word */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, maxWidth: 900 }}>
        {words.map((word, i) => {
          const wordOpacity = interpolate(frame, [15 + i * wordDelay, 20 + i * wordDelay], [0, 1], { extrapolateRight: 'clamp' });
          const wordY = interpolate(frame, [15 + i * wordDelay, 22 + i * wordDelay], [20, 0], { extrapolateRight: 'clamp' });
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontSize: 52,
                fontWeight: 700,
                color: word === 'heures' || word === 'perdues' ? COLORS.secondary : COLORS.text,
                opacity: wordOpacity,
                transform: `translateY(${wordY}px)`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===== SCENE 2: Document Cards =====
const DocumentCard: React.FC<{ icon: string; label: string; delay: number }> = ({ icon, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 10, stiffness: 60 } });
  const x = interpolate(appear, [0, 1], [200, 0]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '20px 36px',
        borderRadius: 16,
        border: `2px solid ${COLORS.accent}`,
        backgroundColor: COLORS.surface,
        opacity: appear,
        transform: `translateX(${x}px)`,
        marginBottom: 16,
      }}
    >
      <span style={{ fontSize: 40 }}>{icon}</span>
      <span style={{ fontFamily: FONT, fontSize: 32, fontWeight: 600, color: COLORS.text }}>{label}</span>
    </div>
  );
};

const Scene2Cards: React.FC = () => {
  const cards = [
    { icon: '📋', label: 'Charte de Projet' },
    { icon: '📊', label: 'Framework KPI' },
    { icon: '🔧', label: 'Spécification Technique' },
    { icon: '🎯', label: 'Présentation Stakeholders' },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {cards.map((c, i) => (
          <DocumentCard key={i} icon={c.icon} label={c.label} delay={i * 12} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===== SCENE 3: Brand Reveal =====
const Scene3Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const letters = 'DataPM'.split('');
  const taglineOpacity = interpolate(frame, [40, 55], [0, 1], { extrapolateRight: 'clamp' });
  const pulseScale = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.95, 1.05]);

  // Glow intensity
  const glowIntensity = interpolate(frame, [20, 50], [0, 30], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 30, transform: `scale(${pulseScale})` }}>
        {letters.map((l, i) => {
          const s = spring({ frame: Math.max(0, frame - i * 4), fps, config: { damping: 8, stiffness: 100 } });
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontSize: 110,
                fontWeight: 800,
                color: COLORS.accent,
                opacity: s,
                transform: `scale(${s}) translateY(${(1 - s) * 40}px)`,
                textShadow: `0 0 ${glowIntensity}px ${COLORS.accent}`,
              }}
            >
              {l}
            </span>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 42,
          color: COLORS.text,
          opacity: taglineOpacity,
          fontWeight: 400,
        }}
      >
        change tout ça.
      </div>
    </AbsoluteFill>
  );
};

// ===== SCENE 4: Demo Form =====
const Scene4Demo: React.FC = () => {
  const frame = useCurrentFrame();

  const projectName = 'Migration Data Warehouse';
  const contextText = 'Migration Snowflake, 6 mois, équipe de 3...';
  const nameChars = Math.min(Math.floor(frame / 2), projectName.length);
  const contextChars = Math.max(0, Math.min(Math.floor((frame - 60) / 2), contextText.length));

  // Right side document lines
  const docLines = [
    '# Project Charter',
    '',
    '## Executive Summary',
    'Migration du Data Warehouse existant vers',
    'Snowflake Cloud Platform.',
    '',
    '## Périmètre',
    '- 45 tables critiques',
    '- 3 environnements (dev, staging, prod)',
    '',
    '## Timeline: 6 mois',
  ];

  const highlightOpacity = interpolate(frame, [80, 95], [0, 1], { extrapolateRight: 'clamp' });
  const docProgress = interpolate(frame, [90, 280], [0, docLines.length], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, display: 'flex', flexDirection: 'row' }}>
      {/* Left: Form */}
      <div style={{ flex: 1, padding: 80, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONT, fontSize: 18, color: COLORS.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 2 }}>
          Projet
        </div>
        <div
          style={{
            fontFamily: FONT, fontSize: 28, color: COLORS.text, padding: '16px 24px',
            borderRadius: 12, border: `1px solid ${COLORS.muted}40`, backgroundColor: `${COLORS.surface}`,
            marginBottom: 30, minHeight: 60,
          }}
        >
          {projectName.slice(0, nameChars)}
          {nameChars < projectName.length && <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0, color: COLORS.accent }}>|</span>}
        </div>

        <div style={{ fontFamily: FONT, fontSize: 18, color: COLORS.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 2 }}>
          Contexte
        </div>
        <div
          style={{
            fontFamily: FONT, fontSize: 22, color: COLORS.text, padding: '16px 24px',
            borderRadius: 12, border: `1px solid ${COLORS.muted}40`, backgroundColor: COLORS.surface,
            marginBottom: 30, minHeight: 80,
          }}
        >
          {contextText.slice(0, contextChars)}
          {contextChars > 0 && contextChars < contextText.length && <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0, color: COLORS.accent }}>|</span>}
        </div>

        <div style={{ fontFamily: FONT, fontSize: 18, color: COLORS.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 2 }}>
          Type de document
        </div>
        <div
          style={{
            fontFamily: FONT, fontSize: 26, fontWeight: 600, color: COLORS.accent, padding: '16px 24px',
            borderRadius: 12, border: `2px solid ${COLORS.accent}`, backgroundColor: COLORS.surface,
            opacity: highlightOpacity,
            boxShadow: `0 0 ${20 * highlightOpacity}px ${COLORS.accent}40`,
          }}
        >
          📋 Project Charter
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: 2, backgroundColor: `${COLORS.accent}30`, margin: '80px 0' }} />

      {/* Right: Document output */}
      <div style={{ flex: 1, padding: 80, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {docLines.slice(0, Math.floor(docProgress)).map((line, i) => {
          const lineOpacity = interpolate(docProgress - i, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const isHeader = line.startsWith('#');
          const isBullet = line.startsWith('-');
          return (
            <div
              key={i}
              style={{
                fontFamily: 'monospace',
                fontSize: isHeader ? (line.startsWith('##') ? 24 : 30) : 20,
                fontWeight: isHeader ? 700 : 400,
                color: isHeader ? COLORS.accent : isBullet ? COLORS.text : `${COLORS.text}CC`,
                opacity: lineOpacity,
                marginBottom: line === '' ? 12 : 6,
                paddingLeft: isBullet ? 20 : 0,
              }}
            >
              {line.replace(/^#+\s*/, '')}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===== SCENE 5: Artifact Showcase =====
const ArtifactCard: React.FC<{ icon: string; name: string; delay: number }> = ({ icon, name, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 10, stiffness: 70 } });

  return (
    <div
      style={{
        width: 380,
        height: 220,
        borderRadius: 20,
        border: `2px solid ${COLORS.accent}60`,
        backgroundColor: COLORS.surface,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        opacity: s,
        transform: `scale(${s})`,
      }}
    >
      <span style={{ fontSize: 52 }}>{icon}</span>
      <span style={{ fontFamily: FONT, fontSize: 26, fontWeight: 600, color: COLORS.text }}>{name}</span>
      <span style={{ fontFamily: FONT, fontSize: 18, color: COLORS.accent }}>Généré en 8s ⚡</span>
    </div>
  );
};

const Scene5Artifacts: React.FC = () => {
  const artifacts = [
    { icon: '📋', name: 'Charter' },
    { icon: '📊', name: 'KPI Framework' },
    { icon: '💻', name: 'Data Spec' },
    { icon: '🎯', name: 'Stakeholder Deck' },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        {artifacts.map((a, i) => (
          <ArtifactCard key={i} icon={a.icon} name={a.name} delay={i * 8} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ===== SCENE 6: Quality Closeup =====
const Scene6Quality: React.FC = () => {
  const frame = useCurrentFrame();

  const contentLines = [
    'Executive Summary',
    'Le projet vise à migrer l\'infrastructure...',
    '',
    'Stakeholders',
    '• Product Owner — Marie Dupont',
    '• Tech Lead — Jean Martin',
    '• Data Engineer — Sophie Bernard',
    '',
    'Matrice RACI',
    '┌─────────────┬──────┬──────┬──────┐',
    '│ Tâche       │  R   │  A   │  C   │',
    '├─────────────┼──────┼──────┼──────┤',
    '│ Migration   │  DE  │  PO  │  TL  │',
    '│ Tests       │  DE  │  TL  │  PO  │',
    '└─────────────┴──────┴──────┴──────┘',
  ];

  const progress = interpolate(frame, [0, 180], [0, contentLines.length], { extrapolateRight: 'clamp' });
  const overlayOpacity = interpolate(frame, [140, 190], [0, 0.7], { extrapolateRight: 'clamp' });
  const textOverlayOpacity = interpolate(frame, [150, 180], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Document content */}
      <div style={{ padding: '80px 200px' }}>
        <div style={{
          padding: 40, borderRadius: 16, border: `1px solid ${COLORS.accent}30`,
          backgroundColor: COLORS.surface, minHeight: 600,
        }}>
          <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 700, color: COLORS.accent, marginBottom: 30 }}>
            📋 Project Charter
          </div>
          {contentLines.slice(0, Math.floor(progress)).map((line, i) => {
            const lineOp = interpolate(progress - i, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const isHeader = !line.startsWith('•') && !line.startsWith('┌') && !line.startsWith('│') && !line.startsWith('├') && !line.startsWith('└') && line !== '' && !line.startsWith('Le projet');
            return (
              <div key={i} style={{
                fontFamily: line.includes('┌') || line.includes('│') || line.includes('├') || line.includes('└') ? 'monospace' : FONT,
                fontSize: isHeader ? 24 : 18,
                fontWeight: isHeader ? 600 : 400,
                color: isHeader ? COLORS.text : `${COLORS.text}AA`,
                opacity: lineOp,
                marginBottom: line === '' ? 16 : 4,
                letterSpacing: (line.includes('┌') || line.includes('│')) ? 1 : 0,
              }}>
                {line}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gradient overlay */}
      <AbsoluteFill style={{
        background: `linear-gradient(transparent 30%, ${COLORS.bg} 90%)`,
        opacity: overlayOpacity,
      }} />

      {/* Text overlay */}
      <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120 }}>
        <div style={{
          fontFamily: FONT, fontSize: 56, fontWeight: 800, color: COLORS.accent,
          opacity: textOverlayOpacity, textAlign: 'center',
          textShadow: `0 0 40px ${COLORS.accent}60`,
        }}>
          Qualité PMO. En secondes.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ===== SCENE 7: CTA =====
const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 10, stiffness: 60 } });
  const urlOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: 'clamp' });
  const buttonOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: 'clamp' });
  const taglineOpacity = interpolate(frame, [40, 55], [0, 1], { extrapolateRight: 'clamp' });
  const buttonPulse = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.97, 1.03]);
  const fadeOut = interpolate(frame, [75, 90], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center', opacity: fadeOut }}>
      <div style={{
        fontFamily: FONT, fontSize: 90, fontWeight: 800, color: COLORS.accent,
        transform: `scale(${logoScale})`, marginBottom: 30,
        textShadow: `0 0 50px ${COLORS.accent}40`,
      }}>
        DataPM
      </div>

      <div style={{
        fontFamily: FONT, fontSize: 22, color: COLORS.muted, opacity: urlOpacity, marginBottom: 24,
      }}>
        datapm-toolkit-v10.vercel.app
      </div>

      <div style={{
        fontFamily: FONT, fontSize: 28, fontWeight: 600, color: COLORS.bg,
        backgroundColor: COLORS.accent, padding: '16px 48px', borderRadius: 50,
        opacity: buttonOpacity, transform: `scale(${buttonPulse})`,
        boxShadow: `0 0 30px ${COLORS.accent}50`,
      }}>
        Essayez gratuitement →
      </div>

      <div style={{
        fontFamily: FONT, fontSize: 28, color: COLORS.text, opacity: taglineOpacity,
        marginTop: 40, fontWeight: 300,
      }}>
        Livrez vos projets data plus vite.
      </div>
    </AbsoluteFill>
  );
};

// ===== MAIN COMPOSITION =====
export const DataPM40s: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  // Scene timings adapted to 35.9s voice (1077 frames at 30fps)
  // Scene 1: 0-3s (0-90)
  // Scene 2: 3-7s (90-210)
  // Scene 3: 7-10.5s (210-315)
  // Scene 4: 10.5-19.5s (315-585)
  // Scene 5: 19.5-26.5s (585-795)
  // Scene 6: 26.5-32.5s (795-975)
  // Scene 7: 32.5-36s (975-end)

  const S1 = 0;
  const S2 = 90;
  const S3 = 210;
  const S4 = 315;
  const S5 = 585;
  const S6 = 795;
  const S7 = 975;

  // Scene transitions (cross-fade)
  const getSceneOpacity = (start: number, end: number) => {
    const fadeIn = interpolate(frame, [start, start + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const fadeOut = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence from={S1} durationInFrames={S2 - S1 + 10}>
        <div style={{ opacity: getSceneOpacity(S1, S2), position: 'absolute', inset: 0 }}>
          <Scene1Problem />
        </div>
      </Sequence>

      <Sequence from={S2} durationInFrames={S3 - S2 + 10}>
        <div style={{ opacity: getSceneOpacity(S2, S3), position: 'absolute', inset: 0 }}>
          <Scene2Cards />
        </div>
      </Sequence>

      <Sequence from={S3} durationInFrames={S4 - S3 + 10}>
        <div style={{ opacity: getSceneOpacity(S3, S4), position: 'absolute', inset: 0 }}>
          <Scene3Brand />
        </div>
      </Sequence>

      <Sequence from={S4} durationInFrames={S5 - S4 + 10}>
        <div style={{ opacity: getSceneOpacity(S4, S5), position: 'absolute', inset: 0 }}>
          <Scene4Demo />
        </div>
      </Sequence>

      <Sequence from={S5} durationInFrames={S6 - S5 + 10}>
        <div style={{ opacity: getSceneOpacity(S5, S6), position: 'absolute', inset: 0 }}>
          <Scene5Artifacts />
        </div>
      </Sequence>

      <Sequence from={S6} durationInFrames={S7 - S6 + 10}>
        <div style={{ opacity: getSceneOpacity(S6, S7), position: 'absolute', inset: 0 }}>
          <Scene6Quality />
        </div>
      </Sequence>

      <Sequence from={S7} durationInFrames={durationInFrames - S7}>
        <div style={{ opacity: interpolate(frame, [S7, S7 + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), position: 'absolute', inset: 0 }}>
          <Scene7CTA />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
