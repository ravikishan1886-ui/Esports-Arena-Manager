import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { Pressable } from "./Pressable";
import { useColors } from "@/hooks/useColors";

type Props = {
  label: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  size?: "md" | "lg";
};

export function PrimaryButton({
  label,
  onPress,
  loading,
  disabled,
  variant = "primary",
  iconLeft,
  iconRight,
  fullWidth = true,
  size = "lg",
}: Props) {
  const colors = useColors();
  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";
  const height = size === "lg" ? 54 : 44;

  const inner = (
    <View
      style={[
        styles.row,
        { height, paddingHorizontal: size === "lg" ? 22 : 16 },
      ]}
    >
      {iconLeft ? <View style={styles.iconL}>{iconLeft}</View> : null}
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text
          style={[
            styles.label,
            {
              color: isSecondary ? colors.text : "#fff",
              fontSize: size === "lg" ? 16 : 14,
            },
          ]}
        >
          {label}
        </Text>
      )}
      {iconRight ? <View style={styles.iconR}>{iconRight}</View> : null}
    </View>
  );

  if (variant === "ghost") {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.btn,
          {
            backgroundColor: "transparent",
            borderWidth: 1,
            borderColor: colors.border,
            opacity: disabled ? 0.5 : 1,
            alignSelf: fullWidth ? "stretch" : "flex-start",
          },
        ]}
      >
        {inner}
      </Pressable>
    );
  }

  if (isSecondary) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.btn,
          {
            backgroundColor: colors.surface,
            opacity: disabled ? 0.5 : 1,
            alignSelf: fullWidth ? "stretch" : "flex-start",
          },
        ]}
      >
        {inner}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={{
        alignSelf: fullWidth ? "stretch" : "flex-start",
        opacity: disabled ? 0.55 : 1,
      }}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryDeep]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.btn, { shadowColor: colors.primary }]}
      >
        {inner}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 14,
    overflow: "hidden",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  iconL: { marginRight: 4 },
  iconR: { marginLeft: 4 },
  label: { fontFamily: "Inter_700Bold", letterSpacing: 0.4 },
});
