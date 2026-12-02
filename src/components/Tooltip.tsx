import cl from "classnames";
import { MouseEventHandler, useCallback, useEffect, useRef, useState } from "react";
import { miscIcons } from "../assets/icons";

const refs: Map<React.RefObject<HTMLDivElement | null>, () => void> = new Map();

function useOutsideClick(elementRef: React.RefObject<HTMLDivElement | null>, fn: () => void): void {
  useEffect(() => {
    refs.set(elementRef, fn);
    return (): void => {
      refs.delete(elementRef);
    };
  }, [elementRef, fn]);
}

document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  for (const [ref, callback] of refs) {
    if (ref.current && !ref.current.contains(target)) {
      callback();
    }
  }
});

function clearTimeoutRef(timeoutRef: React.RefObject<number | undefined>): void {
  clearTimeout(timeoutRef.current);
  timeoutRef.current = undefined;
}

type TooltipParams = React.PropsWithChildren<{
  iconName?: keyof typeof miscIcons;
}>;

export function Tooltip({ children, iconName }: TooltipParams): React.ReactNode {
  const [hover, setHover] = useState<boolean>(false);
  const [stuck, setStuck] = useState<boolean>(false);

  const timeoutRef = useRef<number>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  const onOutsideClick = useCallback(() => setStuck(false), []);
  useOutsideClick(containerRef, onOutsideClick);

  const onClick: MouseEventHandler = useCallback((event) => {
    event.preventDefault();
    clearTimeoutRef(timeoutRef);
    setStuck(!stuck);
  }, [stuck]);

  const onMouseEnter = useCallback(() => {
    if (timeoutRef.current === undefined && !stuck) {
      timeoutRef.current = setTimeout(() => setStuck(true), 1000);
    }
    setHover(true);
  }, [stuck]);

  const onMouseLeave = useCallback(() => {
    clearTimeoutRef(timeoutRef);
    setHover(false);
  }, []);

  const icon = iconName ? miscIcons[iconName] : miscIcons.Unknown;
  const open = hover || stuck;

  return <div ref={containerRef} className={cl("Tooltip", { "Tooltip--open": open, "Tooltip--stuck": stuck })}>
    <img className='Tooltip-Image' src={icon} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onClick={onClick}></img>
    <div className='Tooltip-Content'>
      {children}
      <div className='Tooltip-StickyHint'>Click to make sticky</div>
    </div>
  </div>;
}
