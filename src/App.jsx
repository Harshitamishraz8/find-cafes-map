import { useEffect } from "react";
import MapView from "./MapView";
import CafeList from "./CafeList";
import { useCafeStore } from "./store";
import "./index.css";

export default function App() {
  const { setCafes } = useCafeStore();

  useEffect(() => {
    fetch("/cafes.json")
      .then((res) => res.json())
      .then((data) => setCafes(data))
      .catch((err) => console.error("Error loading cafes:", err));
  }, [setCafes]);

  return (
    <div className="container">
      <CafeList />
      <MapView />
    </div>
  );
}
