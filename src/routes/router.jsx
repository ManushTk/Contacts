import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Home from "../pages/Home";
import AddContacts from "../pages/AddContacts";
import Contacts from "../pages/Contacts";
import FavouriteContacts from "../pages/FavouriteContacts";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:
      [{
        index: true,
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "contacts",
        element: <Contacts />,
      },
      {
        path: "fovourite-contacts",
        element: <FavouriteContacts />,
      },
      {
        path: "add-contacts",
        element: <AddContacts />,
      }],
  },
]);

export default router;
