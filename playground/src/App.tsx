import { useState } from "react";
import Disclosure from "./components/Disclosure";
import Modal from "./components/Modal";
import Tabs from "./components/Tabs";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="app">
      <h1>Accessible React Playground</h1>

      <section>
        <h2>Tabs</h2>
        <Tabs />
      </section>

      <section>
        <h2>Disclosure</h2>
        <Disclosure />
      </section>

      <section>
        <h2>Modal</h2>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="open-modal-button"
        >
          Open Assignment Details
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </section>
    </main>
  );
}

export default App;