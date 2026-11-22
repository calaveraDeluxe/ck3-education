import classNames from "classnames";
import { MouseEventHandler, useState } from "react";
import { miscIcons } from "../assets/icons";

type TooltipParams = React.PropsWithChildren<{
  iconName?: keyof typeof miscIcons;
}>;

export default function Tooltip({ children, iconName }: TooltipParams): React.ReactNode {
  const [hover, setHover] = useState<boolean>(false);
  const [stuck, setStuck] = useState<boolean>(false);

  const onClick: MouseEventHandler = (event) => {
    event.preventDefault();
    setStuck(!stuck);
  };

  const icon = iconName ? miscIcons[iconName] : miscIcons.Unknown;
  const open = hover || stuck;

  return <div className={classNames("Tooltip", { "Tooltip--open": open, "Tooltip--stuck": stuck })}>
    <img className='Tooltip-Image' src={icon} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onClick}></img>
    <div className='Tooltip-Content'>
      {children}
      <div className='Tooltip-StickyHint'>Click to make sticky</div>
    </div>
  </div>;
}
