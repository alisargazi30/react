import { useState } from "react";
import "./Accordion.css";

/**
 * کامپوننت آکاردئون
 *
 * با هر بار کلیک روی header:
 *   ۱) آیکن سمت چپ ۱۸۰ درجه می‌چرخد
 *   ۲) رنگ header تغییر می‌کند (باز: آبی / بسته: خاکستری روشن)
 *   ۳) محتوای بدنه جمع یا باز می‌شود
 *   ۴) مقدار border-radius قسمت پایین المان تغییر می‌کند
 * همه این‌ها با transition برابر ۰٫۳ ثانیه انجام می‌شود.
 */
export default function Accordion({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggle = () => setIsOpen((previous) => !previous);

  return (
    <div className={`accordion ${isOpen ? "open" : "closed"}`}>
      {/* ---------- header ---------- */}
      <button
        type="button"
        className="accordion__header"
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <span className="accordion__title">{title}</span>

        {/* آیکن سمت چپ که با هر کلیک ۱۸۰ درجه می‌چرخد */}
        <span className="accordion__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path
              d="M5 9l7 7 7-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* ---------- content ---------- */}
      <div className="accordion__content">
        <div className="accordion__inner">{children}</div>
      </div>
    </div>
  );
}
