import {Composition} from 'remotion';
import {RaineAd} from './RaineAd';
import {RaineWindowAd} from './RaineWindowAd';
import {WindowDemo} from './WindowDemo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RaineAd"
        component={RaineAd}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WindowDemo"
        component={WindowDemo}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="RaineWindowAd"
        component={RaineWindowAd}
        durationInFrames={540}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
