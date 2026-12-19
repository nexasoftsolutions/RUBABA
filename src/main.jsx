import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from "react-toastify";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { StrictMode } from "react";
import App from "./App.jsx";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(

  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <BrowserRouter>
        <StrictMode>
          <HelmetProvider>
            <App />
          </HelmetProvider>
          <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />
        </StrictMode>
      </BrowserRouter>
    </Provider>
  </QueryClientProvider>
  
);
