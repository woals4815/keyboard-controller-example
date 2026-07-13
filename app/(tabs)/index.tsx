import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { KeyboardExtender } from "react-native-keyboard-controller";

export default function HomeScreen() {
  const [text, setText] = useState("");
  const enabled = text.length > 0;

  return (
    <>
      <View style={styles.screen}>
        <Text style={styles.title}>KeyboardExtender reproduction</Text>
        <Text style={styles.instructions}>
          Focus the input and type one character. This changes enabled from
          false to true while the keyboard is open.
        </Text>
        <TextInput
          accessibilityLabel="Reproduction input"
          autoCapitalize="none"
          onChangeText={setText}
          placeholder="Type to enable the extender"
          style={styles.input}
          value={text}
        />
        <Text style={styles.status}>enabled: {String(enabled)}</Text>
      </View>

      <KeyboardExtender enabled={enabled}>
        <View style={styles.extender}>
          <Text style={styles.extenderText}>Extender content</Text>
        </View>
      </KeyboardExtender>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "600",
  },
  instructions: {
    color: "#4b5563",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },
  input: {
    borderColor: "#9ca3af",
    borderRadius: 6,
    borderWidth: 1,
    color: "#111827",
    height: 44,
    marginTop: 20,
    paddingHorizontal: 12,
  },
  status: {
    color: "#4b5563",
    marginTop: 10,
  },
  extender: {
    alignItems: "center",
    backgroundColor: "#111827",
    height: 44,
    justifyContent: "center",
    width: "100%",
  },
  extenderText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
