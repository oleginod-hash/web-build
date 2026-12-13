import React from "react";
import { Composition, Still } from "remotion";
import testovaciaScena from "../../videa/_test/scena.json";
import { Cover } from "./Cover";
import { Reel, vypocitajMetadata, type ReelProps } from "./Reel";
import { format } from "./styl";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Reel"
      component={Reel}
      width={format.sirka}
      height={format.vyska}
      fps={format.fps}
      durationInFrames={1}
      defaultProps={testovaciaScena as ReelProps}
      calculateMetadata={vypocitajMetadata}
    />
    <Still id="Cover" component={Cover} width={format.sirka} height={format.vyska} defaultProps={testovaciaScena as ReelProps} />
  </>
);
