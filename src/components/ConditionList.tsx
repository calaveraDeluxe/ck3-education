import { Condition, ConditionAnd, ConditionOr, ConditionText } from "../education/spousePatronage";
import { createBlock } from "../lib/block";
import { Icon } from "./Icon";


// const spouseCharacterModifiers = useAtomValue($spouseCharacterModifiers);
// const spouseTraits = useAtomValue($spouseTraits);
// const condition = spouseLearningTier2Condition(hostSpouseOpinionOfLiege, spouseCharacterModifiers, spouseTraits, hostSpouseLearningSkillValue, hostSpouseIsPerformingPatronageTask);


const $ConditionList = createBlock("ConditionList");

type ConditionListProps = { condition: Condition; };
export function ConditionList({ condition }: ConditionListProps): React.ReactNode {
  const type = condition.type;

  return <div className={$ConditionList({ type })} >
    {condition.type === "text" && <ConditionListText condition={condition} />}
    {condition.type === "and" && <ConditionListAnd condition={condition} />}
    {condition.type === "or" && <ConditionListOr condition={condition} />}
  </div>;
}

type ConditionListHeaderProps = { isMet: boolean; text: string; };
export function ConditionListHeader({ isMet, text }: ConditionListHeaderProps): React.ReactNode {
  return <div className={$ConditionList.Header()}>
    <Icon icon={isMet ? "Icon_check" : "Icon_cross"} size="sm" /> {text}
  </div>;
}

type ConditionListChilrenProps = { conditions: Condition[]; };
export function ConditionListChilren({ conditions }: ConditionListChilrenProps): React.ReactNode {
  return <div className={$ConditionList.Children()}>
    {conditions.map(condition => <ConditionList key={condition.id} condition={condition} />)}
  </div>;
}

type ConditionListTextProps = { condition: ConditionText; };
function ConditionListText({ condition }: ConditionListTextProps): React.ReactNode {
  return <ConditionListHeader isMet={condition.isMet()} text={condition.text} />;
}

type ConditionListAndProps = { condition: ConditionAnd; };
function ConditionListAnd({ condition }: ConditionListAndProps): React.ReactNode {
  return <>
    <ConditionListHeader isMet={condition.isMet()} text="AND" />
    <ConditionListChilren conditions={condition.conditions} />
  </>;
}

type ConditionListOrProps = { condition: ConditionOr; };
function ConditionListOr({ condition }: ConditionListOrProps): React.ReactNode {
  return <>
    <ConditionListHeader isMet={condition.isMet()} text="OR" />
    <ConditionListChilren conditions={condition.conditions} />
  </>;
}
