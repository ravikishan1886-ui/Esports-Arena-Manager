import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Countdown } from "@/components/Countdown";
import { GameFilterRow, GameTag } from "@/components/GameChip";
import { ScreenHeader } from "@/components/Header";
import { Pressable } from "@/components/Pressable";
import { TournamentCard } from "@/components/TournamentCard";
import { GameId } from "@/constants/data";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { profile, wallet, tournaments, isJoined } = useApp();
  const [filter, setFilter] = useState<GameId | "all">("all");

  const filtered = useMemo(
    () => (filter === "all" ? tournaments : tournaments.filter((t) => t.game === filter)),
    [filter, tournaments],
  );

  const featured = filtered.find((t) => t.featured) ?? filtered[0];
  const ongoing = filtered
    .filter((t) => t.startsAt - Date.now() < 60 * 60 * 1000)
    .slice(0, 3);
  const upcoming = filtered
    .filter((t) => t.startsAt - Date.now() >= 60 * 60 * 1000)
    .slice(0, 4);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={`Hey ${profile.name?.split(" ")[0] || "Player"}`}
        subtitle="Pick your battle. Win the prize."
        right={
          <Pressable
            onPress={() => router.push("/wallet" as never)}
            style={[
              styles.walletPill,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather name="zap" size={13} color={colors.gold} />
            <Text style={[styles.walletAmt, { color: colors.text }]}>
              ₹{wallet.toLocaleString("en-IN")}
            </Text>
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <GameFilterRow value={filter} onChange={setFilter} />
        </View>

        {featured ? (
          <Pressable
            onPress={() => router.push(`/tournament/${featured.id}` as never)}
            style={{ marginHorizontal: 20, marginTop: 18 }}
          >
            <LinearGradient
              colors={["#FF4655", "#7B1532"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              <View style={styles.heroGlow} />
              <View style={styles.heroTopRow}>
                <View style={styles.heroBadge}>
                  <Feather name="star" size={11} color="#0A0E1A" />
                  <Text style={styles.heroBadgeText}>FEATURED</Text>
                </View>
                <GameTag id={featured.game} small />
              </View>
              <Text style={styles.heroTitle} numberOfLines={2}>
                {featured.title}
              </Text>
              <View style={styles.heroPrizeRow}>
                <View>
                  <Text style={styles.heroLab}>WIN UP TO</Text>
                  <Text style={styles.heroPrize}>
                    ₹{featured.prizes[0].amount.toLocaleString("en-IN")}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.heroLab}>STARTS IN</Text>
                  <Countdown to={featured.startsAt} compact />
                </View>
              </View>
              <View style={styles.heroFooter}>
                <Text style={styles.heroFootTxt}>
                  Entry ₹{featured.entryFee} • {featured.mode} • {featured.map}
                </Text>
                <Feather name="arrow-right" size={18} color="#fff" />
              </View>
            </LinearGradient>
          </Pressable>
        ) : null}

        <SectionHead
          icon="zap"
          title="Starting Soon"
          onMore={() => router.push("/tournaments" as never)}
        />
        {ongoing.length === 0 ? (
          <EmptyState text="No matches starting in the next hour" />
        ) : (
          <View style={styles.list}>
            {ongoing.map((t) => (
              <TournamentCard key={t.id} t={t} joined={isJoined(t.id)} />
            ))}
          </View>
        )}

        <SectionHead
          icon="calendar"
          title="Upcoming"
          onMore={() => router.push("/tournaments" as never)}
        />
        {upcoming.length === 0 ? (
          <EmptyState text="No upcoming tournaments for this game" />
        ) : (
          <View style={styles.list}>
            {upcoming.map((t) => (
              <TournamentCard key={t.id} t={t} joined={isJoined(t.id)} />
            ))}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

function SectionHead({
  icon,
  title,
  onMore,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  onMore: () => void;
}) {
  const colors = useColors();
  return (
    <View style={styles.sectionHead}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Feather name={icon} size={16} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {title}
        </Text>
      </View>
      <Pressable onPress={onMore} hitSlop={8}>
        <Text style={[styles.more, { color: colors.accent }]}>See all</Text>
      </Pressable>
    </View>
  );
}

function EmptyState({ text }: { text: string }) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.empty,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Feather name="inbox" size={20} color={colors.mutedForeground} />
      <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 40 },
  walletPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  walletAmt: { fontFamily: "Inter_700Bold", fontSize: 14 },
  hero: {
    borderRadius: 22,
    padding: 20,
    overflow: "hidden",
    minHeight: 200,
    justifyContent: "space-between",
    gap: 12,
  },
  heroGlow: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFB800",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  heroBadgeText: {
    color: "#0A0E1A",
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1,
  },
  heroTitle: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  heroPrizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  heroLab: {
    color: "rgba(255,255,255,0.7)",
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  heroPrize: {
    color: "#FFB800",
    fontFamily: "Inter_700Bold",
    fontSize: 28,
  },
  heroFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.18)",
  },
  heroFootTxt: {
    color: "rgba(255,255,255,0.85)",
    fontFamily: "Inter_500Medium",
    fontSize: 12,
  },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 12,
  },
  sectionTitle: { fontFamily: "Inter_700Bold", fontSize: 18 },
  more: { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  list: { paddingHorizontal: 20, gap: 12 },
  empty: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  emptyText: { fontFamily: "Inter_500Medium", fontSize: 13 },
});
