import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Countdown } from "./Countdown";
import { GameTag } from "./GameChip";
import { Pressable } from "./Pressable";
import { gameById, Tournament } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export function TournamentCard({
  t,
  joined,
}: {
  t: Tournament;
  joined?: boolean;
}) {
  const colors = useColors();
  const router = useRouter();
  const game = gameById(t.game);
  const fillPct = Math.min(100, Math.round((t.slotsFilled / t.slotsTotal) * 100));

  return (
    <Pressable
      onPress={() => router.push(`/tournament/${t.id}` as never)}
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <LinearGradient
        colors={[`${game.gradient[0]}22`, "transparent"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.head}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          <GameTag id={t.game} small />
          <View style={[styles.modeChip, { borderColor: colors.border }]}>
            <Text style={[styles.modeText, { color: colors.mutedForeground }]}>
              {t.mode.toUpperCase()}
            </Text>
          </View>
          {t.entryFee === 0 ? (
            <View
              style={[styles.modeChip, { borderColor: colors.success, backgroundColor: `${colors.success}1A` }]}
            >
              <Text
                style={[styles.modeText, { color: colors.success, fontFamily: "Inter_700Bold" }]}
              >
                FREE
              </Text>
            </View>
          ) : null}
        </View>
        {joined ? (
          <View style={[styles.joined, { backgroundColor: colors.accent }]}>
            <Feather name="check" size={11} color="#001016" />
            <Text style={styles.joinedText}>JOINED</Text>
          </View>
        ) : null}
      </View>

      <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
        {t.title}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaCell}>
          <Text style={[styles.metaLabel, { color: colors.textDim }]}>PRIZE POOL</Text>
          <Text style={[styles.prize, { color: colors.gold }]}>
            ₹{t.prizePool.toLocaleString("en-IN")}
          </Text>
        </View>
        <View style={styles.metaCell}>
          <Text style={[styles.metaLabel, { color: colors.textDim }]}>PER KILL</Text>
          <Text style={[styles.metaVal, { color: colors.text }]}>₹{t.perKill}</Text>
        </View>
        <View style={styles.metaCell}>
          <Text style={[styles.metaLabel, { color: colors.textDim }]}>ENTRY</Text>
          <Text style={[styles.metaVal, { color: colors.text }]}>
            {t.entryFee === 0 ? "Free" : `₹${t.entryFee}`}
          </Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <View style={{ flex: 1, gap: 6 }}>
          <View style={styles.fillRow}>
            <Feather name="users" size={12} color={colors.mutedForeground} />
            <Text style={[styles.fillTxt, { color: colors.mutedForeground }]}>
              {t.slotsFilled}/{t.slotsTotal} slots
            </Text>
          </View>
          <View style={[styles.fillTrack, { backgroundColor: colors.surface }]}>
            <View
              style={[
                styles.fillBar,
                {
                  width: `${fillPct}%`,
                  backgroundColor:
                    fillPct > 90 ? colors.destructive : colors.primary,
                },
              ]}
            />
          </View>
        </View>
        <View style={{ alignItems: "flex-end", gap: 4 }}>
          <Text style={[styles.startsLab, { color: colors.textDim }]}>STARTS IN</Text>
          <Countdown to={t.startsAt} compact />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
    overflow: "hidden",
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modeChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  modeText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 1,
  },
  joined: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  joinedText: {
    color: "#001016",
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 17, lineHeight: 22 },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 4,
  },
  metaCell: { gap: 2 },
  metaLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 1,
  },
  prize: { fontFamily: "Inter_700Bold", fontSize: 18 },
  metaVal: { fontFamily: "Inter_700Bold", fontSize: 16 },
  bottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  fillRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  fillTxt: { fontFamily: "Inter_500Medium", fontSize: 12 },
  fillTrack: { height: 4, borderRadius: 999, overflow: "hidden" },
  fillBar: { height: "100%", borderRadius: 999 },
  startsLab: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 9,
    letterSpacing: 1,
  },
});
