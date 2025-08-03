import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import {
  KeyboardExtender,
  useKeyboardState,
} from "react-native-keyboard-controller";

export default function HomeScreen() {
  const [text, setText] = useState("");
  const [showExtender, setShowExtender] = useState(false);
  const keyboardHeight = useKeyboardState((state) => state.height);

  // this works well
  console.log(keyboardHeight);

  useEffect(() => {
    if (text.length > 0 && !showExtender) {
      setShowExtender(true);
    }
  }, [text, showExtender]);

  // it will be true when the text is not empty
  console.log(showExtender);

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "black",
          }}
        >
          this is title
        </Text>
        <TextInput
          onChangeText={setText}
          style={{
            borderWidth: 1,
            borderColor: "black",
            width: "100%",
            height: 40,
            padding: 10,
            borderRadius: 10,
            marginTop: 20,
          }}
        />
      </View>
      <KeyboardExtender enabled={showExtender}>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: 44,
            width: "100%",
            backgroundColor: "black",
          }}
        >
          <Button
            title="show keyboard"
            onPress={() => {
              console.log("show keyboard");
            }}
          />
        </View>
      </KeyboardExtender>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
