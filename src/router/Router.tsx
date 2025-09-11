import { createBrowserRouter } from "react-router-dom";
import ProductDetail from "../pages/bai1/ProductDetail";
import Index from "../pages/bai1/Index";

import Bai2 from "../pages/bai2/Bai2";
import Student from "../pages/bai2/Student";

import IndexEx3 from "../pages/bai 3/IndexEx3";
import Students from "../pages/bai 3/Students";
import URL from "../pages/bai 3/URL";

export const routes = createBrowserRouter([
  //Bai 1
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "/", element: <Index /> },
  { path: "/bai1", element: <Index /> },
  //Bai 2
  { path: "/bai2", element: <Bai2 /> },
  { path: "/student/:nameStudent", element: <Student /> },

  //Bai 3
    { path: "/bai3", element: <IndexEx3 /> },
  { path: "/students", element: <Students /> },
  { path: "/students/:name", element: <URL /> },
]);
