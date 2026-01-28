import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import UserPage from "./routes/userpage/UserPage.tsx";
import Navbar from "./components/navbar/Navbar.tsx";
import Feed from "./routes/feed/Feed.tsx";

const router = createBrowserRouter([
  {
    element: <Navbar />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/userpage",
        element: <UserPage />,
      },
      {
        path: "/feed",
        element: <Feed />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
