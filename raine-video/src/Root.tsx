import {Composition} from 'remotion';
import {RaineAd} from './RaineAd';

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
    </>
  );
};
