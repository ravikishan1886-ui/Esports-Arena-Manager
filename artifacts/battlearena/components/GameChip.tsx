import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Pressable } from "./Pressable";
import { GAMES, GameId } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

type Props = {
  value: GameId | "all";
  onChange: (v: GameId | "all") => void;
};

export function GameFilterRow({ value, onChange }: Props) {
  const colors = useColors();
  const items: { id: GameId | "all"; label: string }[] = [
    { id: "all", label: "All" },
    ...GAMES.map((g) => ({ id: g.id, label: g.name })),
  ];

  return (
    <View style={styles.row}>
      {items.map((it) => {
        const active = value === it.id;
        const game = GAMES.find((g) => g.id === it.id);
        if (active) {
          return (
            <Pressable key={it.id} onPress={() => onChange(it.id)}>
              <LinearGradient
                colors={
                  game ? game.gradient : [colors.primary, colors.primaryDeep]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.chip}
              >
                <Text style={styles.chipTextActive}>{it.label}</Text>
              </LinearGradient>
            </Pressable>
          );
        }
        return (
          <Pressable
            key={it.id}
            onPress={() => onChange(it.id)}
            style={[
              styles.chip,
              {
                backgroundColor: colors.surface,
                borderWidth: 1,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.chipText, { color: colors.mutedForeground }]}>
              {it.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function GameTag({ id, small }: { id: GameId; small?: boolean }) {
  const game = GAMES.find((g) => g.id === id)!;
  return (
    <LinearGradient
      colors={game.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.tag,
        small && { paddingHorizontal: 8, paddingVertical: 3 },
      ]}
    >
      <Text style={[styles.tagText, small && { fontSize: 10 }]}>
        {game.short}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipText: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  chipTextActive: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    color: "#0A0E1A",
    letterSpacing: 0.3,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  tagText: {
    color: "#0A0E1A",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 0.5,
  },
});
