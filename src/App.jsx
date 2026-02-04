import React from "react";
import { Routes, Route } from "react-router-dom";
import styled from "styled-components";

import { AppGlobalStyle } from "./styles";
import PenguinIcon from "./components/Penguin";
import { Envelope } from "./components/Envelope";
import { TextBox } from "./components/TextBox";
import { FinalPage } from "./components/FinalPage";

const EnvelopeParentDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 5%;
`;

const Dock = styled.div`
  display: flex;
  justify-content: end;
  align-items: end;
  gap: 12px;
`;

const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  color: #e5e7eb;
  font-size: 350%;
  font-family: "Loved by the King", cursive;

  letter-spacing: 0.3px;
`;

const HomePage = () => (
  <>
    <AppGlobalStyle />
    <TitleWrapper>
      <p>From: Gaio Augusto</p>
      <p>To: Laura Landau</p>
    </TitleWrapper>

    <EnvelopeParentDiv>
      <Envelope />
    </EnvelopeParentDiv>

    <Dock>
      <TextBox />
      <PenguinIcon size={220} />
    </Dock>
  </>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/yes" element={<FinalPage />} />
    </Routes>
  );
}
