import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {fontFamily} from './fonts';

export const INK = '#111111';
export const GREEN = '#14301F';
export const LIME = '#BEF264';
export const LIME_SOFT = '#E3F7B5';
export const CARD = '#EDEDED';
export const mono = 'ui-monospace, Menlo, Consolas, monospace';

export const useEase = () => {
  const frame = useCurrentFrame();
  return (from: number, to: number) =>
    interpolate(frame, [from, to], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
};

export const GridBg: React.FC = () => (
  <Interactive.Div
    name="Grid background"
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: '#C8C8C8',
      backgroundImage:
        'linear-gradient(#B4B4B4 2px, transparent 2px), linear-gradient(90deg, #B4B4B4 2px, transparent 2px)',
      backgroundSize: '48px 48px',
    }}
  />
);

export const Tag: React.FC<{readonly text: string; readonly left: number; readonly top: number}> = ({text, left, top}) => {
  const ease = useEase();
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        padding: '8px 24px',
        borderRadius: 100,
        backgroundColor: LIME,
        border: `2px solid ${GREEN}`,
        fontFamily,
        fontSize: 28,
        fontWeight: 700,
        color: GREEN,
        direction: 'rtl',
        opacity: ease(0, 12),
      }}
    >
      {text}
    </div>
  );
};

export const Caption: React.FC<{
  readonly text: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly startAt: number;
}> = ({text, left, top, width, startAt}) => {
  const frame = useCurrentFrame();
  const ease = useEase();
  const shown = Math.floor(
    interpolate(frame, [startAt + 10, startAt + 10 + text.length * 2], [0, text.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height: 76,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 18,
        padding: '0 26px',
        backgroundColor: INK,
        borderRadius: 100,
        fontFamily,
        fontSize: 34,
        color: '#FFFFFF',
        direction: 'rtl',
        opacity: ease(startAt, startAt + 12),
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 100,
          backgroundColor: LIME,
          color: INK,
          fontSize: 24,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        ✓
      </div>
      <span style={{flex: 1, textAlign: 'right'}}>{text.slice(0, shown)}</span>
    </div>
  );
};
