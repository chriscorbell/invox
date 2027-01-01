import { ThemeProvider } from "@chriscorbell/motif";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App";
import InvoicesPage from "./pages/InvoicesPage";
import ClientsPage from "./pages/ClientsPage";
import SettingsPage from "./pages/SettingsPage";

async function invoiceEditor() {
  const { default: Component } = await import("./pages/InvoiceEditorPage");
  return { Component };
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <InvoicesPage /> },
      { path: "invoices/new", lazy: invoiceEditor },
      { path: "invoices/:id", lazy: invoiceEditor },
      { path: "clients", element: <ClientsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider storageKey="invox.theme">
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
