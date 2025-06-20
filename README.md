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
- When the Education Focus is Learning, only show one slider in the Educator section
- Does a Court Tutor require a DLC?

- When does "Spouse is performing patronage task" have an effect? is that implemented? -> Tooltip if needed
- When does the Trait "Bastard" have an effect? -> Tooltip if needed
- When does "Player character is parent of child" have an effect? -> Tooltip if needed
- In bar graphs with many entries (30+), numbers dont align with the bars
  - maybe put numbers and bars into the same container?
- Use a high number precision lib?
- The Education Level Segment Chart does not show level 5
- The level 5 Bar in the charts needs a better color
- "quantize": This function name is too generic - it quantizes (is that even the right word?) specifically to CK3 Education levels
- In the Education Level Probability Section, show the level Icon with the Probability Percentage next to it
  - maybe this replaces the bar chart
  - OR flip the barchart sideways, put level Icons on one side and Probability Percentages on the other

- cultural_traditions_education_boost_effect
  - guardian_education_better_outcomes // only set by tradition_fp3_beacon_of_learning (only with legacy_of_persia DLC)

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
        childhood_education.9002
        childhood_education.1001
        childhood_education.9004 // Pedagogy effect (adds skillpoints)

        childhood_education_patronage
          childhood_education.9003
            add_patronage_spouse_education_points_effect
