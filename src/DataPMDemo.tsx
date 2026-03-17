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
  surface: '#1A1028',
};

const PROJECT_NAME = 'Data Warehouse Migration';
const ARTIFACT_TYPE = 'Project Charter';

const CHARTER_LINES = [
  '# Project Charter — Data Warehouse Migration',
  '',
  '## 1. Executive Summary',
  'Migration of legacy data warehouse to Snowflake',
  'with zero downtime and full data integrity.',
  '',
  '## 2. Scope & Objectives',
  '- Migrate 500GB across 400 tables',
  '- Achieve < 100ms query latency',
  '- Enable real-time data pipelines',
  '',
  '## 3. Stakeholders & RACI',
  '| Role          | Name          | Resp |',
  '|---------------|---------------|------|',
  '| Sponsor       | Sarah Chen    | A    |',
  '| Lead Engineer | Alex Kim      | R    |',
];

/* ── Logo component ── */
const DataPMLogo: React.FC<{ opacity: number; scale: number }> = ({ opacity, scale }) => (
  <div style={{ opacity, transform: `scale(${scale})`, display: 'flex', alignItems: 'center', gap: 16 }}>
    <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
      <path d="M6 4C6 2.89543 6.89543 2 8 2H18L26 10V28C26 29.1046 25.1046 30 24 30H8C6.89543 30 6 29.1046 6 28V4Z" stroke={COLORS.accent} strokeWidth="1.5" fill="none"/>
      <path d="M18 2V10H26" stroke={COLORS.accent} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M11 16L15 20L21 14" stroke={COLORS.secondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 48, fontWeight: 800, letterSpacing: -1 }}>
      <span style={{ color: COLORS.accent }}>Data</span>
      <span style={{ color: COLORS.text }}>PM</span>
    </span>
  </div>
);

/* ── Typewriter text ── */
const Typewriter: React.FC<{ text: string; progress: number; style?: React.CSSProperties }> = ({ text, progress, style }) => {
  const chars = Math.floor(text.length * Math.min(1, progress));
  return (
    <span style={{ fontFamily: 'Inter, system-ui, sans-serif', ...style }}>
      {text.substring(0, chars)}
      {progress < 1 && <span style={{ opacity: Math.sin(Date.now() / 200) > 0 ? 1 : 0, color: COLORS.accent }}>|</span>}
    </span>
  );
};

/* ── Spinner ── */
const Spinner: React.FC<{ frame: number }> = ({ frame }) => {
  const rotation = (frame * 12) % 360;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 32, height: 32, border: `3px solid ${COLORS.surface}`,
        borderTopColor: COLORS.accent, borderRadius: '50%',
        transform: `rotate(${rotation}deg)`,
      }} />
      <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 24, color: COLORS.accent, fontWeight: 600 }}>
        Generating...
      </span>
    </div>
  );
};

/* ── Main Composition ── */
export const DataPMDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Logo fade in (frames 0-30)
  const logoOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoScale = interpolate(frame, [0, 20], [0.8, 1], { extrapolateRight: 'clamp' });

  // Phase 2: Form appears (frames 30-60)
  const formOpacity = interpolate(frame, [30, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const formY = interpolate(frame, [30, 45], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const typeProgress = interpolate(frame, [35, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 3: Artifact card glow (frames 60-90)
  const cardOpacity = interpolate(frame, [60, 68], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(frame, [68, 80, 88], [0, 1, 0.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 4: Spinner (frames 90-120)
  const spinnerOpacity = interpolate(frame, [90, 95, 118, 122], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 5: Document slides up (frames 120-180)
  const docY = spring({ frame: frame - 120, fps, config: { damping: 20, stiffness: 100 } });
  const docOpacity = interpolate(frame, [120, 128], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const visibleLines = interpolate(frame, [125, 175], [0, CHARTER_LINES.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 6: Badge & button (frames 180-210)
  const badgeScale = spring({ frame: frame - 180, fps, config: { damping: 12, stiffness: 200 } });
  const badgeOpacity = interpolate(frame, [180, 185], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const buttonPulse = Math.sin((frame - 190) * 0.15) * 0.03 + 1;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, padding: 80, justifyContent: 'center' }}>
      {/* Logo */}
      <Sequence from={0} durationInFrames={210}>
        <div style={{ position: 'absolute', top: 60, left: 80 }}>
          <DataPMLogo opacity={logoOpacity} scale={logoScale} />
        </div>
      </Sequence>

      {/* Form section */}
      <Sequence from={30} durationInFrames={180}>
        <div style={{
          position: 'absolute', top: 180, left: 80, right: 80,
          opacity: formOpacity, transform: `translateY(${formY}px)`,
        }}>
          {/* Project name input */}
          <div style={{
            background: COLORS.surface, border: `1px solid ${COLORS.accent}33`,
            borderRadius: 16, padding: '20px 28px', marginBottom: 20,
          }}>
            <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 8, fontFamily: 'Inter, system-ui, sans-serif' }}>
              Project Name
            </div>
            <Typewriter text={PROJECT_NAME} progress={typeProgress}
              style={{ fontSize: 28, color: COLORS.text, fontWeight: 600 }} />
          </div>

          {/* Artifact card */}
          {frame >= 60 && (
            <div style={{
              opacity: cardOpacity,
              background: COLORS.surface,
              border: `2px solid ${COLORS.accent}`,
              borderRadius: 16, padding: '24px 28px',
              boxShadow: `0 0 ${40 * glowIntensity}px ${COLORS.accent}44, 0 0 ${80 * glowIntensity}px ${COLORS.accent}22`,
              display: 'flex', alignItems: 'center', gap: 16,
            }}>
              <span style={{ fontSize: 36 }}>📋</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, fontFamily: 'Inter, system-ui, sans-serif' }}>
                  {ARTIFACT_TYPE}
                </div>
                <div style={{ fontSize: 14, color: COLORS.muted, fontFamily: 'Inter, system-ui, sans-serif' }}>
                  Full charter with scope, RACI, risks, timeline
                </div>
              </div>
              <div style={{
                marginLeft: 'auto', width: 28, height: 28, borderRadius: '50%',
                backgroundColor: COLORS.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: COLORS.bg, fontSize: 16, fontWeight: 900 }}>✓</span>
              </div>
            </div>
          )}
        </div>
      </Sequence>

      {/* Spinner */}
      <Sequence from={90} durationInFrames={35}>
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)', opacity: spinnerOpacity,
        }}>
          <Spinner frame={frame} />
        </div>
      </Sequence>

      {/* Document result */}
      <Sequence from={120} durationInFrames={90}>
        <div style={{
          position: 'absolute', top: 180, left: 120, right: 120, bottom: 120,
          opacity: docOpacity,
          transform: `translateY(${(1 - docY) * 60}px)`,
          background: COLORS.surface,
          border: `1px solid ${COLORS.accent}33`,
          borderRadius: 20,
          padding: '36px 40px',
          overflow: 'hidden',
        }}>
          {CHARTER_LINES.slice(0, Math.floor(visibleLines)).map((line, i) => {
            if (line === '') return <div key={i} style={{ height: 12 }} />;
            const isH1 = line.startsWith('# ');
            const isH2 = line.startsWith('## ');
            const isTableHeader = line.startsWith('|') && line.includes('Role');
            const isTableRow = line.startsWith('|') && !isTableHeader && !line.startsWith('|--');
            const isTableSep = line.startsWith('|--');
            const isBullet = line.startsWith('- ');

            if (isTableSep) return null;

            return (
              <div key={i} style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: isH1 ? 26 : isH2 ? 20 : 15,
                fontWeight: isH1 || isH2 ? 700 : isTableHeader ? 600 : 400,
                color: isH1 ? COLORS.accent : isH2 ? COLORS.text : isBullet ? COLORS.text : isTableHeader ? COLORS.accent : COLORS.muted,
                marginBottom: isH1 ? 16 : isH2 ? 12 : 4,
                marginTop: isH2 ? 20 : 0,
                paddingLeft: isBullet ? 16 : isTableHeader || isTableRow ? 8 : 0,
                borderBottom: isH1 ? `1px solid ${COLORS.accent}33` : 'none',
                paddingBottom: isH1 ? 8 : 0,
                ...(isTableHeader || isTableRow ? { fontFamily: '"SF Mono", Consolas, monospace', fontSize: 13 } : {}),
              }}>
                {line.replace(/^#{1,3} /, '').replace(/^- /, '• ')}
              </div>
            );
          })}
        </div>
      </Sequence>

      {/* Badge & download button */}
      <Sequence from={180} durationInFrames={30}>
        <div style={{
          position: 'absolute', bottom: 80, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 20, alignItems: 'center',
        }}>
          {/* Badge */}
          <div style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            background: `${COLORS.accent}22`,
            border: `1px solid ${COLORS.accent}66`,
            borderRadius: 12, padding: '12px 24px',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ fontSize: 20 }}>⚡</span>
            <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, fontWeight: 700, color: COLORS.accent }}>
              Generated in 8s
            </span>
          </div>

          {/* Download button */}
          {frame >= 190 && (
            <div style={{
              transform: `scale(${buttonPulse})`,
              background: COLORS.accent,
              borderRadius: 12, padding: '12px 28px',
              boxShadow: `0 0 20px ${COLORS.accent}44`,
            }}>
              <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 16, fontWeight: 700, color: COLORS.bg }}>
                📄 Download DOCX
              </span>
            </div>
          )}
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
