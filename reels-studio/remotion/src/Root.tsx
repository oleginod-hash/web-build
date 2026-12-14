import React from "react";
import { Composition, Still } from "remotion";
import { format } from "./styl";
import { Cover, PeniazeZNicoho, vypocitajMetadata, type VideoProps } from "./videa/peniaze-z-nicoho/Video";

const predvolene: VideoProps = { jazyk: "sk", vo: null };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="peniaze-z-nicoho"
      component={PeniazeZNicoho}
      width={format.sirka}
      height={format.vyska}
      fps={format.fps}
      durationInFrames={1}
      defaultProps={predvolene}
      calculateMetadata={vypocitajMetadata}
    />
    <Still id="peniaze-z-nicoho-cover" component={Cover} width={format.sirka} height={format.vyska} defaultProps={predvolene} />
  </>
);
