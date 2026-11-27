import { useState } from "react";

const initialGiftCard = {
  firstName: "Jennifer",
  lastName: "Smith",
  text: "Free dinner for 4 guests",
  valid: true,
  instructions: "To use your coupon, click the button below."
};

export default function App() {
  const [giftCard, setGiftCard] = useState(initialGiftCard);
  const [message, setMessage] = useState("");

  function spendGiftCard() {
    if (!giftCard.valid) {
      setMessage("This gift card has already been used.");
      return;
    }
    setGiftCard(current => ({
      ...current,
      valid: false,
      text: "Gift card redeemed",
      instructions: "Thank you for dining with Little Lemon."
    }));
    setMessage("Success! Your gift card has been redeemed.");
  }

  function resetDemo() {
    setGiftCard(initialGiftCard);
    setMessage("");
  }

  return <main className="page">
    <section className="gift-card">
      <header><span className="lemon">◒</span><span>Little Lemon</span><small>GIFT CARD</small></header>
      <div className="card-content">
        <p className="eyebrow">A little something special</p>
        <h1>Hello, {giftCard.firstName} {giftCard.lastName}</h1>
        <div className="offer">{giftCard.text}</div>
        <p>{giftCard.instructions}</p>
        <span className={`status ${giftCard.valid ? "valid" : "used"}`}>{giftCard.valid ? "● ACTIVE" : "● REDEEMED"}</span>
        <button onClick={spendGiftCard} disabled={!giftCard.valid}>{giftCard.valid ? "Spend gift card" : "Already redeemed"}</button>
        <p className="message" aria-live="polite">{message}</p>
        <button className="reset" onClick={resetDemo}>Reset demo card</button>
      </div>
    </section>
  </main>;
}