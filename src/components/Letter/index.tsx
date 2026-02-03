import React from "react";
import { Box, Modal, Typography } from "@mui/material";

type LetterComponentProps = {
  isModalOpen: boolean;
  handleClose: () => void;
};

export const LetterComponent: React.FC<LetterComponentProps> = ({
  isModalOpen,
  handleClose,
}) => {
  return (
    <Modal
      open={isModalOpen}
      onClose={handleClose}
      aria-labelledby="letter-title"
      aria-describedby="letter-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          width: { xs: "90vw", sm: 420 },
          outline: "none",
        }}
      >
        <Typography id="letter-title" variant="h6" component="h2">
          Text in a modal
        </Typography>
        <Typography id="letter-description" sx={{ mt: 2 }}>
          Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
        </Typography>
      </Box>
    </Modal>
  );
};
