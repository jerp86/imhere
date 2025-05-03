import { Text, TouchableOpacity, View } from "react-native";
import type { Props } from "./types";
import { styles } from "./styles";

export function Button({ isAdd = true, onPress, text }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: isAdd ? "#31CF67" : "#E23C44" },
      ]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
}
