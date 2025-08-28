import Header from "./Header";

export default function DryFish({ onBack }) {
  return (
    <div className="page">
      <Header onHomeClick={onBack} />
      <h1>Dry Fish</h1>
      <p>Enjoy our premium quality dry fish, rich in flavor and nutrition.</p>
    </div>
  );
}
