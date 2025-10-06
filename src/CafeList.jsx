import { useCafeStore } from "./store";

export default function CafeList() {
  const { cafes, selectCafe } = useCafeStore();

  return (
    <div className="sidebar">
      <h2>Nearby Cafes</h2>
      {cafes.map((cafe) => (
        <div
          key={cafe.name}
          className="cafe-item"
          onClick={() => selectCafe(cafe)}
        >
          {cafe.name}
        </div>
      ))}
    </div>
  );
}
