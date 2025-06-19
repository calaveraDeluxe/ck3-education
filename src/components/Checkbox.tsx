import React from "react";
import { ReactNode } from "react";


type ContentOutsidelabelParams = {
  children?: ReactNode;
};

function ContentOutsidelabel({ children }: ContentOutsidelabelParams): React.ReactNode {
  return <>{children}</>;
}

export default function Checkbox({ value, setter, children }: { value: boolean, setter: (v: boolean) => void, children?: ReactNode; }): React.ReactNode {

  const content: React.ReactNode[] = [];
  const contentOutsideLabel: React.ReactNode[] = [];

  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === ContentOutsidelabel) {
      contentOutsideLabel.push(child);
    } else {
      content.push(child);
    }
  });


  return <div>
    <label><input type="checkbox" checked={value} onChange={() => setter(!value)} />
      {content}
    </label>
    {contentOutsideLabel}
  </div>;
}

Checkbox.ContentOutsidelabel = ContentOutsidelabel;
