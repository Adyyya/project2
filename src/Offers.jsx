import Header from "./Header";

export default function Offers({ onBack, user, onProfileClick }) {
  return (
    <>
    <Header 
      onHomeClick={onBack}
      user={user}
      onProfileClick={onProfileClick}
      onSignInClick={() => {}} // Will need to be implemented if needed
      onOffersClick={() => {}} // Empty function since we're already on offers page
      onContactClick={() => {}} // Will need to be implemented if needed
      onShopClick={() => {}} // Will need to be implemented if needed
    />
    <div className="page">
      <h1>Special Offers</h1>
      <p>Check out our latest deals and discounts on seafood.</p>
    </div>
    </>
  );
}
