import cl from "classnames";
import { useMemo } from "react";
import { allIcons, IconName } from "../assets/icons";

type Size = "xs" | "sm" | "lg" | "xl";
type IconType = "tradition" | "legacyTrack";

type IconProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  icon: IconName;
  size?: Size;
  type?: IconType;
};

export function Icon({ icon, size, type, className: imgClassName, ...imgProps }: IconProps): React.ReactNode {
  imgProps.src = allIcons[icon];
  const className = useMemo(() => {
    return cl(imgClassName, "Icon", { [`Icon--${size}`]: size, [`Icon--${type}`]: type });
  }, [imgClassName, size, type]);
  return <img className={className} {...imgProps} />;
}
