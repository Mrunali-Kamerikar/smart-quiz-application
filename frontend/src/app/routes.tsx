import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { QuizPage } from "./pages/QuizPage";
import { ResultPage } from "./pages/ResultPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/quiz",
    Component: QuizPage,
  },
  {
    path: "/result",
    Component: ResultPage,
  },
]);
