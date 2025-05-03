import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Participant } from "../components";
import { styles } from "./styles";
import { handleParticipantAdd, handleParticipantRemove } from "./utils";
import { useState } from "react";

export function Home() {
  const [participants, setParticipants] = useState<string[]>(['Jerp']);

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

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleParticipantAdd({ name: 'José', participants, setParticipants })}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={participants}
        keyExtractor={(name) => name}
        renderItem={({ item: name }) => (
          <Participant
            name={name}
            onRemove={() => handleParticipantRemove(name)}
          />
        )}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={() => (
          <Text style={styles.listEmptyText}>
            Ninguém chegou no evento ainda? Adicione participantes a sua lista de presença.
          </Text>
        )}
      />
    </View>
  );
}
