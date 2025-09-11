import { createBrowserRouter } from "react-router-dom";
import ProductDetail from "../pages/bai1/ProductDetail";
import Index from "../pages/bai1/Index";

import Bai2 from "../pages/bai2/Bai2";
import Student from "../pages/bai2/Student";

import IndexEx3 from "../pages/bai3/IndexEx3";
import Students from "../pages/bai3/Students";
import URL from "../pages/bai3/URL";
import Login from "../pages/bai5/Login";

import StudentsEx4 from "../pages/bai4/StudentsEx4";
import StudentEx4 from "../pages/bai4/StudentEx4";

import Login from "../pages/bai5/Login";
import Account from "../pages/bai5/Account";
import PrivateRouter from "../pages/bai5/PrivateRouter";

import Teams from "../pages/bai7/Teams";
import TeamsIndex from "../pages/bai7/TeamsIndex";
import Team from "../pages/bai7/Team";

import React, { Suspense, lazy } from "react";
// const LazyLoadComp = lazy(() => import("../pages/bai8/LazyLoadComp"));
import LazyLoadComp from "../pages/Bai8/LazyLoadComp";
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

  //Bai4
  { path: "/students", element: <StudentsEx4 /> },
  { path: "/student", element: <StudentEx4 /> },
  //Bai 5

  {
    path: "/bai5",
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "account",
        element: (
          <PrivateRouter>
            <Account />
          </PrivateRouter>
        ),
      },
    ],
  },

  //Bai 6
  { path: "/bai5/login", element: <Login /> },
  {
    path: "/bai5/account",
    element: (
      <PrivateRouter>
        <Account />
      </PrivateRouter>
    ),
  },

  //bai7
  {
    path: "/teams",
    element: <Teams />,
    children: [
      {
        index: true,
        element: <TeamsIndex />,
      },
      {
        path: ":teamId",
        element: <Team />,
      },
    ],
  },
  //Bai8
  {
    path: "/bai8",
    element: (
      <Suspense fallback={<p>⏳ Đang tải component...</p>}>
        <LazyLoadComp />
      </Suspense>
    ),
  },
]);
