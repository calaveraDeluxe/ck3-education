import { useAtom, useAtomValue } from "jotai";
import { createBlock } from "../lib/block";
import { Skill, skilltoName, Trait } from "../lib/ck3Info";
import { useToggleAtom } from "../lib/useToggleState";
import { $childEducationFocusSkill, $educatorCultureHasTraditionDynasticPragmatism, $educatorCultureHasTraditionNobleAdoption, $educatorCultureHasTraditionNorthernStories, $educatorCultureHasTraditionStoryteller, $educatorHouseHasAttributeService, $educatorIntellectTrait, $educatorLearningSkillValue, $educatorTrainingSkillValue, $educatorWisdomTrait, $guardianCultureHasTraditionBeaconOfLearning, $hasEducator, $wardEducationResult } from "../store/store";
import { BarChartVertical } from "./BarChartVertical";
import { Checkbox } from "./Checkbox";
import { Icon } from "./Icon";
import { InputRangeSkill } from "./InputRangeSkill";
import { SettingsTooltip } from "./SettingsTooltip";
import { TraitRadio } from "./TraitRadio";


const $SettingsSection = createBlock("SettingsSection");

export function EducatorSettings(): React.ReactNode {
  const [childEducationFocusSkill] = useAtom($childEducationFocusSkill);
  const [hasEducator, setHasEducator] = useAtom($hasEducator);
  const [educatorIntellectTrait, toggleEducatorIntellectTrait] = useToggleAtom($educatorIntellectTrait);
  const [educatorWisdomTrait, toggleEducatorWisdomTrait] = useToggleAtom($educatorWisdomTrait);
  const [educatorTrainingSkillValue, setEducatorTrainingSkillValue] = useAtom($educatorTrainingSkillValue);
  const [educatorLearningSkillValue, setEducatorLearningSkillValue] = useAtom($educatorLearningSkillValue);
  const [educatorCultureHasTraditionStoryteller, setEducatorCultureHasTraditionStoryteller] = useAtom($educatorCultureHasTraditionStoryteller);
  const [educatorCultureHasTraditionNobleAdoption, setEducatorCultureHasTraditionNobleAdoption] = useAtom($educatorCultureHasTraditionNobleAdoption);
  const [educatorCultureHasTraditionDynasticPragmatism, setEducatorCultureHasTraditionDynasticPragmatism] = useAtom($educatorCultureHasTraditionDynasticPragmatism);
  const [educatorCultureHasTraditionNorthernStories, setEducatorCultureHasTraditionNorthernStories] = useAtom($educatorCultureHasTraditionNorthernStories);
  const [guardianCultureHasTraditionBeaconOfLearning, setGuardianCultureHasTraditionBeaconOfLearning] = useAtom($guardianCultureHasTraditionBeaconOfLearning);
  const [educatorHouseHasAttributeService, setEducatorHouseHasAttributeService] = useAtom($educatorHouseHasAttributeService);
  const wardEducationResult = useAtomValue($wardEducationResult);

  const trainingSkillIsLearning = childEducationFocusSkill === Skill.Learning;

  return <div className={$SettingsSection({ open: hasEducator })}>
    <div className={$SettingsSection.Header()}>
      <Checkbox value={hasEducator} onChange={setHasEducator}>
        <span>Educator</span>
      </Checkbox>
    </div>
    {hasEducator &&
      <div className={$SettingsSection.Body()}>
        Traits:
        <TraitRadio options={[Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3]} value={educatorIntellectTrait} toggle={toggleEducatorIntellectTrait}></TraitRadio>
        <TraitRadio options={[Trait.Dull, Trait.Shrewd]} value={educatorWisdomTrait} toggle={toggleEducatorWisdomTrait}></TraitRadio>

        {!trainingSkillIsLearning
          ? <InputRangeSkill skill={childEducationFocusSkill} skillValue={educatorTrainingSkillValue} setSkillValue={setEducatorTrainingSkillValue}>{skilltoName.get(childEducationFocusSkill)} skill</InputRangeSkill>
          : null
        }
        <InputRangeSkill skill={Skill.Learning} skillValue={educatorLearningSkillValue} setSkillValue={setEducatorLearningSkillValue}>Learning skill</InputRangeSkill>

        <Checkbox value={educatorCultureHasTraditionStoryteller} onChange={setEducatorCultureHasTraditionStoryteller}>
          Educator culture has the "Storytellers" tradition <Icon icon='Tradition_Social_Storytellers' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Storytellers'>
              <div>Does the educators culture have the "Storytellers" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorCultureHasTraditionNobleAdoption} onChange={setEducatorCultureHasTraditionNobleAdoption}>
          Educator culture has the "Noble Adoption" tradition <Icon icon='Tradition_Social_Noble_Adoption' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Noble_Adoption'>
              <div>Does the educators culture have the "Noble Adoption" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorCultureHasTraditionDynasticPragmatism} onChange={setEducatorCultureHasTraditionDynasticPragmatism}>
          Educator culture has the "Dynastic Pragmatism" tradition
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Dynastic_Pragmatism' requiresDlc='AllUnderHeaven'>
              <div>Does the educators culture have the "Dynastic Pragmatism" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorCultureHasTraditionNorthernStories} onChange={setEducatorCultureHasTraditionNorthernStories}>
          Educator culture has the "Northern Stories" tradition <Icon icon='Tradition_Social_Northern_Stories' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Northern_Stories' requiresDlc='NorthernLords'>
              <div>Does the educators culture have the "Northern Stories" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorHouseHasAttributeService} onChange={setEducatorHouseHasAttributeService}>
          Educator house has the "Service" attribute <Icon icon='Family_attribute_Service' size='sm' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Sōryō#Service' requiresDlc='AllUnderHeaven'>
              <div>Does the Educator house have the "Service" attribute?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={guardianCultureHasTraditionBeaconOfLearning} onChange={setGuardianCultureHasTraditionBeaconOfLearning}>
          Guardian culture has the "Beacon of Learning" tradition <Icon icon='Tradition_Social_Beacon_of_Learning' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Beacon_of_Learning' requiresDlc='LegacyOfPersia'>
              <div>Does the guardians culture have the "Beacon of Learning" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>
        <hr />
        <BarChartVertical entriesOrProbabilityMap={wardEducationResult} type="points" title="Ward Education point distribution" />
      </div>
    }
  </div>;
}
