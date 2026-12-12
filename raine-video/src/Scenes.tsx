import type React from 'react';
import {Img, Interactive, staticFile} from 'remotion';
import {fontFamily} from './fonts';
import {Caption, CARD, GREEN, GridBg, INK, LIME, LIME_SOFT, mono, Tag, useEase} from './ui';

const hardCard = {
  backgroundColor: CARD,
  border: `3px solid ${INK}`,
  borderRadius: 16,
  boxShadow: `12px 12px 0 ${INK}`,
} as const;

const HookInner: React.FC = () => {
  const ease = useEase();
  return (
    <>
      <GridBg />
      <Tag text="RAINE" left={140} top={96} />
      <Interactive.Div
        name="Hook card"
        style={{
          ...hardCard,
          position: 'absolute',
          left: 140,
          top: 156,
          width: 1000,
          height: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily,
          fontSize: 124,
          fontWeight: 800,
          color: INK,
          direction: 'rtl',
          opacity: ease(4, 18),
          scale: 0.92 + 0.08 * ease(4, 22),
        }}
      >
        יוצאים לחופשה?
      </Interactive.Div>
      <Caption text="והצמחים נשארים בבית?" left={140} top={530} width={1000} startAt={30} />
    </>
  );
};

export const HookScene = Interactive.create({Component: HookInner, layout: 'absolute-fill', schema: {}});

const Row: React.FC<{
  readonly label: string;
  readonly value: string;
  readonly enterAt: number;
  readonly matchAt: number;
}> = ({label, value, enterAt, matchAt}) => {
  const ease = useEase();
  const enter = ease(enterAt, enterAt + 12);
  const match = ease(matchAt, matchAt + 18);
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 78,
        padding: '0 22px',
        borderBottom: '2px solid #D0D0D0',
        direction: 'rtl',
        fontFamily,
        fontSize: 34,
        color: '#222222',
        opacity: enter,
        translate: `0px ${(1 - enter) * 16}px`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '8px 0',
          width: `${match * 100}%`,
          backgroundColor: LIME_SOFT,
          borderRadius: 8,
        }}
      />
      <span style={{position: 'relative', fontWeight: 700}}>{label}</span>
      <span style={{position: 'relative', fontFamily: mono, direction: 'ltr', fontSize: 32}}>{value}</span>
      <span
        style={{
          position: 'relative',
          padding: '4px 16px',
          borderRadius: 100,
          backgroundColor: GREEN,
          color: LIME,
          fontSize: 22,
          fontWeight: 700,
          opacity: match,
        }}
      >
        אוטומטי
      </span>
    </div>
  );
};

const ControllerInner: React.FC = () => {
  const ease = useEase();
  return (
    <>
      <GridBg />
      <Tag text="בקר השקיה" left={80} top={46} />
      <Interactive.Div
        name="Controller window"
        style={{
          ...hardCard,
          position: 'absolute',
          left: 80,
          top: 106,
          width: 1120,
          height: 440,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'row',
          opacity: ease(4, 18),
          translate: `0px ${(1 - ease(4, 20)) * 50}px`,
        }}
      >
        <Img
          name="Controller photo"
          src={staticFile('controller.jpg')}
          style={{width: 440, height: 440, objectFit: 'cover', borderRight: `3px solid ${INK}`, flexShrink: 0}}
        />
        <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              direction: 'rtl',
              height: 92,
              padding: '0 22px',
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: INK,
            }}
          >
            <span>לוח השקיה</span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 400,
                padding: '4px 18px',
                borderRadius: 100,
                border: '2px solid #9A9A9A',
                color: '#555555',
              }}
            >
              חיישן לחות
            </span>
          </div>
          <Row label="שעה" value="13:00" enterAt={24} matchAt={80} />
          <Row label="זמן השקיה" value="02 min" enterAt={32} matchAt={92} />
          <Row label="מרווח" value="01 day" enterAt={40} matchAt={104} />
        </div>
      </Interactive.Div>
      <Caption text="בקר השקיה לחופשה, עם חיישן לחות" left={80} top={594} width={1120} startAt={50} />
    </>
  );
};

export const ControllerScene = Interactive.create({Component: ControllerInner, layout: 'absolute-fill', schema: {}});

const Chip: React.FC<{readonly text: string; readonly at: number; readonly dark: boolean}> = ({text, at, dark}) => {
  const ease = useEase();
  const p = ease(at, at + 14);
  return (
    <div
      style={{
        padding: '14px 40px',
        borderRadius: 100,
        border: `3px solid ${INK}`,
        boxShadow: `6px 6px 0 ${INK}`,
        backgroundColor: dark ? GREEN : LIME,
        color: dark ? LIME : GREEN,
        fontFamily,
        fontSize: 54,
        fontWeight: 700,
        direction: 'rtl',
        opacity: p,
        scale: 0.8 + 0.2 * p,
      }}
    >
      {text}
    </div>
  );
};

const ChipsInner: React.FC = () => {
  const ease = useEase();
  return (
    <>
      <GridBg />
      <Interactive.Div
        name="Chips"
        style={{
          position: 'absolute',
          left: 40,
          top: 150,
          width: 1200,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <Chip text="בקר" at={6} dark />
        <Chip text="חיישן לחות" at={16} dark={false} />
        <Chip text="צינור" at={26} dark={false} />
        <Chip text="טפטפות" at={36} dark />
      </Interactive.Div>
      <Interactive.Div
        name="Chips card"
        style={{
          ...hardCard,
          position: 'absolute',
          left: 190,
          top: 440,
          width: 900,
          height: 150,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily,
          fontSize: 66,
          fontWeight: 800,
          color: INK,
          direction: 'rtl',
          opacity: ease(40, 54),
          translate: `0px ${(1 - ease(40, 56)) * 30}px`,
        }}
      >
        אפשר להרחיב את המערכת
      </Interactive.Div>
    </>
  );
};

export const ChipsScene = Interactive.create({Component: ChipsInner, layout: 'absolute-fill', schema: {}});

const Tile: React.FC<{
  readonly title: string;
  readonly price: string;
  readonly image: string;
  readonly at: number;
}> = ({title, price, image, at}) => {
  const ease = useEase();
  const p = ease(at, at + 16);
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        padding: '18px 0',
        backgroundColor: '#FFFFFF',
        border: `3px solid ${INK}`,
        borderRadius: 12,
        direction: 'rtl',
        fontFamily,
        opacity: p,
        translate: `0px ${(1 - p) * 30}px`,
      }}
    >
      <Img name="Tile photo" src={staticFile(image)} style={{width: 270, height: 270, objectFit: 'cover', borderRadius: 8}} />
      <div style={{fontSize: 34, fontWeight: 800, color: INK}}>{title}</div>
      <div
        style={{
          padding: '4px 30px',
          borderRadius: 100,
          backgroundColor: GREEN,
          color: LIME,
          fontSize: 38,
          fontWeight: 800,
          direction: 'ltr',
        }}
      >
        {price}
      </div>
    </div>
  );
};

const ProductsInner: React.FC = () => {
  const ease = useEase();
  return (
    <>
      <GridBg />
      <Interactive.Div
        name="Products window"
        style={{
          ...hardCard,
          position: 'absolute',
          left: 190,
          top: 70,
          width: 900,
          height: 560,
          boxSizing: 'border-box',
          padding: 22,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: ease(4, 18),
          translate: `0px ${(1 - ease(4, 20)) * 50}px`,
        }}
      >
        <div
          style={{
            direction: 'rtl',
            fontFamily,
            fontSize: 30,
            fontWeight: 800,
            color: INK,
            textAlign: 'center',
          }}
        >
          המוצרים
        </div>
        <div style={{flex: 1, display: 'flex', gap: 22}}>
          <Tile title="בקר השקיה לחופשה" price="₪378" image="controller.jpg" at={20} />
          <Tile title="ערכת הרחבה" price="₪49" image="kit.png" at={34} />
        </div>
      </Interactive.Div>
    </>
  );
};

export const ProductsScene = Interactive.create({Component: ProductsInner, layout: 'absolute-fill', schema: {}});

const OutroInner: React.FC = () => {
  const ease = useEase();
  return (
    <>
      <GridBg />
      <Interactive.Div
        name="Brand pill"
        style={{
          position: 'absolute',
          left: 290,
          top: 220,
          width: 700,
          height: 190,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: LIME,
          border: `3px solid ${INK}`,
          borderRadius: 100,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily,
          fontSize: 124,
          fontWeight: 800,
          color: GREEN,
          opacity: ease(4, 18),
          scale: 0.9 + 0.1 * ease(4, 22),
        }}
      >
        RAINE
      </Interactive.Div>
      <Interactive.Div
        name="URL"
        style={{
          position: 'absolute',
          left: 0,
          width: 1280,
          top: 450,
          textAlign: 'center',
          fontFamily,
          fontSize: 56,
          fontWeight: 400,
          color: INK,
          opacity: ease(24, 40),
        }}
      >
        rainesmart.com
      </Interactive.Div>
    </>
  );
};

export const OutroScene = Interactive.create({Component: OutroInner, layout: 'absolute-fill', schema: {}});
