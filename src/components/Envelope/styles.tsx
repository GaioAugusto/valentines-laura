import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: sans-serif;
    background-color: #3B4049;
  }
`;

export const Wrapper = styled.div`
  height: 200px;
  width: 300px;
  background-color: #3760c9;
  position: relative;
  display: flex;
  justify-content: center;
  z-index: 0;

  &:hover .lid-one {
    transform: rotateX(90deg);
    transition-delay: 0s;
  }

  &:hover .lid-two {
    transform: rotateX(180deg);
    transition-delay: 0.25s;
  }

  &:hover .letter {
    transform: translateY(-50px);
    transition-delay: 0.5s;
  }
`;

const LidBase = styled.div`
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;

  border-right: 150px solid transparent;
  border-bottom: 100px solid transparent;
  border-left: 150px solid transparent;

  transform-origin: top;
  transition: transform 0.25s linear;
`;

export const LidOne = styled(LidBase)`
  border-top: 100px solid #658ced;
  transform: rotateX(0deg);
  z-index: 3;
  transition-delay: 0.75s;
`;

export const LidTwo = styled(LidBase)`
  border-top: 100px solid #3760c9;
  transform: rotateX(90deg);
  z-index: 1;
  transition-delay: 0.5s;
`;

export const EnvelopeShape = styled.div`
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  left: 0;

  border-top: 100px solid transparent;
  border-right: 150px solid #c4dff0;
  border-bottom: 100px solid #c4dff0;
  border-left: 150px solid #a4d4f2;

  z-index: 3;
`;

export const Letter = styled.div`
  position: absolute;
  top: 0;
  width: 80%;
  height: 80%;
  background-color: white;
  border-radius: 15px;
  z-index: 2;
  transition: transform 0.5s;

  p {
    text-align: center;
    font-size: 30px;
    margin-top: 30px;
    color: #3b4049;
  }
`;
