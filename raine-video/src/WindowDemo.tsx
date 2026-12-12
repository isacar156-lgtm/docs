import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {fontFamily} from './fonts';

const mono = 'ui-monospace, Menlo, Consolas, monospace';

const Row: React.FC<{
  readonly plant: string;
  readonly time: string;
  readonly enterAt: number;
  readonly matchAt: number | null;
}> = ({plant, time, enterAt, matchAt}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [enterAt, enterAt + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const match =
    matchAt === null
      ? 0
      : interpolate(frame, [matchAt, matchAt + 18], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        padding: '0 20px',
        borderBottom: '2px solid #D4D4D4',
        fontFamily: mono,
        fontSize: 26,
        color: '#2B2B2B',
        opacity: enter,
        translate: `0px ${(1 - enter) * 16}px`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '8px 0',
          width: `${match * 100}%`,
          backgroundColor: '#C9D2FF',
          borderRadius: 8,
        }}
      />
      <span style={{position: 'relative'}}>{plant}</span>
      <span style={{position: 'relative'}}>{time}</span>
      <span
        style={{
          position: 'relative',
          padding: '4px 14px',
          borderRadius: 100,
          backgroundColor: '#3B4BD8',
          color: '#FFFFFF',
          fontSize: 20,
          fontWeight: 700,
          opacity: match,
        }}
      >
        AUTO
      </span>
    </div>
  );
};

const WindowDemoInner: React.FC = () => {
  const frame = useCurrentFrame();
  const caption = 'Schedule set. Your plants stay watered.';
  const typed = caption.slice(
    0,
    Math.floor(interpolate(frame, [60, 60 + caption.length * 3], [0, caption.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })),
  );

  return (
    <>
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
      <Interactive.Div
        name="Tag"
        style={{
          position: 'absolute',
          left: 160,
          top: 70,
          padding: '8px 22px',
          borderRadius: 100,
          backgroundColor: '#8F9CFF',
          border: '2px solid #3B4BD8',
          fontFamily,
          fontSize: 26,
          color: '#1B2380',
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        Smart Watering
      </Interactive.Div>
      <Interactive.Div
        name="Window"
        style={{
          position: 'absolute',
          left: 160,
          top: 130,
          width: 960,
          height: 360,
          backgroundColor: '#EDEDED',
          border: '3px solid #111111',
          borderRadius: 16,
          boxShadow: '12px 12px 0 #111111',
          overflow: 'hidden',
          opacity: interpolate(frame, [4, 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          translate: interpolate(frame, [4, 20], ['0px 50px', '0px 0px'], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: 70,
            padding: '0 24px',
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: '#111111',
          }}
        >
          <span>WATERING PLAN</span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 20,
              fontWeight: 400,
              padding: '4px 16px',
              borderRadius: 100,
              border: '2px solid #9A9A9A',
              color: '#555555',
            }}
          >
            interval: 1 day
          </span>
        </div>
        <Row plant="basil" time="13:00 · 2 min" enterAt={24} matchAt={90} />
        <Row plant="mint" time="13:00 · 2 min" enterAt={32} matchAt={102} />
        <Row plant="tomato" time="13:00 · 3 min" enterAt={40} matchAt={114} />
        <Row plant="rosemary" time="13:00 · 1 min" enterAt={48} matchAt={null} />
      </Interactive.Div>
      <Interactive.Div
        name="Caption pill"
        style={{
          position: 'absolute',
          left: 160,
          top: 560,
          width: 960,
          height: 70,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '0 22px',
          boxSizing: 'border-box',
          backgroundColor: '#111111',
          borderRadius: 100,
          fontFamily,
          fontSize: 30,
          color: '#FFFFFF',
          opacity: interpolate(frame, [30, 44], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 100,
            backgroundColor: '#BEF264',
            color: '#111111',
            fontSize: 22,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ✓
        </div>
        <span>{typed}</span>
      </Interactive.Div>
    </>
  );
};

export const WindowDemo = Interactive.create({
  Component: WindowDemoInner,
  layout: 'absolute-fill',
  schema: {},
});
