import { Navigate, Route, Routes } from "react-router-dom";
import { routes } from "./routes";
import LanguageLayout from "./LanguageLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />

      <Route path="/:lang" element={<LanguageLayout />}>
        {routes.map(({ path, element }) => (
          <Route
            key={path}
            index={path === "/"}
            path={path === "/" ? undefined : path.slice(1)}
            element={element}
          />
        ))}
      </Route>

      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}

export default App;
