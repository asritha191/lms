import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/Navbar.jsx";
import "./styles/layout.css";

export default function App() {
  return (
    <div className="appShell">
      <Navbar />
      <main className="container">
        <AppRoutes />
      </main>
    </div>
  );
}

