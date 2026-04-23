import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { ScreenHeader } from "@/components/Header";
import { Pressable } from "@/components/Pressable";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Transaction, useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "Just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

const ICON: Record<Transaction["category"], React.ComponentProps<typeof Feather>["name"]> = {
  deposit: "arrow-down-circle",
  entry: "target",
  prize: "award",
  withdraw: "arrow-up-circle",
  referral: "gift",
};

export default function WalletScreen() {
  const colors = useColors();
  const router = useRouter();
  const { wallet, transactions, withdraw } = useApp();
  const [wOpen, setWOpen] = useState(false);
  const [wAmt, setWAmt] = useState("");

  const onWithdraw = async () => {
    const amt = Number(wAmt);
    const r = await withdraw(amt);
    if (!r.ok) {
      Alert.alert("Withdrawal failed", r.error);
      return;
    }
    setWAmt("");
    setWOpen(false);
    if (Platform.OS === "web") {
      window.alert("Withdrawal request submitted. We'll review it within 24 hours.");
    } else {
      Alert.alert("Request submitted", "We'll review it within 24 hours.");
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Wallet" subtitle="Add money. Join battles. Withdraw winnings." />
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient
            colors={["#1F2638", "#0A0E1A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.balCard, { borderColor: colors.border }]}
          >
            <View style={styles.balDecor} />
            <Text style={[styles.balLabel, { color: colors.mutedForeground }]}>
              TOTAL BALANCE
            </Text>
            <Text style={[styles.balAmount, { color: colors.text }]}>
              ₹{wallet.toLocaleString("en-IN")}
            </Text>
            <Text style={[styles.balSub, { color: colors.textDim }]}>
              Available for tournaments and withdrawals
            </Text>

            <View style={styles.balActions}>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  label="Add Money"
                  iconLeft={<Feather name="plus" size={18} color="#fff" />}
                  onPress={() => router.push("/wallet/add" as never)}
                  size="md"
                />
              </View>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  label="Withdraw"
                  variant="ghost"
                  iconLeft={
                    <Feather name="arrow-up-right" size={18} color={colors.text} />
                  }
                  onPress={() => setWOpen(true)}
                  size="md"
                />
              </View>
            </View>
          </LinearGradient>

          <View style={styles.methods}>
            <MethodPill icon="smartphone" label="UPI" />
            <MethodPill icon="credit-card" label="PhonePe" />
            <MethodPill icon="dollar-sign" label="Paytm" />
            <MethodPill icon="globe" label="Cards" />
          </View>
        </View>

        <View style={styles.txHead}>
          <Text style={[styles.txHeadTxt, { color: colors.text }]}>Transactions</Text>
          <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 12 }}>
            {transactions.length} total
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 10 }}>
          {transactions.length === 0 ? (
            <View
              style={[
                styles.empty,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Feather name="inbox" size={20} color={colors.mutedForeground} />
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium" }}>
                No transactions yet
              </Text>
            </View>
          ) : (
            transactions.map((tx) => (
              <View
                key={tx.id}
                style={[
                  styles.tx,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View
                  style={[
                    styles.txIcon,
                    {
                      backgroundColor:
                        tx.type === "credit"
                          ? `${colors.success}1F`
                          : `${colors.destructive}1F`,
                    },
                  ]}
                >
                  <Feather
                    name={ICON[tx.category]}
                    size={18}
                    color={tx.type === "credit" ? colors.success : colors.destructive}
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text
                    style={{
                      color: colors.text,
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 14,
                    }}
                    numberOfLines={1}
                  >
                    {tx.note}
                  </Text>
                  <Text
                    style={{
                      color: colors.textDim,
                      fontFamily: "Inter_500Medium",
                      fontSize: 11,
                    }}
                  >
                    {timeAgo(tx.ts)} • {tx.category}
                  </Text>
                </View>
                <Text
                  style={{
                    color: tx.type === "credit" ? colors.success : colors.text,
                    fontFamily: "Inter_700Bold",
                    fontSize: 15,
                  }}
                >
                  {tx.type === "credit" ? "+" : "−"}₹{tx.amount}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Modal visible={wOpen} transparent animationType="fade" onRequestClose={() => setWOpen(false)}>
        <Pressable
          haptic={false}
          style={styles.modalBg}
          onPress={() => setWOpen(false)}
        >
          <Pressable
            haptic={false}
            onPress={() => {}}
            style={[
              styles.modalCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 20 }}>
              Withdraw Money
            </Text>
            <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 13 }}>
              Min ₹100. Processed within 24 hours.
            </Text>
            <View
              style={[
                styles.input,
                { borderColor: colors.border, backgroundColor: colors.surface },
              ]}
            >
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_700Bold", fontSize: 18 }}>₹</Text>
              <TextInput
                value={wAmt}
                onChangeText={setWAmt}
                placeholder="0"
                keyboardType="number-pad"
                placeholderTextColor={colors.textDim}
                style={{
                  flex: 1,
                  color: colors.text,
                  fontFamily: "Inter_700Bold",
                  fontSize: 22,
                }}
              />
            </View>
            <PrimaryButton label="Request Withdrawal" onPress={onWithdraw} />
            <Pressable onPress={() => setWOpen(false)} style={{ alignSelf: "center", padding: 8 }}>
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }}>Cancel</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function MethodPill({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
}) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.method,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Feather name={icon} size={14} color={colors.accent} />
      <Text style={{ color: colors.text, fontFamily: "Inter_600SemiBold", fontSize: 12 }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  balCard: {
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    overflow: "hidden",
    gap: 4,
  },
  balDecor: {
    position: "absolute",
    top: -50,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255, 70, 85, 0.18)",
  },
  balLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  balAmount: {
    fontFamily: "Inter_700Bold",
    fontSize: 40,
    letterSpacing: -1,
  },
  balSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    marginBottom: 16,
  },
  balActions: { flexDirection: "row", gap: 10 },
  methods: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
    flexWrap: "wrap",
  },
  method: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  txHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 26,
    marginBottom: 12,
  },
  txHeadTxt: { fontFamily: "Inter_700Bold", fontSize: 18 },
  tx: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  txIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    padding: 24,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    gap: 14,
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
});
