import { Alert } from "react-native";

export function handleParticipantAdd(name: string, participants: Array<string>) {
  if (!name) {
    return Alert.alert(
      "Nome do Participante obrigatório",
      "Para inserir um novo participante, é necessário informar o nome.",
    );
  }

  if (participants.includes(name)) {
    return Alert.alert(
      "Participante já existe",
      "Já existe um participante na lista com esse nome.",
    );
  }

  return name;
}
