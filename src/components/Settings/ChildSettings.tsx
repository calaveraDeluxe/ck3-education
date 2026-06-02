import { memo, useMemo } from 'react';

import { Checkbox, CheckboxContentOutsideLabel } from '../Checkbox';
import SkillRadio from '../SkillRadio';
import TraitRadio from '../TraitRadio';
import Tooltip from '../Tooltip';
import Icon from '../Icon';
import { Trait, Affinity, Skill } from '../../lib/ck3Info';
import { ValueAndSetter, ValueAndToggle } from '../common-types';

const childEducationFocusSkillOptions = [Skill.Diplomacy, Skill.Martial, Skill.Stewardship, Skill.Intrigue, Skill.Learning];
const childIntellectTraitOptions = [Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3];
const childWisdomTraitOptions = [Trait.Dull, Trait.Shrewd];
const childInbredTraitOptions = [Trait.Inbred];
const childBastardTraitOptions = [Trait.Bastard, Trait.LegitimizedBastard];

type AffinityRadioProps = {
  childAffinity: Affinity;
  setChildAffinity: (affinity: Affinity) => void;
};

const AffinityRadio = memo(function ({ childAffinity, setChildAffinity }: AffinityRadioProps): React.ReactNode {
  return <div className='Radio'>
    Affinity:
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Negative} checked={childAffinity === Affinity.Negative} onChange={() => setChildAffinity(Affinity.Negative)} /> Negative</label>
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Neutral} checked={childAffinity === Affinity.Neutral} onChange={() => setChildAffinity(Affinity.Neutral)} /> Neutral</label>
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Positive} checked={childAffinity === Affinity.Positive} onChange={() => setChildAffinity(Affinity.Positive)} /> Positive</label>
    <Tooltip>
      Whether or not the child has an affinity for the choosen Education Focus
    </Tooltip>
  </div>;
});


type ChildSettingsProps =
  & ValueAndSetter<'childEducationFocusSkill', Skill>
  & ValueAndToggle<'childIntellectTrait', Trait | undefined, Trait>
  & ValueAndToggle<'childWisdomTrait', Trait | undefined, Trait>
  & ValueAndToggle<'childInbredTrait', Trait | undefined, Trait>
  & ValueAndToggle<'childBastardTrait', Trait | undefined, Trait>
  & ValueAndSetter<'hasCultureTraditionCharismatic', boolean>
  & ValueAndSetter<'hasCultureTraditionAgrarian', boolean>
  & ValueAndSetter<'hasKinLegacyStudiousYouth', boolean>
  & ValueAndSetter<'childAffinity', Affinity>
  & ValueAndSetter<'visitsUniversity', boolean>
  & ValueAndSetter<'estateHasEducationHall', boolean>
  & ValueAndSetter<'hasLegitimacyLegacyDieuEtMonDroit', boolean>;

function ChildSettings({
  childEducationFocusSkill,
  setChildEducationFocusSkill,
  childIntellectTrait,
  toggleChildIntellectTrait,
  childWisdomTrait,
  toggleChildWisdomTrait,
  childInbredTrait,
  toggleChildInbredTrait,
  childBastardTrait,
  toggleChildBastardTrait,
  hasCultureTraditionCharismatic,
  setHasCultureTraditionCharismatic,
  hasCultureTraditionAgrarian,
  setHasCultureTraditionAgrarian,
  hasKinLegacyStudiousYouth,
  setHasKinLegacyStudiousYouth,
  childAffinity,
  setChildAffinity,
  visitsUniversity,
  setVisitsUniversity,
  estateHasEducationHall,
  setEstateHasEducationHall,
  hasLegitimacyLegacyDieuEtMonDroit,
  setHasLegitimacyLegacyDieuEtMonDroit,
}: ChildSettingsProps): React.ReactNode {
  const checkboxVisitsUniversityContent = useMemo(() => <>
    Visits University
    <CheckboxContentOutsideLabel>
      <Tooltip>
        <div>Does the Guardian have a University building in their realm?</div>
        <a href="https://ck3.paradoxwikis.com/Attributes#Point_modifiers" target="_blank">Wiki</a>
      </Tooltip>
    </CheckboxContentOutsideLabel>
  </>, []);

  return <div className="SettingsSection">
    <div className='SettingsSection-Header'>Child</div>

    Education Focus:
    <SkillRadio options={childEducationFocusSkillOptions} value={childEducationFocusSkill} toggle={setChildEducationFocusSkill}></SkillRadio>

    <AffinityRadio childAffinity={childAffinity} setChildAffinity={setChildAffinity} />

    Traits:
    <TraitRadio options={childIntellectTraitOptions} value={childIntellectTrait} toggle={toggleChildIntellectTrait}></TraitRadio>
    <TraitRadio options={childWisdomTraitOptions} value={childWisdomTrait} toggle={toggleChildWisdomTrait}></TraitRadio>
    <TraitRadio options={childInbredTraitOptions} value={childInbredTrait} toggle={toggleChildInbredTrait}></TraitRadio>
    <TraitRadio options={childBastardTraitOptions} value={childBastardTrait} toggle={toggleChildBastardTrait}></TraitRadio>
    <Checkbox value={visitsUniversity} setter={setVisitsUniversity}>
      {checkboxVisitsUniversityContent}
    </Checkbox>

    <Checkbox value={hasKinLegacyStudiousYouth} setter={setHasKinLegacyStudiousYouth}>
      {useMemo(() => <>
        Has dynasty legacy "Studious Youth" <Icon icon='Kin_legacy_track' type='legacyTrack' />
        <Tooltip>
          <div>Does the childs dynasty have the second level of the Dynasty legacy "Kin"?</div>
          <a href="https://ck3.paradoxwikis.com/Dynasty#Kin" target="_blank">Wiki</a>
        </Tooltip>
      </>, [])}
    </Checkbox>

    <Checkbox value={hasCultureTraditionCharismatic} setter={setHasCultureTraditionCharismatic}>
      Has cultural tradition "Charismatic" <Icon icon='Tradition_Social_Charismatic_(Welcoming)' size='lg' type='tradition' />
      <Tooltip>
        <div>Does the childs culture have the cultural tradition "Charismatic"?</div>
        <div><em>(Only has an effect when the education focus is "Diplomacy")</em></div>
        <a href="https://ck3.paradoxwikis.com/Traditions#Charismatic" target="_blank">Wiki</a>
      </Tooltip>
    </Checkbox>

    <Checkbox value={hasCultureTraditionAgrarian} setter={setHasCultureTraditionAgrarian}>
      Has cultural tradition "Agrarian" <Icon icon='Tradition_Realm_Agrarian' size='lg' type='tradition' />
      <Tooltip>
        <div>Does the childs culture have the cultural tradition "Agrarian"?</div>
        <div><em>(Only has an effect when the education focus is "Martial")</em></div>
        <a href="https://ck3.paradoxwikis.com/Traditions#Agrarian" target="_blank">Wiki</a>
      </Tooltip>
    </Checkbox>

    <Checkbox value={estateHasEducationHall} setter={setEstateHasEducationHall}>
      Parent/Liege Estate has the "Education Hall" upgrade <Icon icon='Domicile_building_library' type='legacyTrack' />
      <Tooltip>
        <div>Does the parents estate have the "Education Hall" upgrade?</div>
        <div><em>(Requires the "Roads to Power" DLC)</em></div>
        <a href="https://ck3.paradoxwikis.com/Estate#Villa" target="_blank">Wiki</a>
      </Tooltip>
    </Checkbox>

    <Checkbox value={hasLegitimacyLegacyDieuEtMonDroit} setter={setHasLegitimacyLegacyDieuEtMonDroit}>
      Has dynasty legacy "Dieu et Mon Droit" (God and my right) <Icon icon='Legitimacy_legacy_track' type='legacyTrack' />
      <Tooltip>
        <div>Does the childs dynasty have the fifth level of the Dynasty legacy "Legitimacy"?</div>
        <div><em>Note that the legacy only works for one Skill type (selected when selecting the legacy) and has to match the childs education focus</em></div>
        <div><em>(Requires the "Legends of the Dead" DLC)</em></div>
        <a href="https://ck3.paradoxwikis.com/Estate#Villa" target="_blank">Wiki</a>
      </Tooltip>
    </Checkbox>
  </div>;
}

export default memo(ChildSettings);
