import { useEffect, useState } from "react";
import { createHashRouter, RouterProvider } from "react-router-dom";



import './App.css'

import Planning from "./pages/Planing";
import Tasks from "./pages/Tasks";
import Folders from "./pages/Folders";
import Trash from "./pages/Trash";
import Dashboard from "./pages/Dashboard";
import Footer from "./componnent/Footer";
import Header from "./componnent/Header";
import Layout from "./componnent/Layout";
import Taskform from "./componnent/Taskform";
import Folderdisplay from "./componnent/Foldersdisplay";

import Loader from "./componnent/Loader";

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "tasks",
        element: <Tasks />,
      },
      {
        path: "tasks/:id",
        element: <Tasks />,
      },
      {
        path: "planning",
        element: <Planning />,
      },
      {
        path: "folders",
        element: <Folders />,
      },
      {
        path: "folders/:folderName",
        element: <Folders />,
      },
      {
        path: "trash",
        element: <Trash />,
      },
    ],
  },
]);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); // 3 seconds delay

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  if (loading) {
    return <Loader />;
  }
  return <RouterProvider router={router} />;
}

export default App;