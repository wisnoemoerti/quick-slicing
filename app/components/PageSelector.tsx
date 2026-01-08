import { useState } from "react";
import Checkbox from "./Checkbox";
import Button from "./Button";

const ALL_PAGES_ID = "all";

const PAGES = [
  { id: ALL_PAGES_ID, label: "All pages" },
  { id: "page1", label: "Page 1" },
  { id: "page2", label: "Page 2" },
  { id: "page3", label: "Page 3" },
  { id: "page4", label: "Page 4" },
] as const;

const getIndividualPages = () => PAGES.filter(page => page.id !== ALL_PAGES_ID);

export default function PageSelector() {
  const [selectedPages, setSelectedPages] = useState<string[]>([]);

  const handleSelectAll = (checked: boolean) => {
    setSelectedPages(checked ? PAGES.map(p => p.id) : []);
  };

  const handleSelectIndividual = (pageId: string, checked: boolean) => {
    if (checked) {
      const newSelected = [...selectedPages, pageId];
      const allIndividualPagesSelected = newSelected.length === getIndividualPages().length;

      setSelectedPages(allIndividualPagesSelected ? PAGES.map(p => p.id) : newSelected);
    } else {
      setSelectedPages(selectedPages.filter(id => id !== pageId && id !== ALL_PAGES_ID));
    }
  };

  const handleCheckboxChange = (pageId: string, checked: boolean) => {
    if (pageId === ALL_PAGES_ID) {
      handleSelectAll(checked);
    } else {
      handleSelectIndividual(pageId, checked);
    }
  };

  const handleDone = () => {
    console.log("Selected pages:", selectedPages);
  };

  const isFirstItem = (index: number) => index === 0;

  return (
    <div className="w-92.5 bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.1)] overflow-hidden">
      <div className="py-2">
        {PAGES.map((page, index) => (
          <Checkbox
            key={page.id}
            label={page.label}
            checked={selectedPages.includes(page.id)}
            onChange={(checked) => handleCheckboxChange(page.id, checked)}
            showDivider={isFirstItem(index)}
          />
        ))}
      </div>
      <div className="px-3.75 pb-2">
        <div className="border-b border-divider" />
      </div>
      <div className="p-4 pt-2">
        <Button text="Done" onClick={handleDone} />
      </div>
    </div>
  );
}
