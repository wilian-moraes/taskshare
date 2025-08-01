import { useState } from "react";

type Tab = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: Tab[];
};

export default function Tabs({ tabs }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      <div className="flex mb-4">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`px-4 py-2 text-sm font-semibold cursor-pointer 
              transition-all duration-300
              border-b-2 ${
                activeIndex === index
                  ? "border-pink-600 text-pink-600"
                  : "border-transparent text-gray-600 hover:text-pink-600"
              }`}
            onClick={() => setActiveIndex(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>{tabs[activeIndex].content}</div>
    </div>
  );
}
