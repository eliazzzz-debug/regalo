import type { ZoneId } from "../../types";
import { HousePanel } from "./HousePanel";
import { GardenPanel } from "./GardenPanel";
import { CloudsPanel } from "./CloudsPanel";
import { StarsPanel } from "./StarsPanel";
import { CafePanel } from "./CafePanel";
import { SecretPanel } from "./SecretPanel";

export function ZonePanel({ id }: { id: ZoneId }) {
  switch (id) {
    case "house":
      return <HousePanel />;
    case "garden":
      return <GardenPanel />;
    case "clouds":
      return <CloudsPanel />;
    case "stars":
      return <StarsPanel />;
    case "cafe":
      return <CafePanel />;
    case "secret":
      return <SecretPanel />;
  }
}
