import { RouterProvider, createBrowserRouter } from "react-router-dom"
import { Allhouses, Contacts, Home, IQClub, IzumrudnyVillage, Konstantinovka, Media, MediaStatus, Mortgage, News, News2, Singlestory, Team, Townhouses, Twostory, Usady, WinterHill } from "./router/router"
import Layout from "./pages/Layout"
import { Suspense } from "react"
import "./lib/i18n/i18n"
import CircularProgress from '@mui/material/CircularProgress';


const App = () => {

  let route = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              < Home />
            </Suspense>
          )
        },
        {
          path: "/usady",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Usady />
            </Suspense>
          )
        },
        {
          path: "/iqclub",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <IQClub />
            </Suspense>
          )
        },
        {
          path: "/izumrudnyvillage",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <IzumrudnyVillage />
            </Suspense>
          )
        },
        {
          path: "/konstantinovka",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Konstantinovka />
            </Suspense>
          )
        },
        {
          path: "/winterhill",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <WinterHill />
            </Suspense>
          )
        },
        {
          path: "/allhouses",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Allhouses />
            </Suspense>
          )
        },
        {
          path: "/singlestory",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Singlestory />
            </Suspense>
          )
        },
        {
          path: "/twostory",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Twostory />
            </Suspense>
          )
        },
        {
          path: "/townhouses",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Townhouses />
            </Suspense>
          )
        },
        {
          path: "/news",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <News />
            </Suspense>
          )
        },
        {
          path: "/media",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Media />
            </Suspense>
          )
        },
        {
          path: "/team",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Team />
            </Suspense>
          )
        },
        {
          path: "/mortgage",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Mortgage />
            </Suspense>
          )
        },
        {
          path: "/contacts",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <Contacts />
            </Suspense>
          )
        },
        {
          path: "/news2",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <News2 />
            </Suspense>
          )
        },
        {
          path: "/mediastatus",
          element: (
            <Suspense fallback={<CircularProgress aria-label="Loading…" />}>
              <MediaStatus />
            </Suspense>
          )
        },
      ]
    }
  ])

  return <RouterProvider router={route} />
}

export default App
