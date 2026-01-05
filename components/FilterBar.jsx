import React from "react";


const FilterBar = ({ filter, setFilter, counts }) => {

  //  filter options
  const filterOptions = [
    { id: "all", label: "All" },
    { id: "active", label: "Active" },
    { id: "completed", label: "Done" },
  ];

  return (
    <div className="flex justify-center gap-2 mb-6 bg-gray-100 p-1.5 rounded-xl w-fit mx-auto shadow-inner">
      {filterOptions.map((option) => {
        const isActive = filter === option.id;

        return (
          <button
            key={option.id}
            onClick={() => setFilter(option.id)}
            className={`
              px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-200
              ${isActive
                ? "bg-white text-purple-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"}
            `}
          >
            {option.label}

            
            <span className="ml-2 text-xs opacity-60 bg-gray-200 px-1.5 py-0.5 rounded-full">
              {counts[option.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
