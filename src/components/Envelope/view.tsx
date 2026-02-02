import React from "react";
import {
  EnvelopeShape,
  GlobalStyle,
  Letter,
  LidOne,
  LidTwo,
  Wrapper,
} from "./styles";
import { EnvelopeViewProps } from "./types";

type ComponentType = React.FC<EnvelopeViewProps>;

export const EnvelopeView: ComponentType = () => {
  return (
    <>
      <GlobalStyle />
      <Wrapper>
        <LidOne className="lid-one" />
        <LidTwo className="lid-two" />
        <EnvelopeShape />
        <Letter className="letter">
          <p>Hello</p>
        </Letter>
      </Wrapper>
    </>
  );
};
