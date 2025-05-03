import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import type { Props } from "./types";

export function Participant({
  name = 'Please, insert the participant name',
  onRemove,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {name}
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => onRemove(name)}>
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>
    </View>
  );
}
