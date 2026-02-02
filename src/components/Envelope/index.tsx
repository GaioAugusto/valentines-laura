import { EnvelopeProps } from "./types";
import { EnvelopeView } from "./view";

type ComponentType = React.FC<EnvelopeProps>;
export const Envelope: ComponentType = () => {
  return <EnvelopeView />;
};
