# Run

`npm run dev`

# TODO

- What is a reasonable max. learning/training skill
- Add tooltips with explanations and caveats to each section
- implement results_of_patronage_spouse_education_points_effect (accumulated in add_patronage_spouse_education_points_effect)
- Move Trait etc. into own file
- make modifier type and icons
  - https://ck3.paradoxwikis.com/Modifier_list
- Dynasty Legitimacy lvl. 5 effect 
  - icon
- Tooltips sometimes overflows page
- Describe Affinity better, include that it can be changed once and how
- Maybe: change UI to tabs?
- App: The Affinity should be a Radio component (not raw radio inputs), and why are SkillRadio and TraitRadio dedicated components?
- Does a Court Tutor require a DLC?
- Rename cultureTradition* to culturalTradition*
- Rename hasStoryTellerTradition to hasCultureTraditionStoryTeller

- Educator (Court Tutor vs Guardian): in some cases, e.g. when adding education points in education_point_acquisition_support_effect, the game
  checks for either a Guardian or, if none present, a Court Tutor. in other cases, it only considers one of the 2 (e.g. Beacon of Learning).
  - We could ask for all relvant info (Learning skill, taught Skill, Traits, traditions) from the court tutor only if no Guardian is set and then use that info.

- When does "Spouse is performing patronage task" have an effect? is that implemented? -> Tooltip if needed
- When does the Trait "Bastard" have an effect? -> Tooltip if needed
- When does "Player character is parent of child" have an effect? -> Tooltip if needed

- In bar graphs with many entries (30+), numbers dont align with the bars
  - maybe put numbers and bars into the same container?
- Use a high number precision lib?
- In the Education Level Probability Section, show the level Icon with the Probability Percentage next to it
  - maybe this replaces the bar chart
  - OR flip the barchart sideways, put level Icons on one side and Probability Percentages on the other
- Checkboxes have an ContentOutsidelabel slot(?), use that for all tooltips
  - Rename ContentOutsidelabel to ContentOutsideLabel
- probability.ts: give the type Map<(v: number, p: number) => number a name, find all usages and replace with new name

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
