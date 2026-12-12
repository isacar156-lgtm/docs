import {fontFamily} from './fonts';
import type React from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';


type TextSceneProps = {
  readonly headline: string;
  readonly sub: string;
  readonly headlineSize: number;
};

const TextSceneInner: React.FC<TextSceneProps> = ({headline, sub, headlineSize}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        top: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 36,
        direction: 'rtl',
        textAlign: 'center',
        fontFamily,
      }}
    >
      <Interactive.Div
        name="Headline"
        style={{
          fontSize: headlineSize,
          lineHeight: 1.05,
          fontWeight: 800,
          opacity: interpolate(frame, [4, 22], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [4, 24], [0.9, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {headline}
      </Interactive.Div>
      <Interactive.Div
        name="Supporting line"
        style={{
          fontSize: 56,
          fontWeight: 400,
          opacity: interpolate(frame, [22, 40], [0, 0.85], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {sub}
      </Interactive.Div>
    </div>
  );
};

export const TextScene = Interactive.create({
  Component: TextSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    headline: {type: 'string', default: '', description: 'Headline'},
    sub: {type: 'string', default: '', description: 'Supporting line'},
    headlineSize: {type: 'number', default: 140, min: 40, max: 240, description: 'Headline size', hiddenFromList: false},
  },
});
