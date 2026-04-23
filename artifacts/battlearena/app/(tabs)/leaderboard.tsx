import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenHeader } from "@/components/Header";
import { Pressable } from "@/components/Pressable";
import { LEADERBOARD } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

const TABS = ["Global", "Weekly", "Monthly"] as const;

export default function LeaderboardScreen() {
  const colors = useColors();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Global");

  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Leaderboard"
        subtitle="Climb. Conquer. Get crowned."
      />
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={[styles.tabs, { backgroundColor: colors.surface }]}>
          {TABS.map((t) => {
            const active = tab === t;
            return (
              <Pressable
                key={t}
                onPress={() => setTab(t)}
                style={[
                  styles.tab,
                  active && { backgroundColor: colors.primary },
                ]}
              >
                <Text
                  style={{
                    color: active ? "#fff" : colors.mutedForeground,
                    fontFamily: "Inter_700Bold",
                    fontSize: 13,
                    letterSpacing: 0.4,
                  }}
                >
                  {t}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.podium}>
          <PodiumCol entry={top3[1]} place={2} height={110} />
          <PodiumCol entry={top3[0]} place={1} height={140} crown />
          <PodiumCol entry={top3[2]} place={3} height={90} />
        </View>

        <View style={styles.list}>
          {rest.map((e) => (
            <View
              key={e.rank}
              style={[
                styles.row,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.rank, { color: colors.mutedForeground }]}>
                #{e.rank}
              </Text>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}
              >
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold" }}>
                  {e.tag.slice(0, 2)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    color: colors.text,
                    fontFamily: "Inter_700Bold",
                    fontSize: 14,
                  }}
                  numberOfLines={1}
                >
                  {e.name}
                </Text>
                <Text
                  style={{
                    color: colors.textDim,
                    fontFamily: "Inter_500Medium",
                    fontSize: 11,
                  }}
                >
                  {e.kills} kills • {e.wins} wins
                </Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text
                  style={{
                    color: colors.gold,
                    fontFamily: "Inter_700Bold",
                    fontSize: 14,
                  }}
                >
                  ₹{e.earnings.toLocaleString("en-IN")}
                </Text>
                <Text
                  style={{
                    color: colors.textDim,
                    fontFamily: "Inter_500Medium",
                    fontSize: 10,
                  }}
                >
                  earned
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function PodiumCol({
  entry,
  place,
  height,
  crown,
}: {
  entry: ReturnType<typeof Object>;
  place: number;
  height: number;
  crown?: boolean;
}) {
  const colors = useColors();
  const accent =
    place === 1 ? colors.gold : place === 2 ? "#C0C0C0" : "#CD7F32";
  return (
    <View style={{ flex: 1, alignItems: "center", gap: 8 }}>
      {crown ? <Feather name="award" size={22} color={colors.gold} /> : <View style={{ height: 22 }} />}
      <View
        style={[
          styles.podAvatar,
          { borderColor: accent, backgroundColor: colors.surface },
        ]}
      >
        <Text style={{ color: accent, fontFamily: "Inter_700Bold", fontSize: 18 }}>
          {entry.tag.slice(0, 2)}
        </Text>
      </View>
      <Text
        style={{
          color: colors.text,
          fontFamily: "Inter_700Bold",
          fontSize: 13,
        }}
        numberOfLines={1}
      >
        {entry.name}
      </Text>
      <Text style={{ color: colors.gold, fontFamily: "Inter_700Bold", fontSize: 12 }}>
        ₹{entry.earnings.toLocaleString("en-IN")}
      </Text>
      <LinearGradient
        colors={[accent, `${accent}66`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.podBar, { height }]}
      >
        <Text
          style={{
            color: "#0A0E1A",
            fontFamily: "Inter_700Bold",
            fontSize: 26,
            marginTop: 8,
          }}
        >
          {place}
        </Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  tabs: {
    marginHorizontal: 20,
    flexDirection: "row",
    padding: 4,
    borderRadius: 999,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
  },
  podium: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    marginTop: 28,
    gap: 12,
  },
  podAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  podBar: {
    width: "100%",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    alignItems: "center",
  },
  list: { paddingHorizontal: 20, marginTop: 24, gap: 8 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  rank: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    width: 32,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
