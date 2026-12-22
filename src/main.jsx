import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Provider connects the Redux store to the React application */}
    <Provider store={store}>

      {/* App component displays the entire FreshFusion application */}
      <App />

    </Provider>
  </StrictMode>
);