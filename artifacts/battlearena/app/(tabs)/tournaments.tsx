import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { GameFilterRow } from "@/components/GameChip";
import { ScreenHeader } from "@/components/Header";
import { Pressable } from "@/components/Pressable";
import { TournamentCard } from "@/components/TournamentCard";
import { GameId, Mode } from "@/constants/data";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

const MODES: ("All" | Mode)[] = ["All", "Solo", "Duo", "Squad"];

export default function TournamentsScreen() {
  const colors = useColors();
  const { tournaments, isJoined } = useApp();
  const [game, setGame] = useState<GameId | "all">("all");
  const [mode, setMode] = useState<"All" | Mode>("All");

  const list = useMemo(() => {
    return tournaments
      .filter((t) => (game === "all" ? true : t.game === game))
      .filter((t) => (mode === "All" ? true : t.mode === mode))
      .sort((a, b) => a.startsAt - b.startsAt);
  }, [game, mode, tournaments]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Battles" subtitle={`${list.length} tournaments live now`} />
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={{ paddingHorizontal: 20, gap: 14 }}>
          <GameFilterRow value={game} onChange={setGame} />
          <View style={styles.modeRow}>
            {MODES.map((m) => {
              const active = mode === m;
              return (
                <Pressable
                  key={m}
                  onPress={() => setMode(m)}
                  style={[
                    styles.modeChip,
                    {
                      backgroundColor: active ? colors.text : colors.surface,
                      borderColor: active ? colors.text : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: active ? "#0A0E1A" : colors.mutedForeground,
                      fontFamily: "Inter_700Bold",
                      fontSize: 12,
                      letterSpacing: 0.4,
                    }}
                  >
                    {m.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.list}>
          {list.length === 0 ? (
            <View
              style={[
                styles.empty,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.emptyTxt, { color: colors.mutedForeground }]}>
                No matches found. Try a different filter.
              </Text>
            </View>
          ) : (
            list.map((t) => <TournamentCard key={t.id} t={t} joined={isJoined(t.id)} />)
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  modeRow: { flexDirection: "row", gap: 8 },
  modeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  list: { paddingHorizontal: 20, marginTop: 18, gap: 12 },
  empty: {
    padding: 24,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
  },
  emptyTxt: { fontFamily: "Inter_500Medium", fontSize: 14 },
});
