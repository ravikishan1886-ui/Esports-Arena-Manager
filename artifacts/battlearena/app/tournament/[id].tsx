import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Countdown } from "@/components/Countdown";
import { GameTag } from "@/components/GameChip";
import { Pressable } from "@/components/Pressable";
import { PrimaryButton } from "@/components/PrimaryButton";
import { gameById } from "@/constants/data";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

export default function TournamentDetail() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tournaments, isJoined, joinTournament, wallet, joined, uploadResult } =
    useApp();

  const t = tournaments.find((x) => x.id === id);
  const [busy, setBusy] = useState(false);

  if (!t) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Tournament not found</Text>
      </View>
    );
  }

  const game = gameById(t.game);
  const userJoined = isJoined(t.id);
  const myEntry = joined.find((j) => j.tournamentId === t.id);
  const startsInMs = t.startsAt - Date.now();
  const isLive = startsInMs <= 0;
  const showRoom = userJoined && startsInMs <= 30 * 60 * 1000 && t.roomId;

  const onJoin = async () => {
    setBusy(true);
    const r = await joinTournament(t.id);
    setBusy(false);
    if (!r.ok) {
      const msg = r.error || "Could not join";
      if (Platform.OS === "web") window.alert(msg);
      else Alert.alert("Cannot join", msg);
      if (r.error === "Add money to your wallet to join") {
        router.push("/wallet/add" as never);
      }
      return;
    }
    if (Platform.OS === "web") window.alert("You're in! Room ID will appear 30 min before start.");
    else
      Alert.alert("You're in!", "Room ID and password will appear 30 minutes before match start.");
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad = Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <LinearGradient
          colors={[game.gradient[0], "#0A0E1A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[styles.hero, { paddingTop: topPad + 12 }]}
        >
          <View style={styles.heroNav}>
            <Pressable
              onPress={() => router.back()}
              style={[styles.iconBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
            >
              <Feather name="arrow-left" size={20} color="#fff" />
            </Pressable>
            <Pressable style={[styles.iconBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}>
              <Feather name="share-2" size={18} color="#fff" />
            </Pressable>
          </View>

          <View style={{ marginTop: 12, gap: 10 }}>
            <View style={{ flexDirection: "row", gap: 6 }}>
              <GameTag id={t.game} small />
              <View style={[styles.modeChip]}>
                <Text style={styles.modeText}>{t.mode.toUpperCase()}</Text>
              </View>
              <View style={[styles.modeChip]}>
                <Text style={styles.modeText}>{t.map.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>{t.title}</Text>
          </View>

          <View style={[styles.countdownWrap, { backgroundColor: "rgba(0,0,0,0.35)" }]}>
            <Text style={styles.countLab}>{isLive ? "MATCH STATUS" : "STARTS IN"}</Text>
            <Countdown to={t.startsAt} />
          </View>
        </LinearGradient>

        <View style={{ paddingHorizontal: 20, marginTop: -10, gap: 16 }}>
          <View style={styles.statGrid}>
            <StatBox label="Prize Pool" value={`₹${t.prizePool.toLocaleString("en-IN")}`} accent={colors.gold} />
            <StatBox label="Per Kill" value={`₹${t.perKill}`} accent={colors.text} />
            <StatBox
              label="Entry Fee"
              value={t.entryFee === 0 ? "FREE" : `₹${t.entryFee}`}
              accent={t.entryFee === 0 ? colors.success : colors.text}
            />
          </View>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Feather name="users" size={16} color={colors.primary} />
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 15 }}>
                  Slots
                </Text>
              </View>
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold" }}>
                {t.slotsFilled}/{t.slotsTotal}
              </Text>
            </View>
            <View style={[styles.fillTrack, { backgroundColor: colors.surface }]}>
              <View
                style={[
                  styles.fillBar,
                  {
                    width: `${Math.min(100, Math.round((t.slotsFilled / t.slotsTotal) * 100))}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 12 }}>
              Only {t.slotsTotal - t.slotsFilled} slots left
            </Text>
          </View>

          {showRoom ? (
            <LinearGradient
              colors={["#22D27A22", "#00F0FF22"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.card, { borderColor: colors.success, gap: 8 }]}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Feather name="unlock" size={16} color={colors.success} />
                <Text style={{ color: colors.success, fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 0.6 }}>
                  ROOM CREDENTIALS UNLOCKED
                </Text>
              </View>
              <View style={[styles.creds, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <View>
                  <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 11 }}>
                    ROOM ID
                  </Text>
                  <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: 2 }}>
                    {t.roomId}
                  </Text>
                </View>
                <View>
                  <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 11 }}>
                    PASSWORD
                  </Text>
                  <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: 2 }}>
                    {t.roomPass}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          ) : userJoined ? (
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, gap: 6 }]}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <Feather name="lock" size={14} color={colors.mutedForeground} />
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 14 }}>
                  Room ID locked
                </Text>
              </View>
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 12 }}>
                Will be revealed 30 minutes before match start.
              </Text>
            </View>
          ) : null}

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, gap: 10 }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Feather name="award" size={16} color={colors.gold} />
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 15 }}>
                Prize Distribution
              </Text>
            </View>
            {t.prizes.map((p) => (
              <View key={p.rank} style={styles.prizeRow}>
                <View style={[styles.rankBadge, { backgroundColor: colors.surface }]}>
                  <Text style={{ color: colors.gold, fontFamily: "Inter_700Bold", fontSize: 12 }}>
                    {p.rank}
                  </Text>
                </View>
                <Text style={{ flex: 1, color: colors.mutedForeground, fontFamily: "Inter_500Medium" }}>
                  Position
                </Text>
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 15 }}>
                  ₹{p.amount.toLocaleString("en-IN")}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, gap: 10 }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Feather name="info" size={16} color={colors.accent} />
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 15 }}>
                Rules
              </Text>
            </View>
            {t.rules.map((r, i) => (
              <View key={i} style={styles.ruleRow}>
                <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                <Text style={{ flex: 1, color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 13, lineHeight: 19 }}>
                  {r}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            paddingBottom: botPad + 12,
          },
        ]}
      >
        {userJoined ? (
          isLive ? (
            myEntry?.resultUploaded ? (
              <View style={[styles.statusPill, { backgroundColor: colors.success }]}>
                <Feather name="check-circle" size={16} color="#0A0E1A" />
                <Text style={{ color: "#0A0E1A", fontFamily: "Inter_700Bold", fontSize: 14 }}>
                  Result submitted — awaiting review
                </Text>
              </View>
            ) : (
              <PrimaryButton
                label="Upload Result Screenshot"
                iconLeft={<Feather name="upload" size={18} color="#fff" />}
                onPress={async () => {
                  await uploadResult(t.id);
                  if (Platform.OS === "web")
                    window.alert("Result submitted. Admin will verify within 1 hour.");
                  else
                    Alert.alert("Result submitted", "Admin will verify within 1 hour.");
                }}
              />
            )
          ) : (
            <View style={[styles.statusPill, { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }]}>
              <Feather name="check-circle" size={16} color={colors.success} />
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 14 }}>
                You're registered
              </Text>
            </View>
          )
        ) : (
          <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.textDim, fontFamily: "Inter_600SemiBold", fontSize: 10, letterSpacing: 1 }}>
                ENTRY FEE
              </Text>
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 22 }}>
                {t.entryFee === 0 ? "FREE" : `₹${t.entryFee}`}
              </Text>
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 11 }}>
                Wallet: ₹{wallet.toLocaleString("en-IN")}
              </Text>
            </View>
            <View style={{ flex: 1.4 }}>
              <PrimaryButton
                label={t.entryFee === 0 ? "Join Free" : "Join Battle"}
                onPress={onJoin}
                loading={busy}
                iconRight={<Feather name="zap" size={18} color="#fff" />}
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

function StatBox({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: string;
}) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.statBox,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_600SemiBold", fontSize: 10, letterSpacing: 1 }}>
        {label.toUpperCase()}
      </Text>
      <Text style={{ color: accent, fontFamily: "Inter_700Bold", fontSize: 16 }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  heroNav: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  modeChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modeText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1,
  },
  heroTitle: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  countdownWrap: {
    marginTop: 18,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    gap: 10,
  },
  countLab: {
    color: "rgba(255,255,255,0.7)",
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  statGrid: {
    flexDirection: "row",
    gap: 8,
  },
  statBox: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 4,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  fillTrack: { height: 6, borderRadius: 999, overflow: "hidden", marginVertical: 8 },
  fillBar: { height: "100%", borderRadius: 999 },
  creds: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
  },
  prizeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rankBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 56,
    alignItems: "center",
  },
  ruleRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
});
