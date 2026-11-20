import cl from "classnames";
import { allIcons, IconName } from "../assets/icons";
import { useMemo } from "react";

type Size = "xs" | "sm" | "lg" | "xl";
type IconType = "tradition" | "legacyTrack";

type IconProps = {
  icon: IconName;
  size?: Size;
  type?: IconType;
};

export default function Icon({ icon, size, type }: IconProps): React.ReactNode {
  const className = useMemo(() => {
    return cl("Icon", { [`Icon--${size}`]: size, [`Icon--${type}`]: type });
  }, [size, type]);
  return <img className={className} src={allIcons[icon]} />;
}
