import { useState, useRef, useEffect } from "react";

export default function CustomDropdown({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  required = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    onChange(option.value);
    setIsOpen(false);
  };

  const selectedOption = options.find((option) => option.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full bg-transparent text-lg outline-none font-inter text-left flex items-center justify-between
          ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
          ${!selectedOption ? "text-gray-400" : "text-gray-900"}
        `}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <div
          className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {isOpen && !disabled && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {options.map((option, index) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option)}
              className={`
                w-full px-4 py-3 text-left text-lg font-inter hover:bg-gray-50 transition-colors
                ${index !== options.length - 1 ? "border-b border-gray-100" : ""}
                ${option.value === value ? "bg-[#0F4241] text-white hover:bg-[#0A3736]" : "text-gray-900"}
              `}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
