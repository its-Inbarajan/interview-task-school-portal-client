import {
  createBrowserRouter,
  createRoutesFromChildren,
  Outlet,
  Route,
} from "react-router-dom";
import "./App.css";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import { AuthContextProvider } from "./providers/auth-provider";
import { Layout } from "./components/layout/layouts";
import { ProtectedRoute } from "./hooks/protected-route";
import { PageNotFound } from "./app/notfound-page/page-not-found";
import { SignIn } from "./app/auth/sign-in";
import { Dashboard } from "./app/dashboard/dashboard";

function AppRouter() {
  return (
    <AuthContextProvider>
      <Outlet />
    </AuthContextProvider>
  );
}

const rootRouter = createBrowserRouter(
  createRoutesFromChildren(
    <Route element={<AppRouter />}>
      <Route index path="/" element={<SignIn />} />
      {/* <Route path="/sign-up" element={<div>Sign-up</div>} /> */}
      {/* Teacher Routes */}
      <Route element={<ProtectedRoute allowedRole={["teacher"]} />}>
        <Route element={<Layout />}>
          <Route path="/dashboard/:id" element={<Dashboard />} />
        </Route>
      </Route>
      {/* Student Routes */}
      <Route element={<ProtectedRoute allowedRole={["student"]} />}>
        <Route element={<Layout />}>
          <Route path="/student/:id" element={<div>Only for Teacher</div>} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Route>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={rootRouter} />
      <Toaster theme="system" richColors={true} position="bottom-right" />
    </>
  );
}

export default App;
