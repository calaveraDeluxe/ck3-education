import cl from "classnames";
import { useAtom, useAtomValue } from "jotai";
import { Activity } from "react";
import "./App.scss";
import { Column } from "./components/Column";
import { CourtTutorSettings } from "./components/CourtTutorSettings";
import { EducationLevelBarChart } from "./components/EducationLevelBarChart";
import { EducationLevelTable } from "./components/EducationLevelTable";
import { EducationPointsBarChart } from "./components/EducationPointsBarChart";
import { EducatorSettings } from "./components/EducatorSettings";
import { HostSpouseSettings } from "./components/HostSpouseSettings";
import "./components/IconGrid";
import { Icons } from "./components/IconGrid";
import { Row } from "./components/Row";
import { ChildSettings } from "./components/Settings/ChildSettings";
import { $childEducationFocusSkill, $culturalTraditionBeaconOfLearningPoints, $hasCourtTutor, $hasEducator, $hostHasSpouse, $probabilities, $quantizedProbabilities, $selectedTab, $spousePatrongeResult, $wardEducationResult } from "./store/store";
import { Icon } from "./components/Icon";


export function App(): React.ReactNode {
  const probabilities = useAtomValue($probabilities);
  const quantizedProbabilities = useAtomValue($quantizedProbabilities);
  const childEducationFocusSkill = useAtomValue($childEducationFocusSkill);
  const wardEducationResult = useAtomValue($wardEducationResult);
  const spousePatrongeResult = useAtomValue($spousePatrongeResult);
  const culturalTraditionBeaconOfLearningPoints = useAtomValue($culturalTraditionBeaconOfLearningPoints);

  const [selectedTab, setSelectedTab] = useAtom($selectedTab);
  const hasEducator = useAtomValue($hasEducator);
  const hasCourtTutor = useAtomValue($hasCourtTutor);
  const hostHasSpouse = useAtomValue($hostHasSpouse);

  return (
    <Row>
      {
        !window
          ? <Column><Icons /></Column>
          : <>
            <Column sticky>
              <Row>
                <Column>
                  <EducationLevelTable probabilityMap={quantizedProbabilities} childEducationFocusSkill={childEducationFocusSkill} />
                </Column>
                <Column>
                  <EducationLevelBarChart probabilityMap={quantizedProbabilities} />
                </Column>
              </Row>
              <Row>
                <Column>
                  <EducationPointsBarChart probabilityMap={probabilities} title="Education point distribution at 16th birthday" />
                </Column>
              </Row>
              <Row>
                <Column>
                  <EducationPointsBarChart probabilityMap={wardEducationResult} title="Ward Education point distribution" />
                </Column>
              </Row>
              <Row>
                <Column>
                  <EducationPointsBarChart probabilityMap={spousePatrongeResult} title="Spouse Patronge point distribution" />
                </Column>
              </Row>
              <Row>
                <Column>
                  <EducationPointsBarChart probabilityMap={culturalTraditionBeaconOfLearningPoints} title="Beacon of Learning point distribution" />
                </Column>
              </Row>
            </Column>
            <Column>
              <div className="SettingsTabs">
                <button className={cl("SettingsTabs-Tab", { "SettingsTabs-Tab--Active": selectedTab === "child-settings" })} onClick={() => setSelectedTab("child-settings")} >
                  <Icon icon={childEducationFocusSkill} size="xs" />
                  Child
                </button>
                <button className={cl("SettingsTabs-Tab", { "SettingsTabs-Tab--Active": selectedTab === "educator-settings" })} onClick={() => setSelectedTab("educator-settings")} >
                  <Icon icon={hasEducator ? "Icon_check" : "Icon_cross"} size="xs" />
                  Educator
                </button>
                <button className={cl("SettingsTabs-Tab", { "SettingsTabs-Tab--Active": selectedTab === "court-tutor-settings" })} onClick={() => setSelectedTab("court-tutor-settings")} >
                  <Icon icon={hasCourtTutor ? "Icon_check" : "Icon_cross"} size="xs" />
                  Court Tutor
                </button>
                <button className={cl("SettingsTabs-Tab", { "SettingsTabs-Tab--Active": selectedTab === "host-spouse-settings" })} onClick={() => setSelectedTab("host-spouse-settings")} >
                  <Icon icon={hostHasSpouse ? "Icon_check" : "Icon_cross"} size="xs" />
                  Host Spouse
                </button>
              </div>
              <Activity mode={selectedTab === "child-settings" ? "visible" : "hidden"}><ChildSettings /></Activity>
              <Activity mode={selectedTab === "educator-settings" ? "visible" : "hidden"}><EducatorSettings /></Activity>
              <Activity mode={selectedTab === "court-tutor-settings" ? "visible" : "hidden"}><CourtTutorSettings /></Activity>
              <Activity mode={selectedTab === "host-spouse-settings" ? "visible" : "hidden"}><HostSpouseSettings /></Activity>
            </Column>
          </>
      }
    </Row>
  );
}
