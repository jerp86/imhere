import { Text, View } from "react-native";
import { Button } from "../Button";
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

      <Button onPress={onRemove} text="-" isAdd={false} />
    </View>
  );
}
