import { Composition } from 'remotion';
import { DataPMDemo } from './DataPMDemo';
import { StarPMIntro } from './StarPMIntro';
import { DataPM40s } from './DataPM40s';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DataPMDemo"
        component={DataPMDemo}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="StarPMIntro"
        component={StarPMIntro}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DataPM40s"
        component={DataPM40s}
        durationInFrames={1077}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
