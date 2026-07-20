import {  Text, TextInput, View } from "react-native";

import { forwardRef, useState } from "react";
import { styles } from "./styles/InputModern.styles";

const ModernInput = forwardRef(
  ({ label, value, onChangeText, error, ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <View style={styles.container}>
        <Text
          style={[
            styles.label,
            (focused || value) && styles.labelFocused,
            error && styles.labelError,
          ]}
        >
          {label}
        </Text>

        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          style={[
            styles.input,
            focused && styles.inputFocused,
            error && styles.inputError,
          ]}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? "" : label}
          placeholderTextColor="#999"
          blurOnSubmit={false}
          {...props}
        />

        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  },
);

ModernInput.displayName = "ModernInput";

export default ModernInput;

