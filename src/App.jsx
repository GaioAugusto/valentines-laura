import styled from "styled-components";
import PenguinIcon from "./components/Penguin";
import { Envelope } from "./components/Envelope";
import { AppGlobalStyle } from "./styles";
import { TextBox } from "./components/TextBox";

const Page = styled.div`
  min-height: 100vh;
  width: 100%;
  display: grid;
  place-items: center;
  background: #3b4049;
`;

const Dock = styled.div`
  position: fixed;
  right: 24px;
  bottom: 24px;

  display: flex;
  align-items: flex-end;
  gap: 12px;
`;

function App() {
  return (
    <>
      <AppGlobalStyle />
      <Page>
        <Envelope />
      </Page>
      <Dock>
        <TextBox />
        <PenguinIcon size={220} />
      </Dock>
    </>
  );
}

export default App;
