import { memo } from "react";

import { Checkbox } from "../Checkbox";
import SkillRadio from "../SkillRadio";
import TraitRadio from "../TraitRadio";
import Tooltip from "../Tooltip";
import Icon from "../Icon";
import { Trait, Affinity, Skill, Modifier } from "../../lib/ck3Info";
import { ValueAndSetter, ValueAndToggle } from "../common-types";
import { SettingsTooltip } from "../SettingsTooltip";
import ModifierRadio from "../ModifierRadio";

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
  & ValueAndSetter<"childEducationFocusSkill", Skill>
  & ValueAndToggle<"childIntellectTrait", Trait | undefined, Trait>
  & ValueAndToggle<"childWisdomTrait", Trait | undefined, Trait>
  & ValueAndToggle<"childInbredTrait", Trait | undefined, Trait>
  & ValueAndToggle<"childBastardTrait", Trait | undefined, Trait>
  & ValueAndToggle<"childHasSpecialTutelageModifier", Modifier | undefined, Modifier>
  & ValueAndSetter<"hasCultureTraditionCharismatic", boolean>
  & ValueAndSetter<"hasCultureTraditionAgrarian", boolean>
  & ValueAndSetter<"childHasCultureTraditionFamilyEntrepreneurship", boolean>
  & ValueAndSetter<"childReligionHasSpecialDoctrineAhimsa", boolean>
  & ValueAndSetter<"hasKinLegacyStudiousYouth", boolean>
  & ValueAndSetter<"childAffinity", Affinity>
  & ValueAndSetter<"visitsUniversity", boolean>
  & ValueAndSetter<"estateHasEducationHall", boolean>
  & ValueAndSetter<"hasLegitimacyLegacyDieuEtMonDroit", boolean>
  & ValueAndSetter<"hasCourtGovernmentMonasticHolyOrder", boolean>;

export function ChildSettings({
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
  childHasSpecialTutelageModifier,
  toggleChildHasSpecialTutelageModifier,
  hasCultureTraditionCharismatic,
  setHasCultureTraditionCharismatic,
  hasCultureTraditionAgrarian,
  setHasCultureTraditionAgrarian,
  childHasCultureTraditionFamilyEntrepreneurship,
  setChildHasCultureTraditionFamilyEntrepreneurship,
  childReligionHasSpecialDoctrineAhimsa,
  setChildReligionHasSpecialDoctrineAhimsa,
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
  hasCourtGovernmentMonasticHolyOrder,
  setHasCourtGovernmentMonasticHolyOrder
}: ChildSettingsProps): React.ReactNode {
  return <div className="SettingsSection SettingsSection--open">
    <div className='SettingsSection-Header'>
      <span>Child</span>
    </div>

    <div className='SettingsSection-Body'>
      Education Focus:
      <SkillRadio options={childEducationFocusSkillOptions} value={childEducationFocusSkill} toggle={setChildEducationFocusSkill}></SkillRadio>

      <AffinityRadio childAffinity={childAffinity} setChildAffinity={setChildAffinity} />

      Traits:
      <TraitRadio options={childIntellectTraitOptions} value={childIntellectTrait} toggle={toggleChildIntellectTrait}></TraitRadio>
      <TraitRadio options={childWisdomTraitOptions} value={childWisdomTrait} toggle={toggleChildWisdomTrait}></TraitRadio>
      <TraitRadio options={childInbredTraitOptions} value={childInbredTrait} toggle={toggleChildInbredTrait}></TraitRadio>
      <TraitRadio options={childBastardTraitOptions} value={childBastardTrait} toggle={toggleChildBastardTrait}></TraitRadio>

      Character Modifiers:
      <ModifierRadio
        options={[Modifier.SpecialTutelage]}
        value={childHasSpecialTutelageModifier}
        toggle={toggleChildHasSpecialTutelageModifier} />

      <Checkbox value={hasCourtGovernmentMonasticHolyOrder} onChange={setHasCourtGovernmentMonasticHolyOrder}>
        The court the child is at has the government type "Monastic Holy Order"
        <Checkbox.ContentOutsideLabel>
          <SettingsTooltip wikiPath='Religion#Monastic_orders'>
            <div>Does the court the child is at have the government type "Monastic Holy Order"?</div>
          </SettingsTooltip>
        </Checkbox.ContentOutsideLabel>
      </Checkbox>

      <Checkbox value={visitsUniversity} onChange={setVisitsUniversity}>
        Child visits University
        <Checkbox.ContentOutsideLabel>
          <SettingsTooltip wikiPath='Attributes#Point_modifiers'>
            <div>Does the Guardian have a University building in their realm?</div>
          </SettingsTooltip>
        </Checkbox.ContentOutsideLabel>
      </Checkbox>

      <Checkbox value={hasKinLegacyStudiousYouth} onChange={setHasKinLegacyStudiousYouth}>
        Child's dynasty has the "Studious Youth" legacy <Icon icon='Kin_legacy_track' size="sm" type='legacyTrack' />
        <SettingsTooltip wikiPath='Dynasty#Kin'>
          <div>Does the childs dynasty have the second level of the Dynasty legacy "Kin"?</div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={hasLegitimacyLegacyDieuEtMonDroit} onChange={setHasLegitimacyLegacyDieuEtMonDroit}>
        Child's dynasty has the "Dieu et Mon Droit" (God and my right) legacy <Icon icon='Legitimacy_legacy_track' size="sm" type='legacyTrack' />
        <SettingsTooltip wikiPath='Dynasty#Legitimacy' requiresDlc='LegendsOfTheDead'>
          <div>Does the childs dynasty have the fifth level of the Dynasty legacy "Legitimacy"?</div>
          <div><em>Note that the legacy only works for one Skill type (selected when selecting the legacy) and has to match the childs education focus</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={hasCultureTraditionCharismatic} onChange={setHasCultureTraditionCharismatic}>
        Child's culture has the "Charismatic" tradition <Icon icon='Tradition_Social_Charismatic_(Welcoming)' size='lg' type='tradition' />
        <SettingsTooltip wikiPath='Traditions#Charismatic'>
          <div>Does the childs culture have the cultural tradition "Charismatic"?</div>
          <div><em>(Only has an effect when the education focus is "Diplomacy")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={hasCultureTraditionAgrarian} onChange={setHasCultureTraditionAgrarian}>
        Child's culture has the "Agrarian" tradition <Icon icon='Tradition_Realm_Agrarian' size='lg' type='tradition' />
        <SettingsTooltip wikiPath='Traditions#Agrarian'>
          <div>Does the childs culture have the cultural tradition "Agrarian"?</div>
          <div><em>(Only has an effect when the education focus is "Martial")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childHasCultureTraditionFamilyEntrepreneurship} onChange={setChildHasCultureTraditionFamilyEntrepreneurship}>
        Child's culture has the "Family Business" tradition <Icon icon='Tradition_Realm_Family_Business' size='lg' type='tradition' />
        <SettingsTooltip wikiPath='Traditions#Family_Business'>
          <div>Does the childs culture have the cultural tradition "Family Business"?</div>
          <div><em>(Only has an effect when the education focus is "Stewardship")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childReligionHasSpecialDoctrineAhimsa} onChange={setChildReligionHasSpecialDoctrineAhimsa}>
        Child's religion has the special doctrine "Ahimsa" <Icon icon='Special_doctrine_holy_blessing' size='sm' type='legacyTrack' />
        <SettingsTooltip wikiPath='Dharmic_religions#Jainism'>
          <div>Does the childs religion have the special tradition "Ahimsa"?</div>
          <div><em>(Only has an effect when the education focus is "Stewardship")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={estateHasEducationHall} onChange={setEstateHasEducationHall}>
        Child's Parent/Liege Estate has the "Education Hall" upgrade <Icon icon='Domicile_building_library' size='sm' type='legacyTrack' />
        <SettingsTooltip wikiPath='Estate#Villa' requiresDlc='RoadsToPower'>
          <div>Does the parents estate have the "Education Hall" upgrade?</div>
        </SettingsTooltip>
      </Checkbox>
    </div>
  </div>;
}
