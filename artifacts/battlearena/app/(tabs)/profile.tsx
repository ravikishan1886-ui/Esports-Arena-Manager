import { Feather } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ScreenHeader } from "@/components/Header";
import { Pressable } from "@/components/Pressable";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const { profile, stats, joined, signOut } = useApp();

  const onShare = async () => {
    const msg = `Join me on BattleArena! Play paid esports tournaments and win cash. Use my code ${profile.referralCode} to get a ₹50 bonus.`;
    try {
      if (Platform.OS === "web") {
        await Clipboard.setStringAsync(msg);
        window.alert("Referral link copied to clipboard");
      } else {
        await Share.share({ message: msg });
      }
    } catch {
      // ignore
    }
  };

  const onCopy = async () => {
    await Clipboard.setStringAsync(profile.referralCode);
    if (Platform.OS === "web") window.alert("Code copied");
    else Alert.alert("Copied", "Referral code copied to clipboard");
  };

  const initials = (profile.name || "BA")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Profile" />
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={[
              styles.profileCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <LinearGradient
              colors={["#FF4655", "#00F0FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarRing}
            >
              <View style={[styles.avatarInner, { backgroundColor: colors.card }]}>
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 28 }}>
                  {initials}
                </Text>
              </View>
            </LinearGradient>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 20 }}>
                {profile.name || "Player"}
              </Text>
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 13 }}>
                {profile.phone || "—"}
              </Text>
              <Pressable
                onPress={() => router.push("/edit-profile" as never)}
                style={[
                  styles.editBtn,
                  { borderColor: colors.border, backgroundColor: colors.surface },
                ]}
              >
                <Feather name="edit-2" size={11} color={colors.text} />
                <Text style={{ color: colors.text, fontFamily: "Inter_600SemiBold", fontSize: 12 }}>
                  Edit
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.statRow}>
            <Stat label="Matches" value={stats.matches} />
            <Stat label="Wins" value={stats.wins} />
            <Stat label="Kills" value={stats.kills} />
            <Stat label="Earned" value={`₹${stats.earnings}`} />
          </View>

          <SectionTitle text="Gamer IDs" />
          <View style={{ gap: 10 }}>
            <GamerIdRow label="Free Fire ID" value={profile.freefireId} icon="zap" color="#FF8A1F" />
            <GamerIdRow label="BGMI ID" value={profile.bgmiId} icon="target" color="#F9C74F" />
            <GamerIdRow label="COD Mobile ID" value={profile.codId} icon="crosshair" color="#00F0FF" />
          </View>

          <SectionTitle text="Refer & Earn" />
          <LinearGradient
            colors={["#00F0FF22", "#FF465522"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.refer, { borderColor: colors.border }]}
          >
            <Feather name="gift" size={22} color={colors.accent} />
            <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 16 }}>
              Get ₹50 for every friend
            </Text>
            <Text
              style={{
                color: colors.mutedForeground,
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                textAlign: "center",
              }}
            >
              They join with your code, you both earn instantly.
            </Text>
            <View
              style={[
                styles.codeBox,
                { backgroundColor: colors.background, borderColor: colors.border },
              ]}
            >
              <Text style={{ color: colors.gold, fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: 2 }}>
                {profile.referralCode || "BATTLE—"}
              </Text>
              <Pressable onPress={onCopy} hitSlop={8} style={{ padding: 6 }}>
                <Feather name="copy" size={16} color={colors.accent} />
              </Pressable>
            </View>
            <Pressable
              onPress={onShare}
              style={[styles.shareBtn, { backgroundColor: colors.text }]}
            >
              <Feather name="share-2" size={14} color="#0A0E1A" />
              <Text style={{ color: "#0A0E1A", fontFamily: "Inter_700Bold", fontSize: 13 }}>
                Share with friends
              </Text>
            </Pressable>
          </LinearGradient>

          <SectionTitle text="My Battles" />
          <View
            style={[
              styles.minor,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Feather name="target" size={16} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontFamily: "Inter_600SemiBold", fontSize: 14 }}>
                Tournaments joined
              </Text>
              <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 12 }}>
                {joined.length} active or completed
              </Text>
            </View>
            <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18 }}>
              {joined.length}
            </Text>
          </View>

          <SectionTitle text="Settings" />
          <View style={{ gap: 8 }}>
            <SettingRow icon="bell" label="Notifications" />
            <SettingRow icon="shield" label="Account & Security" />
            <SettingRow icon="help-circle" label="Help & Support" />
            <SettingRow icon="file-text" label="Terms & Privacy" />
            <Pressable
              onPress={() =>
                Platform.OS === "web"
                  ? signOut()
                  : Alert.alert("Sign out?", "You'll be returned to the login screen.", [
                      { text: "Cancel", style: "cancel" },
                      { text: "Sign Out", style: "destructive", onPress: () => signOut() },
                    ])
              }
              style={[
                styles.minor,
                {
                  backgroundColor: `${colors.destructive}1A`,
                  borderColor: `${colors.destructive}55`,
                },
              ]}
            >
              <Feather name="log-out" size={16} color={colors.destructive} />
              <Text
                style={{
                  flex: 1,
                  color: colors.destructive,
                  fontFamily: "Inter_700Bold",
                  fontSize: 14,
                }}
              >
                Sign Out
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.stat,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18 }}>
        {value}
      </Text>
      <Text
        style={{
          color: colors.mutedForeground,
          fontFamily: "Inter_600SemiBold",
          fontSize: 10,
          letterSpacing: 0.8,
        }}
      >
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

function SectionTitle({ text }: { text: string }) {
  const colors = useColors();
  return (
    <Text
      style={{
        color: colors.text,
        fontFamily: "Inter_700Bold",
        fontSize: 16,
        marginTop: 24,
        marginBottom: 12,
      }}
    >
      {text}
    </Text>
  );
}

function GamerIdRow({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ComponentProps<typeof Feather>["name"];
  color: string;
}) {
  const colors = useColors();
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push("/edit-profile" as never)}
      style={[
        styles.idRow,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={[styles.idIcon, { backgroundColor: `${color}22` }]}>
        <Feather name={icon} size={16} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 11 }}>
          {label}
        </Text>
        <Text
          style={{
            color: value ? colors.text : colors.textDim,
            fontFamily: "Inter_700Bold",
            fontSize: 15,
          }}
        >
          {value || "Tap to add"}
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.textDim} />
    </Pressable>
  );
}

function SettingRow({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
}) {
  const colors = useColors();
  return (
    <Pressable
      style={[
        styles.minor,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Feather name={icon} size={16} color={colors.mutedForeground} />
      <Text style={{ flex: 1, color: colors.text, fontFamily: "Inter_600SemiBold", fontSize: 14 }}>
        {label}
      </Text>
      <Feather name="chevron-right" size={18} color={colors.textDim} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  avatarRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInner: {
    flex: 1,
    width: "100%",
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    marginTop: 4,
  },
  statRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },
  stat: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    gap: 4,
  },
  idRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  idIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  refer: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    gap: 10,
  },
  codeBox: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    marginTop: 6,
  },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    marginTop: 4,
  },
  minor: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
});
