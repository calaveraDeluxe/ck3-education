import { useAtomValue } from "jotai";
import "./App.css";
import Column from "./components/Column";
import { CourtTutorSettings } from "./components/CourtTutorSettings";
import EducationLevelBarChart from "./components/EducationLevelBarChart";
import EducationLevelSegmentChart from "./components/EducationLevelSegmentChart";
import EducationLevelTable from "./components/EducationLevelTable";
import EducationPointsBarChart from "./components/EducationPointsBarChart";
import { EducatorSettings } from "./components/EducatorSettings";
import { HostSpouseSettings } from "./components/HostSpouseSettings";
import "./components/IconGrid";
import { Icons } from "./components/IconGrid";
import Row from "./components/Row";
import { ChildSettings } from "./components/Settings/ChildSettings";
import { $childEducationFocusSkill, $culturalTraditionBeaconOfLearningPoints, $probabilities, $quantizedProbabilities, $spousePatrongeResult, $wardEducationResult } from "./store/store";

export function App(): React.ReactNode {
  const probabilities = useAtomValue($probabilities);
  const quantizedProbabilities = useAtomValue($quantizedProbabilities);
  const childEducationFocusSkill = useAtomValue($childEducationFocusSkill);
  const wardEducationResult = useAtomValue($wardEducationResult);
  const spousePatrongeResult = useAtomValue($spousePatrongeResult);
  const culturalTraditionBeaconOfLearningPoints = useAtomValue($culturalTraditionBeaconOfLearningPoints);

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
              </Row>
              <Row>
                <Column>
                  <EducationLevelBarChart probabilityMap={quantizedProbabilities} />
                </Column>
              </Row>
              <Row>
                <Column>
                  <EducationLevelSegmentChart probabilityMap={quantizedProbabilities} />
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
              <ChildSettings />
              <EducatorSettings />
              <CourtTutorSettings />
              <HostSpouseSettings />
            </Column>
          </>
      }
    </Row>
  );
}
