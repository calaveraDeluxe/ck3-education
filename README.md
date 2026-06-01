# Run

`npm run dev`

# TODO

- What is a reasonable max. learning/training skill
- Add tooltips with explanations and caveats to each section
- Move Trait etc. into own file
- Dynasty Legitimacy lvl. 5 effect
  - icon
- Tooltips sometimes overflows page
- Describe Affinity better, include that it can be changed once and how
- Maybe: change UI to tabs?
- App: The Affinity should be a Radio component (not raw radio inputs), and why are SkillRadio and TraitRadio dedicated components?
- Visit University changed significantly, implement new logic
- What are Northern Stories and Noble Adoption tradition?

- Educator (Court Tutor vs Guardian): in some cases, e.g. when adding education points in education_point_acquisition_support_effect, the game
  checks for either a Guardian or, if none present, a Court Tutor. in other cases, it only considers one of the 2 (e.g. Beacon of Learning).
  - We could ask for all relvant info (Learning skill, taught Skill, Traits, traditions) from the court tutor only if no Guardian is set and then use that info.

- When does the Trait "Bastard" have an effect? -> Tooltip if needed
- When does "Player character is parent of child" have an effect? -> Tooltip if needed

- In bar graphs with many entries (30+), numbers dont align with the bars
  - maybe put numbers and bars into the same container?
- Use a high number precision lib?
- In the Education Level Probability Section, show the level Icon with the Probability Percentage next to it
  - maybe this replaces the bar chart
  - OR flip the barchart sideways, put level Icons on one side and Probability Percentages on the other
- Checkboxes have an ContentOutsideLabel slot(?), use that for all tooltips
- App: some states are named in away that does not make it clear what character they belong to, e.g. `hasCulturalTraditionStoryTeller`
- Use Zod when loading from fragment
- When setting fragment, use setState (or whatever the "new" history api is called) instead of `window.location.hash` to prevent spamming the history
  - currently you can go back, but we dont react to the fragment change (do we want to?)
---------------------------------

https://ck3.paradoxwikis.com/Event_modding
https://ck3.paradoxwikis.com/Effects
https://ck3.paradoxwikis.com/Triggers
https://forum.paradoxplaza.com/forum/threads/basic-scripting-in-imperator.1288665/

https://vitejs.dev/guide/static-deploy

on_birthday // in birthday.txt
  on_specific_birthday // in birthday.txt
    on_16th_birthday // in childhood_on_actions.txt
      coming_of_age.000X // in coming_of_age_events.txt, where X is: 1 = Learning, 2 = Stewardship, 3 = Martial, 4 = Intrigue, 5 = Diplomacy
        results_of_patronage_spouse_education_points_effect
        results_of_university_education_points_effect
        dynasty_legacy_education_boost_effect -> 
        cultural_traditions_education_boost_effect
        court_tutor_education_boost_effect
        // Check of education_[education_type]_variable to determine Skill level
  on_birthday_childhood
    on_birthday_education_events
      childhood_education
        childhood_education.9002 // in childhood_education_events.txt
          education_point_acquisition_effect // in 00_education_effects.txt
            education_point_acquisition_support_effect // in 00_education_effects.txt
        childhood_education.1001
        childhood_education.9004 // in childhood_education_events.txt, Pedagogy effect (adds skillpoints)
        childhood_education_patronage
          childhood_education.9003
            add_patronage_spouse_education_points_effect




mermaid chart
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
