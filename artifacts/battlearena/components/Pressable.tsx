import * as Haptics from "expo-haptics";
import React from "react";
import {
  Pressable as RNPressable,
  PressableProps,
  StyleProp,
  ViewStyle,
  Platform,
} from "react-native";

type Props = PressableProps & {
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
  pressedOpacity?: number;
};

export function Pressable({
  haptic = true,
  onPress,
  style,
  pressedOpacity = 0.7,
  ...rest
}: Props) {
  return (
    <RNPressable
      {...rest}
      onPress={(e) => {
        if (haptic && Platform.OS !== "web") {
          Haptics.selectionAsync().catch(() => {});
        }
        onPress?.(e);
      }}
      style={({ pressed }) => [
        typeof style === "function" ? undefined : style,
        pressed && { opacity: pressedOpacity, transform: [{ scale: 0.98 }] },
      ]}
    />
  );
}
