import { createBrowserRouter } from "react-router";
import { MobileLayout } from "./components/MobileLayout";
import { HomeScreen } from "./screens/Home";
import { ScannerScreen } from "./screens/Scanner";
import { LearnScreen } from "./screens/Learn";
import { ChatScreen } from "./screens/Chat";
import { VerifyScreen } from "./screens/Verify";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileLayout,
    children: [
      { index: true, Component: HomeScreen },
      { path: "scanner", Component: ScannerScreen },
      { path: "learn", Component: LearnScreen },
      { path: "chat", Component: ChatScreen },
    ],
  },
  {
    path: "/verify",
    Component: MobileLayout,
    children: [
      { index: true, Component: VerifyScreen }
    ]
  }
]);
