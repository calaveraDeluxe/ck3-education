# Run

`npm run dev`

# TODO

- ward education: `scope:educator.house ?= { has_house_aspiration_parameter = service_house_improved_educator_outcome_chance }`
- What is a reasonable max. learning/training skill
- Add tooltips with explanations and caveats to each section
- Tooltips sometimes overflows page
- Describe Affinity better, include that it can be changed once and how
- change UI to tabs
- App: The Affinity should be a Radio component (not raw radio inputs)
- Why are SkillRadio and TraitRadio dedicated components?
- What are Northern Stories and Noble Adoption tradition?
- Educator (Court Tutor vs Guardian vs Guru): in some cases, e.g. when adding education points in education_point_acquisition_support_effect, the game checks for either a Guardian or, if none present, a Court Tutor. in other cases, it only considers one of them (e.g. Beacon of Learning).
  - We could ask for all relvant info (Learning skill, taught Skill, Traits, traditions) from the court tutor only if no Guardian is set and then use that info.

- When does the Trait "Bastard" have an effect? -> Tooltip if needed

- In bar graphs with many entries (30+), numbers dont align with the bars
  - Put numbers and bars into the same container?
  - Consolidate runs of very low numbers at start/end into one entry?
- Use a high number precision lib?
- Checkboxes have an ContentOutsideLabel slot(?), use that for all tooltips
- When setting fragment, use pushState (or whatever the "new" history api is called) instead of `window.location.hash` to prevent spamming the history
  - currently you can go back, but we dont react to the fragment change (do we want to?)
- Educator: when the child focus is learning, the educator settings have 2 independent learning sliders
- have a compare function that locks in the current settings and compares them to whatever is selected later
- check that the order of effects is the same as in game; this is relevant for e.g. Beacon of Learning
- In some places variables/fields have a type of Skill/Trait where we know more precisly what Skills/Traits can be selected

- check all places where `education_point_acquisition_effect` is called in addition to `on_birthday_childhood`

- Icons:
  - university -> https://ck3.paradoxwikis.com/Special_districts#Universities

- Replace React.ReactElement with React.ReactNode
- unify exports (remove export default)
- document what educator means (guardian -> court tutor -> guru)
- in tooltip, document what each option roughly does (e.g. changes probability, is applied at 16th birthday etc.)
- better colors for "Spouse Patronge point distribution" chart
- start level at 1, not 0
- Brand type for level, points
- jotai state history for undo/redo
  - there are o will be settings that need to be excluded from undo, how would that be done?
---------------------------------


https://ck3.paradoxwikis.com/Event_modding
https://ck3.paradoxwikis.com/Effects
https://ck3.paradoxwikis.com/Triggers
https://forum.paradoxplaza.com/forum/threads/basic-scripting-in-imperator.1288665/

https://vitejs.dev/guide/static-deploy

on_birthday // in common/on_action/birthday.txt
  on_specific_birthday // in common/on_action/birthday.txt
    on_6th_birthday // events/education_and_childhood/childhood_education_events.txt
      
    on_16th_birthday // in common/on_action/childhood_on_actions.txt
      coming_of_age.000X // in coming_of_age_events.txt, where X is: 1 = Learning, 2 = Stewardship, 3 = Martial, 4 = Intrigue, 5 = Diplomacy
        results_of_patronage_spouse_education_points_effect
        results_of_university_education_points_effect
        dynasty_legacy_education_boost_effect
        cultural_traditions_education_boost_effect
          guardian_education_better_outcomes (set by tradition: Beacon of learning)
          diplomacy_education_better_outcomes (set by tradition: Charismatic)
          martial_education_worse_outcomes (set by tradition: Intensive Farming, Agrarian)
        court_tutor_education_boost_effect
        monastic_education_boost_effect
          if government_has_flag = government_is_monastic_holy_order
            if has_focus = education_stewardship
            if has_focus = education_learning
        if(Stewardship | Intrigue | Diplomacy) domicile_education_bonus_effect
        // Check of education_[education_type]_variable to determine Skill level
  on_birthday_childhood
    on_birthday_education_events
      childhood_education_boost
        childhood_education.9103
      childhood_education
        childhood_education.9002 // in childhood_education_events.txt
          education_point_acquisition_effect // in 00_education_effects.txt
            education_point_acquisition_support_effect // in 00_education_effects.txt
              better_ward_education (set by tradition: Storytellers, Noble Adoption, Dynastic Pragmatism, Northern Stories)
        childhood_education.1001
        childhood_education.9004 // in childhood_education_events.txt, Pedagogy effect (adds skillpoints)
        childhood_education_patronage
          childhood_education.9003
            add_patronage_spouse_education_points_effect


guardian_education_better_outcomes
  set by
    common/culture/traditions/03_fp3_traditions.txt
      tradition_fp3_beacon_of_learning (Beacon of Learning)
  used by
    common/scripted_effects/00_education_effects.txt
      cultural_traditions_education_boost_effect
        checked on
          child.guardian

diplomacy_education_better_outcomes
  set by
    common/culture/traditions/00_societal_traditions.txt
      tradition_welcoming (Charismatic)
  used by
    common/scripted_effects/00_education_effects.txt
      cultural_traditions_education_boost_effect

martial_education_worse_outcomes
  set by
    common/culture/traditions/tgp_traditions.txt
      tradition_intensive_farming (Intensive Farming) (requires All Under Heaven DLC)
    common/culture/traditions/00_realm_traditions.txt
      tradition_agrarian (Agrarian)
  used by
    common/scripted_effects/00_education_effects.txt
      cultural_traditions_education_boost_effect

better_ward_education
  set by
    common/culture/traditions/00_societal_traditions.txt
      tradition_storytellers (Storytellers)
      tradition_noble_adoption (Noble Adoption)
    common/culture/traditions/tgp_traditions.txt
      tradition_tgp_japanese_houses (Dynastic Pragmatism) (requires All Under Heaven DLC)
    common/culture/traditions/01_fp1_traditions.txt
      tradition_fp1_northern_stories (Northern Stories) (Requires Northern Lords DLC)
  used by
    common/scripted_effects/00_education_effects.txt
      education_point_acquisition_support_effect
        checked on
          child.guardian
          OR court_owner.court_tutor_court_position
          OR court_owner.court_guru_court_position


---

`rg -g '!*.yml' foo`
`rg -i -g '*engl*.yml' foo`

mermaid chart
```
---
config:
  layout: elk
  markdownAutoWrap: false
---
flowchart LR
subgraph character_interactions/00_education_interactions.txt
X1["`
**educate_child_interaction**
_Designate guardian and ward in your own court_
actor = guardian.liege - can be same as guardian
secondary_actor = guardian
recipient = ward.liege - can be same as ward
secondary_recipient = ward
`"]
X2["`
**offer_ward_interaction**
_Offer a ward to a landed character_
actor = ward.liege - can be same as ward
secondary_actor = ward
recipient = guardian.liege - can be same as guardian
secondary_recipient = guardian
`"]
X3["`
**offer_guardianship_interaction**
_Request guardianship_
actor = guardian.liege - can be same as guardian
secondary_actor = guardian
recipient = ward.liege - can be same as ward
secondary_recipient = ward
`"]
end

subgraph scripted_effects/00_interaction_effects.txt
R0["educate_child_interaction_effect"]
R1["education_flags_tooltips_effect"]
end

X1 --> R0
X2 --> R0
X3 --> R0
R0 --> R1
```

```
---
config:
  layout: elk
  markdownAutoWrap: false
---

flowchart LR

subgraph common/on_action/birthday.txt

on_birthday["`
**on_birthday**
`"]

on_specific_birthday["`
**on_specific_birthday**
`"]

on_birthday_childhood["`
**on_birthday_childhood**
`"]

end

subgraph common/on_action/childhood_on_actions.txt

on_6th_birthday["`
**on_6th_birthday**
`"]

on_16th_birthday["`
**on_16th_birthday**
`"]

end

subgraph events/education_and_childhood/childhood_education_events.txt

childhood_education.9001["`
**childhood_education.9001**
add_character_flag = natural_education_progression
set_default_education = yes
`"]

childhood_education.9103["`
**childhood_education.9103**
`"]

childhood_education.0005["`
**childhood_education.0005**
`"]

childhood_education.0007["`
**childhood_education.0007**
`"]

end

subgraph events/education_and_childhood/coming_of_age_events.txt

coming_of_age.0001["`
**coming_of_age.0001 (Learning)**
`"]

coming_of_age.0002["`
**coming_of_age.0002 (Stewardship)**
`"]

coming_of_age.0003["`
**coming_of_age.0003 (Martial)**
`"]

coming_of_age.0004["`
**coming_of_age.0004 (Intrigue)**
`"]

coming_of_age.0005["`
**coming_of_age.0005 (Diplomacy)**
`"]

end

subgraph common/scripted_effects/00_education_effects.txt

education_point_acquisition_effect["`
**education_point_acquisition_effect**
`"]

education_point_acquisition_support_effect["`
**education_point_acquisition_support_effect**
scope educator = guardian | court_tutor | court_guru

`"]

end

on_birthday -->|1| on_specific_birthday
on_birthday -->|2| on_birthday_childhood
on_specific_birthday -->|1| on_6th_birthday
on_specific_birthday -->|2| on_16th_birthday

on_6th_birthday -->|1| childhood_education.9001

on_16th_birthday -->|1| childhood_education.9103
on_16th_birthday -->|2| coming_of_age.0001
on_16th_birthday -->|3| coming_of_age.0002
on_16th_birthday -->|4| coming_of_age.0003
on_16th_birthday -->|5| coming_of_age.0004
on_16th_birthday -->|6| coming_of_age.0005
on_16th_birthday -->|7| childhood_education.0005
on_16th_birthday -->|8| childhood_education.0007

childhood_education.9103 -->|1| education_point_acquisition_effect

education_point_acquisition_effect -->|1| education_point_acquisition_support_effect
```
