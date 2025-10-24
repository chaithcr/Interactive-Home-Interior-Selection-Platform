import React from "react";
import { Accordion } from "react-bootstrap";
import OptionRow from "./OptionRow";
import type { CategoryData, OptionSelection } from "../types";

interface AccordionGroupProps {
  categories: CategoryData[];
  selections: Record<string, OptionSelection[]>;
  setSelections: React.Dispatch<React.SetStateAction<Record<string, OptionSelection[]>>>;
}

const AREA_KEYS = ["Hall", "Bedroom", "Master Bedroom", "Washroom", "Kitchen", "Kids Bedroom"];

const AccordionGroup: React.FC<AccordionGroupProps> = ({ categories, selections, setSelections }) => {
  const handleChange = (catId: string, sel: OptionSelection) => {
    const updated = selections[catId].map((s) => (s.id === sel.id ? sel : s));
    setSelections({ ...selections, [catId]: updated });
  };

  return (
    <Accordion defaultActiveKey={categories[0]?.id}>
      {categories.map((cat) => (
        <Accordion.Item eventKey={cat.id} key={cat.id}>
          <Accordion.Header>{cat.title}</Accordion.Header>
          <Accordion.Body>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Work</th>
                    <th>Location</th>
                    {AREA_KEYS.map((a) => (
                      <th key={a} className="text-center">
                        {a}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {selections[cat.id].map((sel) => {
                    const option = cat.options.find((o) => o.id === sel.id)!;
                    return (
                      <OptionRow
                        key={sel.id}
                        option={option}
                        selection={sel}
                        onChange={(newSel) => handleChange(cat.id, newSel)}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
};

export default AccordionGroup;
