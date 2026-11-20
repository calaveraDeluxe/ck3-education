import { Aptitude } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";


// From 00_education_effects.txt court_tutor_education_boost_effect

function courtTutor(aptitude: Aptitude): ProbabilityMap {
  const p1 = 10;
  let p2 = 40;
  let p3 = 50;

  if (aptitude === Aptitude.Good) {
    p2 += 20;
  }
  if (aptitude === Aptitude.Average) {
    p2 += 10;
  }
  if (aptitude === Aptitude.Poor) {
    p3 += 10;
  }
  if (aptitude === Aptitude.Terrible) {
    p3 += 20;
  }

  if (aptitude === Aptitude.Good) {
    const total = p1 + p2 + p3;
    return new Map([
      [4, p1 / total],
      [3, p2 / total],
      [2, p3 / total],
    ]);
  } else {
    const total = p2 + p3;
    return new Map([
      [3, p2 / total],
      [2, p3 / total]
    ]);
  }
}

export { courtTutor };
