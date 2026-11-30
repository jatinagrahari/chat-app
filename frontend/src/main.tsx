import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import WebsiteLayout from "./components/layout/WebsiteLayout.tsx";
import { Home, About, ChatPage, Login, Register } from "./pages";
import { ProtectedRoutes, PublicRoutes } from "./components/routes/";
import { AuthProvider } from "./context/AuthContext.tsx";

const router = createBrowserRouter([
  {
    // Website pages: shared Header and Footer
    element: <WebsiteLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      {
        path: "/login",
        element: (
          <PublicRoutes>
            <Login />
          </PublicRoutes>
        ),
      },
      {
        path: "/register",
        element: (
          <PublicRoutes>
            <Register />
          </PublicRoutes>
        ),
      },
    ],
  },

  // Full screen chat, no website Header/Footer
  {
    path: "/chat",
    element: (
      <ProtectedRoutes>
        <ChatPage />
      </ProtectedRoutes>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
