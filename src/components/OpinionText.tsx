import cl from 'classnames';

export default function OpinionText({ value }: { value: number; }): React.ReactNode {
  return <span className={cl('Opinion', { 'Opinion--positive': value >= 0, 'Opinion--negative': value < 0 })}>{value}</span>;
}
