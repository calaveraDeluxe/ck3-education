import './App.css'
import { Trait, Affinity } from "./education/wardEducation";
import { wardEducation } from "./education/wardEducation";
import { courtEducator } from "./education/courtEducator";
import { university } from "./education/university";
import { PROBABILITY_MAP_IDENTITY, ProbabilityMap, merge } from "./probability";
import { quantize } from "./education/education";
import { useState } from 'react';
import { traitIcons } from './assets/trait-icons';
import classNames from 'classnames';

const traitToIcon = new Map<Trait, string>();
traitToIcon.set(Trait.BadIntellect1, traitIcons.Trait_intellect_bad_1);
traitToIcon.set(Trait.BadIntellect2, traitIcons.Trait_intellect_bad_2);
traitToIcon.set(Trait.BadIntellect3, traitIcons.Trait_intellect_bad_3);
traitToIcon.set(Trait.GoodIntellect1, traitIcons.Trait_intellect_good_1);
traitToIcon.set(Trait.GoodIntellect2, traitIcons.Trait_intellect_good_2);
traitToIcon.set(Trait.GoodIntellect3, traitIcons.Trait_intellect_good_3);
traitToIcon.set(Trait.Dull, traitIcons.Trait_dull);
traitToIcon.set(Trait.Shrewd, traitIcons.Trait_shrewd);
traitToIcon.set(Trait.Inbred, traitIcons.Trait_inbred);

const traitToName = new Map<Trait, string>();
traitToName.set(Trait.BadIntellect1, "Slow");
traitToName.set(Trait.BadIntellect2, "Stupid");
traitToName.set(Trait.BadIntellect3, "Imbecile");
traitToName.set(Trait.GoodIntellect1, "Quick");
traitToName.set(Trait.GoodIntellect2, "Intelligent");
traitToName.set(Trait.GoodIntellect3, "Genius");
traitToName.set(Trait.Dull, "Dull");
traitToName.set(Trait.Shrewd, "Shrewd");
traitToName.set(Trait.Inbred, "Inbred");


function createToggle<T>(compareValue: T | undefined, setter: (a: T | undefined) => void) {
  return function (value: T) {
    const newValue = value === compareValue ? undefined : value;
    setter(newValue);
  }
}

function useToggleState<T>() {
  const [value, setter] = useState<T>();
  const toggle = createToggle(value, setter);

  return [value, toggle, setter] as const;
}

function App() {
  const [childIntellectTrait, toggleChildIntellectTrait, _setChildIntellectTrait] = useToggleState<Trait>();
  const [childWisdomTrait, toggleChildWisdomTrait, _setChildWisdomTrait] = useToggleState<Trait>();
  const [childInbredTrait, toggleChildInbredTrait, _setChildInbredTrait] = useToggleState<Trait>();
  const childTraits = [childIntellectTrait, childWisdomTrait, childInbredTrait].filter((entry): entry is Trait => !!entry);

  const [childAffinity, setChildAffinity] = useState(Affinity.Neutral);
  const [visitsUniversity, setVisitsUniversity] = useState(false);
  const [hasEducator, setHasEducator] = useState(true);

  const [educatorIntellectTrait, toggleEducatorIntellectTrait, _setEducatorIntellectTrait] = useToggleState<Trait>();
  const [educatorWisdomTrait, toggleEducatorWisdomTrait, _setEducatorWisdomTrait] = useToggleState<Trait>();
  const educatorTraits = [educatorIntellectTrait, educatorWisdomTrait].filter((entry): entry is Trait => !!entry);

  const [educatorTrainingSkill, setEducatorTrainingSkill] = useState(0);
  const [educatorLearningSkill, setEducatorLearningSkill] = useState(0);

  const [hasStoryTellerTradition, setHasStoryTellerTradition] = useState(false);

  var probabilities = [
    wardEducation(
      childTraits,
      childAffinity,
      hasEducator,
      educatorTraits,
      educatorTrainingSkill,
      educatorLearningSkill,
      hasStoryTellerTradition
    ),
    visitsUniversity ? university() : PROBABILITY_MAP_IDENTITY
  ].reduce(merge);

  quantize(probabilities);

  function TraitRadio(options: Trait[], value: Trait | undefined, toggle: (trait: Trait) => void) {
    return <div className='Radio'>
      {options.map(trait => {
        const classes = classNames({ 'Radio-Button': true, 'Radio-Button--active': value === trait });
        const title = traitToName.get(trait);
        return <img key={trait} title={title} className={classes} onClick={() => toggle(trait)} src={traitToIcon.get(trait) || traitIcons.Trait_fickle} />
      })}
    </div>
  }

  function ChildSettings() {
    return <>
      {TraitRadio([Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3], childIntellectTrait, toggleChildIntellectTrait)}
      {TraitRadio([Trait.Dull, Trait.Shrewd], childWisdomTrait, toggleChildWisdomTrait)}
      {TraitRadio([Trait.Inbred], childInbredTrait, toggleChildInbredTrait)}
      <div>
        <label><input name="childAffinity" type="radio" value={Affinity.Negative} checked={childAffinity === Affinity.Negative} onChange={() => setChildAffinity(Affinity.Negative)} /> Negative</label>
        <label><input name="childAffinity" type="radio" value={Affinity.Neutral} checked={childAffinity === Affinity.Neutral} onChange={() => setChildAffinity(Affinity.Neutral)} /> Neutral</label>
        <label><input name="childAffinity" type="radio" value={Affinity.Positive} checked={childAffinity === Affinity.Positive} onChange={() => setChildAffinity(Affinity.Positive)} /> Positive</label>
      </div>
      <div>
        <label><input type="checkbox" checked={visitsUniversity} onChange={() => setVisitsUniversity(!visitsUniversity)} />Visits University</label>
      </div>
    </>
  }

  function EducatorSettings() {
    return <>
      {TraitRadio([Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3], educatorIntellectTrait, toggleEducatorIntellectTrait)}
      {TraitRadio([Trait.Dull, Trait.Shrewd], educatorWisdomTrait, toggleEducatorWisdomTrait)}
      <div>
        <label className='InputRange'><input type="range" min="0" max="80" value={educatorTrainingSkill} onChange={(event) => setEducatorTrainingSkill(parseInt(event.target.value))} /> {educatorTrainingSkill} Training Skill</label>
      </div>
      <div>
        <label className='InputRange'><input type="range" min="0" max="80" value={educatorLearningSkill} onChange={(event) => setEducatorLearningSkill(parseInt(event.target.value))} /> {educatorLearningSkill} Learning Skill</label>
      </div>
      <div>
        <label><input type="checkbox" checked={hasStoryTellerTradition} onChange={() => setHasStoryTellerTradition(!hasStoryTellerTradition)} />Has Storyteller Tradition</label>
      </div>
    </>
  }

  function BarChart(probabilityMap: ProbabilityMap, title: string) {
    const max = Math.max(...probabilityMap.values());
    return <div className='BarChart'>
      <div className="BarChart-Title">{title}</div>
      <div className="BarChart-Bars">
        {Array.from(probabilityMap.entries()).map(([k, v], i) => {
          const style = { "--BarChart-height": v / max } as React.CSSProperties;
          const key = `${k}-${v}-${i}`;
          return <div className='BarChart-Bar' style={style} key={key} title={`${k} - ${(Math.round(v * 100))}%`}></div>
        })}
      </div>
      <div className="BarChart-Legends">
        {Array.from(probabilityMap.entries()).map(([k, v], i) => {
          const key = `${k}-${v}-${i}`;
          return <div className='BarChart-Legend' key={key} title={`${k} - ${(Math.round(v * 100))}%`}>{k}</div>
        })}
      </div>
    </div>
  }

  return (
    <>
      <div className="Row">
        <div className="Column">
          <div className='Row'>
            {BarChart(probabilities, "Education points at 16th birthday")}
          </div>
          <div className="Row">
            {BarChart(quantize(probabilities), "Education level probability")}
          </div>
        </div>
        <div className='Column'>
        {ChildSettings()}
        <label><input type="checkbox" checked={hasEducator} onChange={() => setHasEducator(!hasEducator)} />Has Educator</label>
        {hasEducator ? EducatorSettings() : null}
      </div>
      </div>
    </>
  )
}

export default App;
