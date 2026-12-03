import React from "react";
import { ReactNode } from "react";
import { Icon } from "./Icon";


type ContentOutsideLabelParams = {
  children?: ReactNode;
};

function ContentOutsideLabel({ children }: ContentOutsideLabelParams): React.ReactNode {
  return <>{children}</>;
}

type CheckboxParams = {
  value: boolean;
  onChange: (v: boolean) => void;
  children?: ReactNode;
};

export function Checkbox({ value, onChange, children }: CheckboxParams): React.ReactNode {
  const content: React.ReactNode[] = [];
  const contentOutsideLabel: React.ReactNode[] = [];

  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === ContentOutsideLabel) {
      contentOutsideLabel.push(child);
    } else {
      content.push(child);
    }
  });

  return <div className='Checkbox'>
    <label className='Checkbox-Label'>
      <Icon icon={value ? "Icon_check" : "Icon_cross"} size="sm" className="Checkbox-Icon" />
      <input type="checkbox" className='Checkbox-Input' checked={value} onChange={() => onChange(!value)} style={{ display: "none" }} />
      {content}
    </label>
    {contentOutsideLabel}
  </div>;
}

Checkbox.ContentOutsideLabel = ContentOutsideLabel;
