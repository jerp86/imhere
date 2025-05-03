import type { Dispatch, SetStateAction } from "react";

interface Props {
  name: string;
  participants: Array<string>;
  setParticipants: Dispatch<SetStateAction<string[]>>;
}

export type { Props };
