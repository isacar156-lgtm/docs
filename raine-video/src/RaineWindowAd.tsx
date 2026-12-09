import {Track} from 'remotion';
import {ChipsScene, ControllerScene, HookScene, OutroScene, ProductsScene} from './Scenes';

export const RaineWindowAd = () => {
  return (
    <>
      <Track name="Scenes">
        <HookScene name="Hook" durationInFrames={90} />
        <ControllerScene name="Controller" from={90} durationInFrames={150} />
        <ChipsScene name="Chips" from={240} durationInFrames={90} />
        <ProductsScene name="Products" from={330} durationInFrames={120} />
        <OutroScene name="Outro" from={450} durationInFrames={90} />
      </Track>
    </>
  );
};
