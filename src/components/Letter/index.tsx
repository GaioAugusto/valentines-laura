import React, { useEffect, useRef, useState } from "react";
import { Box, IconButton, Modal, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const YesBox = styled.div`
  height: 5vw;
  width: 8vw;
  min-height: 60px;
  min-width: 120px;

  background-color: #50c878;
  border-radius: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-weight: bold;
`;

const NoButton = styled.div`
  height: 5vw;
  width: 8vw;
  min-height: 60px;
  min-width: 120px;

  background-color: #e63946;
  border-radius: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  cursor: pointer;
  user-select: none;

  transition:
    top 0.25s ease,
    left 0.25s ease;
`;

const NoFloating = styled(NoButton)`
  position: absolute;
`;

type LetterComponentProps = {
  isModalOpen: boolean;
  handleClose: () => void;
};

export const LetterComponent: React.FC<LetterComponentProps> = ({
  isModalOpen,
  handleClose,
}) => {
  const navigate = useNavigate();

  const boxRef = useRef<HTMLDivElement | null>(null);
  const noRef = useRef<HTMLDivElement | null>(null);

  const [isNoLoose, setIsNoLoose] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: 0, left: 0 });

  const moveNoButton = () => {
    if (!boxRef.current || !noRef.current) return;

    const padding = 16;

    const boxRect = boxRef.current.getBoundingClientRect();
    const noRect = noRef.current.getBoundingClientRect();

    const style = window.getComputedStyle(boxRef.current);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const padTop = parseFloat(style.paddingTop) || 0;
    const padBottom = parseFloat(style.paddingBottom) || 0;

    const innerW = boxRect.width - padLeft - padRight;
    const innerH = boxRect.height - padTop - padBottom;

    const minLeft = padLeft + padding;
    const minTop = padTop + padding;

    const maxLeft = padLeft + innerW - noRect.width - padding;
    const maxTop = padTop + innerH - noRect.height - padding;

    let spawnTooClose = true;
    let left = minLeft;
    let top = minTop;
    const curCx = noPosition.left + noRect.width / 2;
    const curCy = noPosition.top + noRect.height / 2;
    const minDistance = noRect.width;

    while (spawnTooClose) {
      left = minLeft + Math.random() * Math.max(0, maxLeft - minLeft);
      top = minTop + Math.random() * Math.max(0, maxTop - minTop);

      const cx = left + noRect.width / 2;
      const cy = top + noRect.height / 2;

      const dist = Math.hypot(cx - curCx, cy - curCy);

      if (dist >= minDistance) spawnTooClose = false;
    }

    setNoPosition({ top, left });
  };

  const handleYesClick = () => {
    handleClose(); // optional: close modal first
    navigate("/yes"); // go to the new route
  };

  useEffect(() => {
    if (!isModalOpen) {
      setIsNoLoose(false);
      setNoPosition({ top: 0, left: 0 });
    }
  }, [isModalOpen]);

  return (
    <Modal open={isModalOpen} onClose={handleClose}>
      <Box
        ref={boxRef}
        sx={{
          position: "relative",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",

          width: "60vw",
          height: "60vh",
          maxWidth: "900px",
          maxHeight: "700px",

          bgcolor: "#fadde6",
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          outline: "none",

          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",

          overflow: "hidden",
        }}
      >
        <Typography
          sx={{ fontSize: "50px", fontFamily: "Loved by the king, cursive" }}
          color="black"
        >
          Will you be my valentine?
        </Typography>

        <div style={{ display: "flex", gap: "8px" }}>
          <YesBox onClick={handleYesClick} style={{ cursor: "pointer" }}>
            <Typography sx={{ fontSize: "2.5rem", fontWeight: "bold" }}>
              YES
            </Typography>
          </YesBox>

          {!isNoLoose && (
            <NoButton
              ref={noRef}
              onMouseEnter={() => {
                setIsNoLoose(true);
                moveNoButton();
              }}
            >
              <Typography
                sx={{ fontSize: "2.5rem", fontWeight: "bold", color: "white" }}
              >
                NO
              </Typography>
            </NoButton>
          )}
        </div>

        {isNoLoose && (
          <NoFloating
            ref={noRef}
            style={{ top: noPosition.top, left: noPosition.left }}
            onMouseEnter={moveNoButton}
          >
            <Typography
              sx={{ fontSize: "2.5rem", fontWeight: "bold", color: "white" }}
            >
              NO
            </Typography>
          </NoFloating>
        )}

        <Typography color="black">
          "No" might have a strange behavior 😲
        </Typography>

        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </Box>
    </Modal>
  );
};
