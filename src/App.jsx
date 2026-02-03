import styled from "styled-components";
import PenguinIcon from "./components/Penguin";
import { Envelope } from "./components/Envelope";
import { AppGlobalStyle } from "./styles";

const Page = styled.div`
  min-height: 100vh;
  width: 100%;
  display: grid;
  place-items: center;
  background: #3b4049;
`;

const PenguinWrap = styled.div`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 10;
  pointer-events: none;
`;

function App() {
  return (
    <>
      <AppGlobalStyle />
      <PenguinWrap>
        <PenguinIcon size={220} />
      </PenguinWrap>
      <Page>
        <Envelope />
      </Page>
    </>
  );
}

export default App;
