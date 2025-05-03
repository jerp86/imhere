import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import type { Props } from "./types";

export function Participant({ name = 'Please, insert the participant name' }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {name}
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>
    </View>
  );
}
