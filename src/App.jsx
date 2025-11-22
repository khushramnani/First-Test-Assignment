import { useState } from "react";
import "./App.css";
import CheckAllRow from "./components/CheckAllRow";
import PageRow from "./components/PageRow";
import Button from "./components/Button";

const PAGES = ["Page 1", "Page 2", "Page 3", "Page 4"];

function App() {
  const [selectedPages, setSelectedPages] = useState(
    () => PAGES.reduce((acc, page) => ({ ...acc, [page]: false }), {})
  );

  const allChecked = PAGES.every((p) => selectedPages[p]);
  const someChecked = PAGES.some((p) => selectedPages[p]);

  const handleToggleAll = () => {
    const newValue = !allChecked;
    const updated = PAGES.reduce(
      (acc, page) => ({ ...acc, [page]: newValue }),
      {}
    );
    setSelectedPages(updated);
  };

  const handleTogglePage = (page) => {
    setSelectedPages((prev) => ({
      ...prev,
      [page]: !prev[page],
    }));
  };

  const handleDone = () => {
    const active = PAGES.filter((p) => selectedPages[p]);
    // For the test, an alert + console.log is enough
    console.log("Selected pages:", active);
    alert(`Selected pages: ${active.join(", ") || "None"}`);
  };

  return (
    <div className="app-root">
      <div className="modal-card">
        <CheckAllRow
          allChecked={allChecked}
          someChecked={someChecked}
          onToggleAll={handleToggleAll}
        />

        {PAGES.map((page) => (
          <PageRow
            key={page}
            label={page}
            checked={selectedPages[page]}
            onToggle={() => handleTogglePage(page)}
          />
        ))}

        <Button onClick={handleDone} />
      </div>
    </div>
  );
}

export default App;
