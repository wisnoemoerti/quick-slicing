import { useState } from "react";
import checkWhite from "../assets/icons/check-white.svg";
import checkGrey from "../assets/icons/check-grey.svg";
import checkBlurGrey from "../assets/icons/check-blur-grey.svg";

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  showDivider?: boolean;
}

type CheckboxState = {
  checked: boolean;
  isHovered: boolean;
  isPressed: boolean;
};

const getCheckboxStyles = ({ checked, isHovered, isPressed }: CheckboxState): string => {
  const baseStyles = "w-6.25 h-6.25 rounded-md flex items-center justify-center cursor-pointer transition-all";
  const shadowStyles = isPressed ? "shadow-[0_0_0_3px_rgba(36,105,246,0.3)]" : "";

  let backgroundStyles = "";
  if (checked) {
    backgroundStyles = isHovered
      ? "bg-checkbox-active-hover border-none"
      : "bg-checkbox-active border-none";
  } else {
    if (isPressed) {
      backgroundStyles = "bg-white border border-checkbox-border-hover";
    } else if (isHovered) {
      backgroundStyles = "bg-white border border-checkbox-border-hover";
    } else {
      backgroundStyles = "bg-white border border-checkbox-border";
    }
  }

  return `${baseStyles} ${shadowStyles} ${backgroundStyles}`;
};

const getCheckIcon = ({ checked, isHovered, isPressed }: CheckboxState) => {
  if (checked) {
    return <img src={checkWhite} alt="checked" className="w-4.5 h-3.25" />;
  }
  if (isPressed) {
    return <img src={checkGrey} alt="pressed" className="w-4.5 h-3.25" />;
  }
  if (isHovered) {
    return <img src={checkBlurGrey} alt="hover" className="w-4.5 h-3.25" />;
  }
  return null;
};

export default function Checkbox({ label, checked, onChange, showDivider = false }: CheckboxProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => onChange(!checked);
  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);

  const checkboxState: CheckboxState = { checked, isHovered, isPressed };

  return (
    <div>
      <div className="flex items-center justify-between py-3 px-4">
        <label
          className="text-text-primary text-sm font-normal cursor-pointer flex-1"
          onClick={handleClick}
        >
          {label}
        </label>
        <div
          className={getCheckboxStyles(checkboxState)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onClick={handleClick}
        >
          {getCheckIcon(checkboxState)}
        </div>
      </div>
      {showDivider && (
        <div className="px-3.75">
          <div className="border-b border-divider" />
        </div>
      )}
    </div>
  );
}
