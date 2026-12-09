import {Track, useVideoConfig} from 'remotion';
import {ProductScene} from './Scene';
import {TextScene} from './TextScene';

export const RaineAd = () => {
  const {fps} = useVideoConfig();

  return (
    <>
      <Track name="Scenes">
        <TextScene
          name="Hook"
          durationInFrames={3 * fps}
          headline="יוצאים לחופשה?"
          headlineSize={140}
          sub="הצמחים ימשיכו לשתות"
          style={{backgroundColor: '#F4EFE6', color: '#14301F'}}
        />
        <ProductScene
          name="Watering controller"
          from={3 * fps}
          durationInFrames={5 * fps}
          kicker="RAINE"
          title="בקר השקיה לחופשה"
          subtitle="עם חיישן לחות"
          price="₪378"
          image="controller.jpg"
          style={{backgroundColor: '#F4EFE6'}}
        />
        <ProductScene
          name="Extension kit"
          from={8 * fps}
          durationInFrames={4 * fps}
          kicker="ערכת הרחבה"
          title="צינור + טפטפות"
          subtitle="10 מ׳ צינור + 10 טפטפות"
          price="₪49"
          image="kit.png"
          style={{backgroundColor: '#F4EFE6'}}
        />
        <TextScene
          name="Call to action"
          from={12 * fps}
          durationInFrames={3 * fps}
          headline="rainesmart.com"
          headlineSize={104}
          sub="RAINE"
          style={{backgroundColor: '#14301F', color: '#F4EFE6'}}
        />
      </Track>
    </>
  );
};
