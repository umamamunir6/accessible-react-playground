import { useState } from "react";

function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="disclosure">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="keyboard-guide"
        onClick={() => setIsOpen(!isOpen)}
        className="disclosure-button"
      >
        <span>Keyboard Navigation Guide</span>
        <span aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div id="keyboard-guide" className="disclosure-content">
          <p>
            Use Tab to move between interactive elements. Enter or Space
            activates buttons and controls.
          </p>
        </div>
      )}
    </div>
  );
}

export default Disclosure;