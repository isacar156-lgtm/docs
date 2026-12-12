import {fontFamily} from './fonts';
import type React from 'react';
import {Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';


type SceneProps = {
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly price: string;
  readonly image: string;
};

const SceneInner: React.FC<SceneProps> = ({kicker, title, subtitle, price, image}) => {
  const frame = useCurrentFrame();

  return (
    <>
      <Img
        name="Product photo"
        src={staticFile(image)}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1080,
          objectFit: 'cover',
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          scale: interpolate(frame, [0, 120], [1, 1.08], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1110,
          direction: 'rtl',
          textAlign: 'right',
          fontFamily,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <Interactive.Div
          name="Kicker"
          style={{
            fontSize: 44,
            fontWeight: 400,
            color: '#B4532A',
            opacity: interpolate(frame, [6, 20], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {kicker}
        </Interactive.Div>
        <Interactive.Div
          name="Title"
          style={{
            fontSize: 96,
            lineHeight: 1.05,
            fontWeight: 800,
            color: '#14301F',
            opacity: interpolate(frame, [10, 28], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [10, 28], ['0px 40px', '0px 0px'], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {title}
        </Interactive.Div>
        <Interactive.Div
          name="Subtitle"
          style={{
            fontSize: 48,
            fontWeight: 400,
            color: '#3C5A47',
            opacity: interpolate(frame, [20, 38], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {subtitle}
        </Interactive.Div>
        <Interactive.Div
          name="Price"
          style={{
            alignSelf: 'flex-start',
            marginTop: 20,
            padding: '14px 44px',
            borderRadius: 100,
            backgroundColor: '#14301F',
            color: '#FFFFFF',
            fontSize: 64,
            fontWeight: 800,
            direction: 'ltr',
            opacity: interpolate(frame, [30, 46], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            scale: interpolate(frame, [30, 46], [0.8, 1], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {price}
        </Interactive.Div>
      </div>
    </>
  );
};

export const ProductScene = Interactive.create({
  Component: SceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    kicker: {type: 'string', default: '', description: 'Kicker'},
    title: {type: 'string', default: '', description: 'Title'},
    subtitle: {type: 'string', default: '', description: 'Subtitle'},
    price: {type: 'string', default: '', description: 'Price'},
    image: {type: 'string', default: '', description: 'Image file in public/'},
  },
});
