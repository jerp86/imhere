import { Alert } from "react-native";
import type { Props } from "./handleParticipantAdd/types";

export function handleParticipantRemove({ name, setParticipants }: Omit<Props, "participants">) {
  Alert.alert(
    "Remover participante",
    `Deseja remover o participante ${name}?`,
    [
      {
        text: "Sim",
        onPress: () => setParticipants((prev) => prev.filter((participant) => participant !== name)),
      },
      {
        text: "Não",
        style: "cancel",
      },
    ],
  );
}