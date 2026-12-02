import cl from "classnames";
import { allIcons, IconName } from "../assets/icons";
import { useMemo } from "react";

type Size = "xs" | "sm" | "lg" | "xl";
type IconType = "tradition" | "legacyTrack";

type IconProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  icon: IconName;
  size?: Size;
  type?: IconType;
};

export default function Icon({ icon, size, type, className: imgClassName, ...imgProps }: IconProps): React.ReactNode {
  imgProps.src = allIcons[icon];
  const className = useMemo(() => {
    return cl(imgClassName, "Icon", { [`Icon--${size}`]: size, [`Icon--${type}`]: type });
  }, [imgClassName, size, type]);
  return <img className={className} {...imgProps} />;
}
