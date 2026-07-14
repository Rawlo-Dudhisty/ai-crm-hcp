
import { createRoot } from 'react-dom/client'
import './index.css'
import "@fontsource/inter/400.css";
import { Provider } from "react-redux";
import { store } from "./redux/store";

import App from './App';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
</Provider>,
)