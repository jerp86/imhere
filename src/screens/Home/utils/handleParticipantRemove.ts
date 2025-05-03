import { Alert } from "react-native";

export function handleParticipantRemove(name: string) {
  Alert.alert(
    "Remover participante",
    `Deseja remover o participante ${name}?`,
    [
      {
        text: "Sim",
        onPress: () => Alert.alert("Participante removido"),
      },
      {
        text: "Não",
        style: "cancel",
      },
    ],
  );
}