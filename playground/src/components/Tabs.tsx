import { useRef, useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content:
      "This playground demonstrates accessible React components built from scratch.",
  },
  {
    id: "requirements",
    label: "Requirements",
    content:
      "Each component follows the expected ARIA pattern and supports keyboard interaction.",
  },
  {
    id: "testing",
    label: "Testing",
    content:
      "Use Tab, arrow keys, Home, and End to test the tabs without using a mouse.",
  },
];

function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (index: number) => {
    tabRefs.current[index]?.focus();
    setActiveTab(index);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let newIndex = index;

    if (event.key === "ArrowRight") {
      newIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      newIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      newIndex = 0;
    } else if (event.key === "End") {
      newIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    focusTab(newIndex);
  };

  const activePanel = tabs[activeTab];

  return (
    <div className="tabs">
      <div
        role="tablist"
        aria-label="Accessibility playground sections"
        className="tab-list"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === index}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activePanel.id}`}
        aria-labelledby={`tab-${activePanel.id}`}
        tabIndex={0}
        className="tab-panel"
      >
        <p>{activePanel.content}</p>
      </div>
    </div>
  );
}

export default Tabs;