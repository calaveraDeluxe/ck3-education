import { CSSProperties, useState } from "react";
import { Column } from "./Column";
import { Row } from "./Row";


const colorMapNames = [
  "magma",
  "inferno",
  "plasma",
  "viridis",
  "cividis",
  "twilight",
  "turbo",
  "berlin",
  "managua",
  "vanimo",
  "Blues",
  "autumn",
  "binary",
  "bone",
  "cool",
  "coolwarm",
  "copper",
  "cubehelix",
];

export function ColorMapTest(): React.ReactNode {
  const [viridisTest, setViridisTest] = useState(0);
  return <Row>
    <Column>
      <input type="range" min="0" max="1" step={0.01} value={viridisTest} onChange={event => setViridisTest(parseFloat(event.target.value))} />
      {colorMapNames.map(name => <Row key={name} style={{ gap: "0.1rem", "--colormap-progress": viridisTest } as CSSProperties}>
        <Column>
          ColorMap--{name}
        </Column>
        <Column>
          <div className={`ColorMapTest ColorMap ColorMap--bg ColorMap--${name}-s-${Math.round(viridisTest * 255)}`} ></div>
        </Column>
        <Column>
          <div className={`ColorMapTest ColorMap ColorMap--bg ColorMap--${name}`}></div>
        </Column>
      </Row>)}
      <input type="range" min="0" max="1" step={0.01} value={viridisTest} onChange={event => setViridisTest(parseFloat(event.target.value))} />
    </Column>
  </Row>;
}
