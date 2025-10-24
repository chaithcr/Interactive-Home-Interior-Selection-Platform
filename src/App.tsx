import { useState } from "react";
import AccordionGroup from "./components/AccordionGroup";
import { SAMPLE_CATEGORIES } from "./data/sampleData";
import type { OptionSelection } from "./types";

function App() {
  // Initialize selections with all options
  const [selections, setSelections] = useState<Record<string, OptionSelection[]>>(() => {
    const initial: Record<string, OptionSelection[]> = {};
    SAMPLE_CATEGORIES.forEach((cat) => {
      initial[cat.id] = cat.options.map((opt) => ({
        id: opt.id,
        name: opt.name,
        location: "",
        areas: {},
      }));
    });
    return initial;
  });

  const handleSubmit = () => {
    const results = Object.entries(selections).map(([catId, opts]) => ({
      categoryId: catId,
      selections: opts.filter(
        (s) =>
          s.location &&
          Object.values(s.areas).some((val) => val === true)
      ),
    }));

    alert("Check console for submitted data!");
    console.log("Submitted selections:", results);
  };

  return (
    <div className="container mt-5">
      <h1 className="display-6 fw-bold text-center mb-4">Get Your Work Done</h1>
      <AccordionGroup
        categories={SAMPLE_CATEGORIES}
        selections={selections}
        setSelections={setSelections}
      />
      <div className="text-center mt-4">
        <button className="btn btn-success px-4" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default App;
