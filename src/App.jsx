import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "../src/layout/AppLayout"
import Home from "../src/components/pages/Home"
import Movie from "../src/components/pages/Movie";
import SignIn from "../src/components/pages/SignIn";
import Address from "../src/components/pages/Address"
import Privacy from "../src/components/pages/Privacy";
import Contact from "../src/components/pages/Contact";
import fetchApi from "../src/api/fetchApi"
import MovieDetails from "../src/components/UI/MovieDetails "
import GetMovieDetails from "../src/api/GetMovieDetails"
import ErrorPage from "../src/components/pages/ErrorPage"
import  "./App.css"

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage/>,
      children: [
        {
          index: true,
          element: <Home />,
        },

        {
          path: "movie",
          element: <Movie />,
          loader: fetchApi,
        },

        {
          path: "/movie/:movieID",
          element: <MovieDetails />,
          loader: GetMovieDetails
        },

        {
          path: "/signin",
          element: <SignIn />,
        },

        {
          path: "/privacy",
          element: <Privacy />,
        },

        {
          path: "/contact",
          element: <Contact />,
        },

        {
          path: "/address",
          element: <Address />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App