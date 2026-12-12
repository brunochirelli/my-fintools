import { Navigate, type RouteObject } from "react-router";
import { AppLayout } from "./layout/AppLayout";
import { RequiredCapitalRoute } from "./routes/RequiredCapitalRoute";
import { TimeToTargetRoute } from "./routes/TimeToTargetRoute";

// The route table sits above layout → routes → ui → calc: it wires the layout to the route components.
// Each calculator gets its own route here as its use case is implemented.
export const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/tempo-ate-a-meta" replace /> },
      { path: "tempo-ate-a-meta", element: <TimeToTargetRoute /> },
      { path: "capital-necessario", element: <RequiredCapitalRoute /> },
    ],
  },
];
