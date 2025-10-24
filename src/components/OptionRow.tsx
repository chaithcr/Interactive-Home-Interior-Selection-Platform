import React from "react";
import type { OptionSelection } from "../types";

interface OptionRowProps {
  option: { id: string; name: string };
  selection: OptionSelection;
  onChange: (sel: OptionSelection) => void;
}

const AREA_KEYS = ["Hall", "Bedroom", "Master Bedroom", "Washroom", "Kitchen", "Kids Bedroom"];

const OptionRow: React.FC<OptionRowProps> = ({ option, selection, onChange }) => {
  const handleLocationChange = (loc: "internal" | "external") => {
    onChange({ ...selection, location: loc });
  };

  const handleAreaChange = (area: string) => {
    onChange({
      ...selection,
      areas: { ...selection.areas, [area]: !selection.areas[area] },
    });
  };

  return (
    <tr>
      <td>{option.name}</td>
      <td>
        <div className="d-flex gap-2">
          <button
            className={`btn btn-sm ${selection.location === "internal" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleLocationChange("internal")}
          >
            Internal
          </button>
          <button
            className={`btn btn-sm ${selection.location === "external" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => handleLocationChange("external")}
          >
            External
          </button>
        </div>
      </td>
      {AREA_KEYS.map((area) => (
        <td key={area} className="text-center">
          <input
            type="checkbox"
            checked={selection.areas[area] || false}
            onChange={() => handleAreaChange(area)}
          />
        </td>
      ))}
    </tr>
  );
};

export default OptionRow;
