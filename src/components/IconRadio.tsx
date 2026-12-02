import { traitIcons } from "../assets/icons";
import cl from "classnames";


type IconRadioParams<T extends string> = {
  options: T[];
  value: T | undefined;
  toggle: (trait: T) => void;
  translations: Map<string, string>;
  icons: Map<string, string>;
};

export default function IconRadio<T extends string>({ options, value, toggle, translations, icons }: IconRadioParams<T>): React.ReactNode {
  return <div className='IconRadio'>
    {options.map(trait => {
      const classes = cl({ "IconRadio-Button": true, "IconRadio-Button--active": value === trait });
      const title = translations.get(trait);
      return <div key={trait} className="IconRadio-Option" onClick={() => toggle(trait)}>
        <img title={title} className={classes} src={icons.get(trait) || traitIcons.Trait_fickle} />
        <div className="IconRadio-Label">{title}</div>
      </div>;
    })}
  </div>;
}
