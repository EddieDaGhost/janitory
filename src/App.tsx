import { RouterProvider } from "react-router-dom";
import { router } from "./app/routes";
import { UserSettingsProvider } from "./app/context/UserSettingsContext";

export default function App() {
  return (
    <UserSettingsProvider>
      <RouterProvider router={router} />
    </UserSettingsProvider>
  );
}
