import React, { useState } from "react";
import { EnvelopeProps } from "./types";
import { EnvelopeView } from "./view";
import { LetterComponent } from "../Letter";

type ComponentType = React.FC<EnvelopeProps>;

export const Envelope: ComponentType = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <EnvelopeView handleClick={handleClick} />
      <LetterComponent isModalOpen={isModalOpen} handleClose={handleClose} />
    </>
  );
};
