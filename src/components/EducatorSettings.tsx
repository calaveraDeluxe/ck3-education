import { Trait, Skill } from "../lib/ck3Info";
import { Checkbox } from "./Checkbox";
import { ValueAndToggle, ValueAndSetter } from "./common-types";
import Icon from "./Icon";
import InputRangeSkill from "./InputRangeSkill";
import { SettingsTooltip } from "./SettingsTooltip";
import TraitRadio from "./TraitRadio";
import cl from "classnames";


type EducatorSettingsProps =
  & { childEducationFocusSkill: Skill; }
  & ValueAndSetter<"hasEducator", boolean>
  & ValueAndToggle<"educatorIntellectTrait", Trait | undefined, Trait>
  & ValueAndToggle<"educatorWisdomTrait", Trait | undefined, Trait>
  & ValueAndSetter<"educatorTrainingSkill", Skill>
  & ValueAndSetter<"educatorLearningSkill", Skill>
  & ValueAndSetter<"educatorHasCulturalTraditionStoryteller", boolean>
  & ValueAndSetter<"educatorHasCultureTraditionBeaconOfLearning", boolean>
  & ValueAndSetter<"educatorHasCulturalTraditionNobleAdoption", boolean>
  & ValueAndSetter<"educatorHasCulturalTraditionDynasticPragmatism", boolean>
  & ValueAndSetter<"educatorHasCulturalTraditionNorthernStories", boolean>
  & ValueAndSetter<"educatorHouseHasAttributeService", boolean>;

export function EducatorSettings({
  childEducationFocusSkill,
  hasEducator,
  setHasEducator,
  educatorIntellectTrait,
  toggleEducatorIntellectTrait,
  educatorWisdomTrait,
  toggleEducatorWisdomTrait,
  educatorTrainingSkill,
  setEducatorTrainingSkill,
  educatorLearningSkill,
  setEducatorLearningSkill,
  educatorHasCulturalTraditionStoryteller,
  setEducatorHasCulturalTraditionStoryteller,
  educatorHasCultureTraditionBeaconOfLearning,
  setEducatorHasCultureTraditionBeaconOfLearning,
  educatorHasCulturalTraditionNobleAdoption,
  setEducatorHasCulturalTraditionNobleAdoption,
  educatorHasCulturalTraditionDynasticPragmatism,
  setEducatorHasCulturalTraditionDynasticPragmatism,
  educatorHasCulturalTraditionNorthernStories,
  setEducatorHasCulturalTraditionNorthernStories,
  educatorHouseHasAttributeService,
  setEducatorHouseHasAttributeService
}: EducatorSettingsProps): React.ReactNode {
  return <div className={cl("SettingsSection", { "SettingsSection--open": hasEducator })}>
    <div className='SettingsSection-Header'>
      <Checkbox value={hasEducator} onChange={setHasEducator}>
        <span>Educator</span>
      </Checkbox>
    </div>
    {hasEducator &&
      <div className="SettingsSection-Body">
        <TraitRadio options={[Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3]} value={educatorIntellectTrait} toggle={toggleEducatorIntellectTrait}></TraitRadio>
        <TraitRadio options={[Trait.Dull, Trait.Shrewd]} value={educatorWisdomTrait} toggle={toggleEducatorWisdomTrait}></TraitRadio>
        <InputRangeSkill skill={childEducationFocusSkill} skillValue={educatorTrainingSkill} setSkillValue={setEducatorTrainingSkill}>Training skill</InputRangeSkill>
        <InputRangeSkill skill={Skill.Learning} skillValue={educatorLearningSkill} setSkillValue={setEducatorLearningSkill}>Learning skill</InputRangeSkill>

        <Checkbox value={educatorHasCulturalTraditionStoryteller} onChange={setEducatorHasCulturalTraditionStoryteller}>
          Educator culture has the "Storytellers" tradition <Icon icon='Tradition_Social_Storytellers' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Storytellers'>
              <div>Does the educators culture have the "Storytellers" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorHasCulturalTraditionNobleAdoption} onChange={setEducatorHasCulturalTraditionNobleAdoption}>
          Educator culture has the "Noble Adoption" tradition <Icon icon='Tradition_Social_Noble_Adoption' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Noble_Adoption'>
              <div>Does the educators culture have the "Noble Adoption" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorHasCulturalTraditionDynasticPragmatism} onChange={setEducatorHasCulturalTraditionDynasticPragmatism}>
          Educator culture has the "Dynastic Pragmatism" tradition
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Dynastic_Pragmatism' requiresDlc='AllUnderHeaven'>
              <div>Does the educators culture have the "Dynastic Pragmatism" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>

        <Checkbox value={educatorHasCulturalTraditionNorthernStories} onChange={setEducatorHasCulturalTraditionNorthernStories}>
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

        <Checkbox value={educatorHasCultureTraditionBeaconOfLearning} onChange={setEducatorHasCultureTraditionBeaconOfLearning}>
          Guardian culture has the "Beacon of Learning" tradition <Icon icon='Tradition_Social_Beacon_of_Learning' size='lg' type='tradition' />
          <Checkbox.ContentOutsideLabel>
            <SettingsTooltip wikiPath='Traditions#Beacon_of_Learning' requiresDlc='LegacyOfPersia'>
              <div>Does the guardians culture have the "Beacon of Learning" tradition?</div>
            </SettingsTooltip>
          </Checkbox.ContentOutsideLabel>
        </Checkbox>
      </div>
    }
  </div>;
}
