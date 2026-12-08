import { useState } from "react";
import { MessageSquareText, Headset } from "lucide-react";

export default function FloatingFAQ() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const faqs = [
    {
      q: "What kind of computer problems can you fix?",
      a: "We handle hardware failures, slow systems, crashes, and more."
    },
    {
      q: "Do you offer on-site or remote service?",
      a: "Yes — both on-site visits and remote support."
    },
    {
      q: "How long does a repair take?",
      a: "Most repairs are completed same-day or within 24 hours."
    },
    {
      q: "Do you handle virus removal?",
      a: "Yes — full malware and spyware cleanup."
    }
  ];

  // 🔥 CLEAN CHAT TOGGLE (fixed)
  const openChat = () => {
    if (window.Tawk_API && window.Tawk_API.toggle) {
      window.Tawk_API.toggle();
    } else {
      // wait until Tawk loads
      const check = setInterval(() => {
        if (window.Tawk_API && window.Tawk_API.toggle) {
          window.Tawk_API.toggle();
          clearInterval(check);
        }
      }, 200);
    }
  };

  return (
    <div className={`floating-faq ${open ? "open" : ""}`}>

      {/* BUTTON GROUP */}
      <div className="faq-buttons">

        {/* FAQ BUTTON */}
        <div 
          className="faq-button"
          onClick={() => setOpen(!open)}
        >
          <MessageSquareText size={26} />
        </div>

        {/* CHAT BUTTON */}
        <div 
          className="chat-button"
          onClick={openChat}
        >
          <Headset size={26} />
        </div>

      </div>

      {/* PANEL */}
      <div className="faq-popup">

        <h4>Quick Help</h4>

        {faqs.map((item, i) => (
          <div
            key={i}
            className={`faq-item ${active === i ? "active" : ""}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            <div className="faq-q">{item.q}</div>
            {active === i && (
              <div className="faq-a">{item.a}</div>
            )}
          </div>
        ))}

      </div>
    </div>
  );
}