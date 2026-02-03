import { createGlobalStyle } from "styled-components";

export const AppGlobalStyle = createGlobalStyle`
  /* minimal reset */
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
    margin: 0;
  }

  body {
    background: #3b4049; /* matches your Page background */
  }

  /* IMPORTANT: remove Vite template constraints */
  #root {
    max-width: none;
    padding: 0;
    margin: 0;
  }
`;
