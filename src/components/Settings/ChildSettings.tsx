import { useAtom } from "jotai";
import { memo } from "react";
import { Affinity, Modifier, Skill, Trait } from "../../lib/ck3Info";
import { useToggleAtom } from "../../lib/useToggleState";
import { $childBastardTrait, $childCourtHasGovernmentMonasticHolyOrder, $childCultureHasTraditionAgrarian, $childCultureHasTraditionCharismatic, $childCultureHasTraditionFamilyEntrepreneurship, $childDynastyHasKinLegacyStudiousYouth, $childDynastyHasLegitimacyLegacyDieuEtMonDroit, $childEducationAffinity, $childEducationFocusSkill, $childEstateHasEducationHall, $childInbredTrait, $childIntellectTrait, $childModifierSpecialTutelage, $childModifierStudyingAtUniversity, $childReligionHasSpecialDoctrineAhimsa, $childWisdomTrait } from "../../store/store";
import { Checkbox } from "../Checkbox";
import Icon from "../Icon";
import ModifierRadio from "../ModifierRadio";
import { SettingsTooltip } from "../SettingsTooltip";
import SkillRadio from "../SkillRadio";
import Tooltip from "../Tooltip";
import TraitRadio from "../TraitRadio";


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

export function ChildSettings(): React.ReactNode {
  const [childEducationFocusSkill, setChildEducationFocusSkill] = useAtom($childEducationFocusSkill);
  const [childIntellectTrait, toggleChildIntellectTrait] = useToggleAtom($childIntellectTrait);
  const [childWisdomTrait, toggleChildWisdomTrait] = useToggleAtom($childWisdomTrait);
  const [childInbredTrait, toggleChildInbredTrait] = useToggleAtom($childInbredTrait);
  const [childBastardTrait, toggleChildBastardTrait] = useToggleAtom($childBastardTrait);
  const [childModifierSpecialTutelage, toggleChildModifierSpecialTutelage] = useToggleAtom($childModifierSpecialTutelage);
  const [childCultureHasTraditionCharismatic, setChildCultureHasTraditionCharismatic] = useAtom($childCultureHasTraditionCharismatic);
  const [childCultureHasTraditionAgrarian, setChildCultureHasTraditionAgrarian] = useAtom($childCultureHasTraditionAgrarian);
  const [childCultureHasTraditionFamilyEntrepreneurship, setChildCultureHasTraditionFamilyEntrepreneurship] = useAtom($childCultureHasTraditionFamilyEntrepreneurship);
  const [childReligionHasSpecialDoctrineAhimsa, setChildReligionHasSpecialDoctrineAhimsa] = useAtom($childReligionHasSpecialDoctrineAhimsa);
  const [childDynastyHasKinLegacyStudiousYouth, setChildDynastyHasKinLegacyStudiousYouth] = useAtom($childDynastyHasKinLegacyStudiousYouth);
  const [childEducationAffinity, setChildEducationAffinity] = useAtom($childEducationAffinity);
  const [childModifierStudyingAtUniversity, setChildModifierStudyingAtUniversity] = useToggleAtom($childModifierStudyingAtUniversity);
  const [estateHasEducationHall, setEstateHasEducationHall] = useAtom($childEstateHasEducationHall);
  const [childDynastyHasLegitimacyLegacyDieuEtMonDroit, setChildDynastyHasLegitimacyLegacyDieuEtMonDroit] = useAtom($childDynastyHasLegitimacyLegacyDieuEtMonDroit);
  const [childCourtHasGovernmentMonasticHolyOrder, setChildCourtHasGovernmentMonasticHolyOrder] = useAtom($childCourtHasGovernmentMonasticHolyOrder);

  return <div className="SettingsSection SettingsSection--open">
    <div className='SettingsSection-Header'>
      <Icon icon={"Child"} />
      <span>Child</span>
    </div>

    <div className='SettingsSection-Body'>
      Education Focus:
      <SkillRadio options={childEducationFocusSkillOptions} value={childEducationFocusSkill} toggle={setChildEducationFocusSkill}></SkillRadio>

      <AffinityRadio childAffinity={childEducationAffinity} setChildAffinity={setChildEducationAffinity} />

      Traits:
      <TraitRadio options={childIntellectTraitOptions} value={childIntellectTrait} toggle={toggleChildIntellectTrait}></TraitRadio>
      <TraitRadio options={childWisdomTraitOptions} value={childWisdomTrait} toggle={toggleChildWisdomTrait}></TraitRadio>
      <TraitRadio options={childInbredTraitOptions} value={childInbredTrait} toggle={toggleChildInbredTrait}></TraitRadio>
      <TraitRadio options={childBastardTraitOptions} value={childBastardTrait} toggle={toggleChildBastardTrait}></TraitRadio>

      Character Modifiers:
      {/* TODO: Create a class for this inline styling */}
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <ModifierRadio
          options={[Modifier.SpecialTutelage]}
          value={childModifierSpecialTutelage}
          toggle={toggleChildModifierSpecialTutelage} />

        <ModifierRadio
          options={[Modifier.StudyingAtUniversity]}
          value={childModifierStudyingAtUniversity}
          toggle={setChildModifierStudyingAtUniversity} />
      </div>

      {/* <SettingsTooltip wikiPath='Attributes#Point_modifiers'>
        <div>Does the child have the "Studying At University" modifier?</div>
      </SettingsTooltip> */}

      <Checkbox value={childCourtHasGovernmentMonasticHolyOrder} onChange={setChildCourtHasGovernmentMonasticHolyOrder}>
        The court the child is at has the government type "Monastic Holy Order"
        <Checkbox.ContentOutsideLabel>
          <SettingsTooltip wikiPath='Religion#Monastic_orders'>
            <div>Does the court the child is at have the government type "Monastic Holy Order"?</div>
          </SettingsTooltip>
        </Checkbox.ContentOutsideLabel>
      </Checkbox>

      <Checkbox value={childDynastyHasKinLegacyStudiousYouth} onChange={setChildDynastyHasKinLegacyStudiousYouth}>
        Child's dynasty has the "Studious Youth" legacy <Icon icon='Kin_legacy_track' size="sm" type='legacyTrack' />
        <SettingsTooltip wikiPath='Dynasty#Kin'>
          <div>Does the childs dynasty have the second level of the Dynasty legacy "Kin"?</div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childDynastyHasLegitimacyLegacyDieuEtMonDroit} onChange={setChildDynastyHasLegitimacyLegacyDieuEtMonDroit}>
        Child's dynasty has the "Dieu et Mon Droit" (God and my right) legacy <Icon icon='Legitimacy_legacy_track' size="sm" type='legacyTrack' />
        <SettingsTooltip wikiPath='Dynasty#Legitimacy' requiresDlc='LegendsOfTheDead'>
          <div>Does the childs dynasty have the fifth level of the Dynasty legacy "Legitimacy"?</div>
          <div><em>Note that the legacy only works for one Skill type (selected when selecting the legacy) and has to match the childs education focus</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childCultureHasTraditionCharismatic} onChange={setChildCultureHasTraditionCharismatic}>
        Child's culture has the "Charismatic" tradition <Icon icon='Tradition_Social_Charismatic_(Welcoming)' size='lg' type='tradition' />
        <SettingsTooltip wikiPath='Traditions#Charismatic'>
          <div>Does the childs culture have the cultural tradition "Charismatic"?</div>
          <div><em>(Only has an effect when the education focus is "Diplomacy")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childCultureHasTraditionAgrarian} onChange={setChildCultureHasTraditionAgrarian}>
        Child's culture has the "Agrarian" tradition <Icon icon='Tradition_Realm_Agrarian' size='lg' type='tradition' />
        <SettingsTooltip wikiPath='Traditions#Agrarian'>
          <div>Does the childs culture have the cultural tradition "Agrarian"?</div>
          <div><em>(Only has an effect when the education focus is "Martial")</em></div>
        </SettingsTooltip>
      </Checkbox>

      <Checkbox value={childCultureHasTraditionFamilyEntrepreneurship} onChange={setChildCultureHasTraditionFamilyEntrepreneurship}>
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
