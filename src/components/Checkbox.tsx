import React from 'react';
import { ReactNode, memo } from 'react';


type ContentOutsideLabelParams = {
  children?: ReactNode;
};

function ContentOutsideLabel({ children }: ContentOutsideLabelParams): React.ReactNode {
  return <>{children}</>;
}

type CheckboxParams = {
  value: boolean;
  setter: (v: boolean) => void;
  children?: ReactNode;
};

const Checkbox = memo(function ({ value, setter, children }: CheckboxParams): React.ReactNode {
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
      <input type="checkbox" className='Checkbox-Input' checked={value} onChange={() => setter(!value)} />
      {content}
    </label>
    {contentOutsideLabel}
  </div>;
});

const CheckboxContentOutsideLabel = memo(ContentOutsideLabel);

export { Checkbox, CheckboxContentOutsideLabel };
