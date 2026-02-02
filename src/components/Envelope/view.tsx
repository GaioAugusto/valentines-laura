import React from "react";
import { EnvelopeShape, Letter, LidOne, LidTwo, Wrapper } from "./styles";
import { EnvelopeViewProps } from "./types";

type ComponentType = React.FC<EnvelopeViewProps>;

export const EnvelopeView: ComponentType = () => {
  return (
    <Wrapper>
      <LidOne className="lid-one" />
      <LidTwo className="lid-two" />
      <EnvelopeShape />
      <Letter className="letter">
        <p>Surprise! ❤︎⁠</p>
      </Letter>
    </Wrapper>
  );
};
