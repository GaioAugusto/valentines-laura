import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Page = styled.div`
  min-height: 100vh;
  width: 100vw;
  background: #3b4049;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 16px;
`;

const Photo = styled.img`
  width: min(520px, 90vw);
  height: auto;
  display: block;
`;

const Message = styled.p`
  margin: 0;
  color: #e5e7eb;
  text-align: center;
  font-family: "Loved by the King", cursive;
  font-size: 25px;
`;

const BackBtn = styled.button`
  position: fixed;
  top: 16px;
  left: 16px;

  background: transparent;
  border: 1px solid rgba(229, 231, 235, 0.35);
  color: #e5e7eb;
  border-radius: 10px;
  padding: 8px 12px;
  cursor: pointer;

  &:hover {
    border-color: rgba(229, 231, 235, 0.7);
  }
`;

export const FinalPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Page>
      <BackBtn onClick={() => navigate(-1)}>Back</BackBtn>

      <Photo src="./amorzinho.jpeg" alt="amorzinho" />
      <Message>
        Thanks for accepting,
        <br />
        you made me the happiest man alive.
        <br />
        Now I owe you a proper date!
      </Message>
    </Page>
  );
};
