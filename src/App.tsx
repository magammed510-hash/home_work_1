
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./home";
import Login from "./login";
import Auth from "./Auth";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Auth>
        <Home />
      </Auth>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <h1>NOT FOUND</h1>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
