import { Alert } from "react-native";
import type { Props } from "./types";

export function handleParticipantAdd({ name, participants, setParticipants }: Props) {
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

  setParticipants((prevState: Array<string>) => [...prevState, name]);
}
