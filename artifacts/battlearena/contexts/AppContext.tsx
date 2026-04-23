import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { TOURNAMENTS, Tournament } from "@/constants/data";

export type Profile = {
  name: string;
  phone: string;
  freefireId: string;
  bgmiId: string;
  codId: string;
  referralCode: string;
};

export type Stats = {
  matches: number;
  wins: number;
  kills: number;
  earnings: number;
};

export type Transaction = {
  id: string;
  type: "credit" | "debit";
  category: "deposit" | "entry" | "prize" | "withdraw" | "referral";
  amount: number;
  note: string;
  ts: number;
};

export type JoinedEntry = {
  tournamentId: string;
  joinedAt: number;
  resultUploaded?: boolean;
  status: "registered" | "live" | "completed";
};

type Ctx = {
  ready: boolean;
  authed: boolean;
  profile: Profile;
  stats: Stats;
  wallet: number;
  transactions: Transaction[];
  joined: JoinedEntry[];
  tournaments: Tournament[];
  signIn: (phone: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (p: Partial<Profile>) => Promise<void>;
  addMoney: (amount: number, method: string) => Promise<void>;
  withdraw: (amount: number) => Promise<{ ok: boolean; error?: string }>;
  joinTournament: (id: string) => Promise<{ ok: boolean; error?: string }>;
  uploadResult: (id: string) => Promise<void>;
  isJoined: (id: string) => boolean;
};

const KEY = "battlearena.state.v1";

const defaultProfile: Profile = {
  name: "",
  phone: "",
  freefireId: "",
  bgmiId: "",
  codId: "",
  referralCode: "",
};

const defaultStats: Stats = { matches: 0, wins: 0, kills: 0, earnings: 0 };

const AppContext = createContext<Ctx | null>(null);

function genId() {
  return Date.now().toString() + Math.random().toString(36).substring(2, 9);
}

function genReferral(name: string) {
  const base = (name || "PLAYER").replace(/[^A-Za-z]/g, "").slice(0, 5).toUpperCase() || "BATTLE";
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${base}${num}`;
}

type Persist = {
  authed: boolean;
  profile: Profile;
  stats: Stats;
  wallet: number;
  transactions: Transaction[];
  joined: JoinedEntry[];
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [stats, setStats] = useState<Stats>(defaultStats);
  const [wallet, setWallet] = useState<number>(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [joined, setJoined] = useState<JoinedEntry[]>([]);

  // Load
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const s: Persist = JSON.parse(raw);
          setAuthed(s.authed);
          setProfile(s.profile);
          setStats(s.stats);
          setWallet(s.wallet);
          setTransactions(s.transactions);
          setJoined(s.joined);
        }
      } catch {
        // ignore
      } finally {
        setReady(true);
      }
    })();
  }, []);

  // Persist
  useEffect(() => {
    if (!ready) return;
    const s: Persist = { authed, profile, stats, wallet, transactions, joined };
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  }, [ready, authed, profile, stats, wallet, transactions, joined]);

  const signIn = useCallback(async (phone: string, name?: string) => {
    const nm = name?.trim() || `Player${phone.slice(-4)}`;
    setProfile((p) => ({
      ...p,
      phone,
      name: p.name || nm,
      referralCode: p.referralCode || genReferral(nm),
    }));
    setAuthed(true);
    setWallet((w) => (w === 0 ? 100 : w)); // welcome bonus
    setTransactions((tx) => [
      {
        id: genId(),
        type: "credit",
        category: "deposit",
        amount: 100,
        note: "Welcome bonus",
        ts: Date.now(),
      },
      ...tx,
    ]);
  }, []);

  const signOut = useCallback(async () => {
    setAuthed(false);
    setProfile(defaultProfile);
    setStats(defaultStats);
    setWallet(0);
    setTransactions([]);
    setJoined([]);
    await AsyncStorage.removeItem(KEY);
  }, []);

  const updateProfile = useCallback(async (p: Partial<Profile>) => {
    setProfile((prev) => ({ ...prev, ...p }));
  }, []);

  const addMoney = useCallback(async (amount: number, method: string) => {
    setWallet((w) => w + amount);
    setTransactions((tx) => [
      {
        id: genId(),
        type: "credit",
        category: "deposit",
        amount,
        note: `Added via ${method}`,
        ts: Date.now(),
      },
      ...tx,
    ]);
  }, []);

  const withdraw = useCallback(
    async (amount: number) => {
      if (amount <= 0) return { ok: false, error: "Enter a valid amount" };
      if (amount < 100) return { ok: false, error: "Minimum withdrawal is ₹100" };
      if (amount > wallet) return { ok: false, error: "Insufficient balance" };
      setWallet((w) => w - amount);
      setTransactions((tx) => [
        {
          id: genId(),
          type: "debit",
          category: "withdraw",
          amount,
          note: "Withdrawal request — pending approval",
          ts: Date.now(),
        },
        ...tx,
      ]);
      return { ok: true };
    },
    [wallet],
  );

  const joinTournament = useCallback(
    async (id: string) => {
      const t = TOURNAMENTS.find((x) => x.id === id);
      if (!t) return { ok: false, error: "Tournament not found" };
      if (joined.some((j) => j.tournamentId === id))
        return { ok: false, error: "Already joined" };
      if (t.entryFee > wallet)
        return { ok: false, error: "Add money to your wallet to join" };
      if (t.entryFee > 0) {
        setWallet((w) => w - t.entryFee);
        setTransactions((tx) => [
          {
            id: genId(),
            type: "debit",
            category: "entry",
            amount: t.entryFee,
            note: `Entry: ${t.title}`,
            ts: Date.now(),
          },
          ...tx,
        ]);
      }
      setJoined((j) => [
        ...j,
        {
          tournamentId: id,
          joinedAt: Date.now(),
          status: "registered",
        },
      ]);
      return { ok: true };
    },
    [joined, wallet],
  );

  const uploadResult = useCallback(async (id: string) => {
    setJoined((j) =>
      j.map((e) =>
        e.tournamentId === id
          ? { ...e, resultUploaded: true, status: "completed" }
          : e,
      ),
    );
    // Simulate small reward
    setStats((s) => ({
      ...s,
      matches: s.matches + 1,
      kills: s.kills + Math.floor(Math.random() * 8) + 1,
    }));
  }, []);

  const isJoined = useCallback(
    (id: string) => joined.some((j) => j.tournamentId === id),
    [joined],
  );

  const value = useMemo<Ctx>(
    () => ({
      ready,
      authed,
      profile,
      stats,
      wallet,
      transactions,
      joined,
      tournaments: TOURNAMENTS,
      signIn,
      signOut,
      updateProfile,
      addMoney,
      withdraw,
      joinTournament,
      uploadResult,
      isJoined,
    }),
    [
      ready,
      authed,
      profile,
      stats,
      wallet,
      transactions,
      joined,
      signIn,
      signOut,
      updateProfile,
      addMoney,
      withdraw,
      joinTournament,
      uploadResult,
      isJoined,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
