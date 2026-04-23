import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Pressable } from "@/components/Pressable";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

export default function EditProfile() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useApp();
  const [name, setName] = useState(profile.name);
  const [ff, setFf] = useState(profile.freefireId);
  const [bgmi, setBgmi] = useState(profile.bgmiId);
  const [cod, setCod] = useState(profile.codId);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    await updateProfile({
      name: name.trim() || profile.name,
      freefireId: ff.trim(),
      bgmiId: bgmi.trim(),
      codId: cod.trim(),
    });
    setBusy(false);
    router.back();
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <View style={[styles.head, { paddingTop: topPad + 8 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.surface }]}
        >
          <Feather name="x" size={20} color={colors.text} />
        </Pressable>
        <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18 }}>
          Edit Profile
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 140 }}>
        <Field label="Display Name" value={name} onChange={setName} placeholder="Your gamer tag" />
        <Field
          label="Free Fire ID"
          value={ff}
          onChange={setFf}
          placeholder="123456789"
          keyboardType="number-pad"
        />
        <Field
          label="BGMI ID"
          value={bgmi}
          onChange={setBgmi}
          placeholder="5132498765"
          keyboardType="number-pad"
        />
        <Field
          label="COD Mobile ID"
          value={cod}
          onChange={setCod}
          placeholder="987654321"
          keyboardType="number-pad"
        />

        <View style={[styles.note, { backgroundColor: `${colors.accent}14`, borderColor: colors.accent }]}>
          <Feather name="info" size={14} color={colors.accent} />
          <Text style={{ flex: 1, color: colors.text, fontFamily: "Inter_500Medium", fontSize: 12, lineHeight: 18 }}>
            Your in-game IDs are required to participate in tournaments. Make sure they match your in-game profile.
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            paddingBottom: insets.bottom + 12,
          },
        ]}
      >
        <PrimaryButton label="Save Changes" onPress={save} loading={busy} />
      </View>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  keyboardType?: "default" | "number-pad";
}) {
  const colors = useColors();
  return (
    <View style={{ gap: 6 }}>
      <Text
        style={{
          color: colors.mutedForeground,
          fontFamily: "Inter_600SemiBold",
          fontSize: 11,
          letterSpacing: 1,
        }}
      >
        {label.toUpperCase()}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textDim}
        keyboardType={keyboardType ?? "default"}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  note: {
    flexDirection: "row",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "flex-start",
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
});
