import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

function format(ms: number) {
  if (ms <= 0) return { d: 0, h: 0, m: 0, s: 0, live: true };
  const total = Math.floor(ms / 1000);
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return { d, h, m, s, live: false };
}

export function Countdown({
  to,
  compact,
}: {
  to: number;
  compact?: boolean;
}) {
  const colors = useColors();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const { d, h, m, s, live } = format(to - now);

  if (live) {
    return (
      <View style={[styles.live, { backgroundColor: colors.success }]}>
        <View style={styles.dot} />
        <Text style={styles.liveText}>LIVE</Text>
      </View>
    );
  }

  if (compact) {
    const label =
      d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${m}m` : `${m}m ${s}s`;
    return (
      <Text style={{ color: colors.gold, fontFamily: "Inter_700Bold" }}>
        {label}
      </Text>
    );
  }

  const Cell = ({ n, l }: { n: number; l: string }) => (
    <View style={styles.cell}>
      <View
        style={[
          styles.numBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.num, { color: colors.text }]}>
          {String(n).padStart(2, "0")}
        </Text>
      </View>
      <Text style={[styles.lab, { color: colors.mutedForeground }]}>{l}</Text>
    </View>
  );

  return (
    <View style={styles.row}>
      {d > 0 ? <Cell n={d} l="DAYS" /> : null}
      <Cell n={h} l="HRS" />
      <Cell n={m} l="MIN" />
      <Cell n={s} l="SEC" />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 10 },
  cell: { alignItems: "center", gap: 6 },
  numBox: {
    minWidth: 56,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  num: { fontFamily: "Inter_700Bold", fontSize: 22 },
  lab: { fontFamily: "Inter_600SemiBold", fontSize: 10, letterSpacing: 1.5 },
  live: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fff",
  },
  liveText: {
    color: "#0A0E1A",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 1,
  },
});
