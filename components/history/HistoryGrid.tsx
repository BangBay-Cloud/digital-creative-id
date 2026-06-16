import HistoryCard from "./HistoryCard";
import EmptyState from "./EmptyState";

const DUMMY_HISTORY = [
  {
    id: 1,
    model: "Flux Pro",
    prompt:
      "Cyberpunk cat wearing sunglasses",
    createdAt: "2 menit lalu",
    token: 25,
  },
  {
    id: 2,
    model: "Gemini Image",
    prompt:
      "Luxury villa cinematic lighting",
    createdAt: "10 menit lalu",
    token: 20,
  },
  {
    id: 3,
    model: "Nano Banana",
    prompt:
      "Indonesian girl portrait photo",
    createdAt: "30 menit lalu",
    token: 15,
  },
];

export default function HistoryGrid() {
  const history = DUMMY_HISTORY;

  if (history.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      className="
        grid
        gap-4
        xl:grid-cols-3
        lg:grid-cols-2
        grid-cols-1
      "
    >
      {history.map((item) => (
        <HistoryCard
          key={item.id}
          model={item.model}
          prompt={item.prompt}
          createdAt={item.createdAt}
          token={item.token}
        />
      ))}
    </div>
  );
}