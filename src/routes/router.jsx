import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Home from "../pages/Home";
import AddContacts from "../pages/AddContacts";
import Contacts from "../pages/Contacts";
import FavouriteContacts from "../pages/FavouriteContacts";
import ProtectedRoutes from "../components/ProtectedRoutes";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "home",
        element: (
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        ),
      },
      {
        path: "contacts",
        element: (
          <ProtectedRoutes>
            <Contacts />
          </ProtectedRoutes>
        ),
      },
      {
        path: "fovourite-contacts",
        element: (
          <ProtectedRoutes>
            <FavouriteContacts />
          </ProtectedRoutes>
        ),
      },
      {
        path: "add-contacts",
        element: (
          <ProtectedRoutes>
            <AddContacts />
          </ProtectedRoutes>
        ),
      },
    ],
  },
]);

export default router;
