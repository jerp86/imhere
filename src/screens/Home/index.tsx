import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Participant } from "../components";
import { styles } from "./styles";
import { handleParticipantAdd } from "./utils";

export function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.eventName}>Nome do evento</Text>
      <Text style={styles.eventDate}>Sábado, 03 de maio de 2025.</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome do participante"
          placeholderTextColor="#6b6b6b"
        />

        <TouchableOpacity style={styles.button} onPress={handleParticipantAdd}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <Participant name="Jerp" />
      <Participant name="José" />
      <Participant name="Eduardo" />
      <Participant name="Rodrigues" />
      <Participant name="Pinto" />
    </View>
  );
}
