/// <reference types="vite/client" />
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { ThemeProvider, CssBaseline } from "@mui/material";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./index.css";

import { store } from "./redux/store";
import appleTheme from "./appleTheme";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <ThemeProvider theme={appleTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </Provider>
);
