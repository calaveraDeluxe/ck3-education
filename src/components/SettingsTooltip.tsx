import { ReactNode } from "react";
import { Tooltip } from "./Tooltip";

const dlcs = {
  RoyalCourt: "Royal Court",
  ToursandTournaments: "Tours and Tournaments",
  RoadsToPower: "Roads to Power",
  AllUnderHeaven: "All Under Heaven",
  LegendsOfTheDead: "Legends of the Dead",
  KhansOfTheSteppe: "Khans of the Steppe",
  NorthernLords: "Northern Lords",
  FateOfIberia: "Fate of Iberia",
  LegacyOfPersia: "Legacy of Persia",
  SilkAndSilver: "Silk & Silver",
};

type SettingsTooltipProps = {
  children?: ReactNode;
  wikiPath?: string;
  requiresDlc?: keyof typeof dlcs;
};

export function SettingsTooltip({ children, wikiPath, requiresDlc }: SettingsTooltipProps): React.ReactElement {
  return <Tooltip>
    {children}
    {requiresDlc !== undefined ? <div><em>(Requires the "{dlcs[requiresDlc]}" DLC)</em></div> : null}
    {wikiPath !== undefined ? <a href={`https://ck3.paradoxwikis.com/${wikiPath}`} target="_blank">Wiki</a> : null}
  </Tooltip>;
}
