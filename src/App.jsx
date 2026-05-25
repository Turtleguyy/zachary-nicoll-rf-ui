import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import { Header } from "./components/layout/Header";
import { EventLayout } from "./components/layout/EventLayout";
import { getEventNavPaths } from "./data/navigation";
import { EventSection } from "./pages/EventSection";
import { EventsIndex } from "./pages/index";
import { Guide } from "./pages/guide/index";
import "./styles/main.scss";

const eventSectionPaths = getEventNavPaths().filter((path) => path !== "guide");

function RootLayout() {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Navigate to="/events" replace />} />
          <Route path="events">
            <Route index element={<EventsIndex />} />
            <Route path=":slug" element={<EventLayout />}>
              <Route index element={<Navigate to="guide" replace />} />
              <Route path="guide" element={<Guide />} />
              {eventSectionPaths.map((path) => (
                <Route key={path} path={path} element={<EventSection />} />
              ))}
            </Route>
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
