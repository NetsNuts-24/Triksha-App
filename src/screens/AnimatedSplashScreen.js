import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Alert,
  Dimensions,
  Easing,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import Svg, { Circle, Line, Polyline } from "react-native-svg";
import EyeLogo from "./EyeLogo";

const HARDCODED_USERS = [
  { username: "test", password: "11", name: "Neti" },
  { username: "neti", password: "happybirthday24", name: "Neti" },
  { username: "yashwanth", password: "triksha123", name: "Yashwanth" },
  { username: "soham", password: "badboyche", name: "Soham" },
  { username: "divya", password: "divineji", name: "Divya" },
  { username: "uthwik", password: "topper123", name: "Uthwik" },
  { username: "nikhil", password: "nepal123", name: "Nikhil" }

];

const VITALS_META = [
  { key: "HR_bpm", label: "Heart Rate", unit: "bpm", explanation: "Daily heart rate changes reflect work stress, gym effort, and recovery." },
  { key: "HRV_ms", label: "HRV", unit: "ms", explanation: "Higher HRV generally indicates better recovery and lower strain." },
  { key: "Stress", label: "Stress", unit: "/100", explanation: "Stress rises on work-heavy days and reduces with sleep and recovery." },
  { key: "Sleep_hours", label: "Sleep", unit: "h", explanation: "Sleep duration trend helps track consistency and fatigue risk." },
  { key: "Respiratory_rate", label: "Respiratory Rate", unit: "rpm", explanation: "Breathing rate increases with intensity and stress, and settles at rest." },
  { key: "SBP", label: "Systolic BP", unit: "mmHg", explanation: "Systolic pressure reflects cardiovascular load and activity level." },
  { key: "DBP", label: "Diastolic BP", unit: "mmHg", explanation: "Diastolic pressure helps track resting vascular tension across days." },
  { key: "SpO2", label: "SpO2", unit: "%", explanation: "Blood oxygen should stay stable; drops may indicate respiratory strain." },
  { key: "Glucose_mg_dL", label: "Glucose", unit: "mg/dL", explanation: "Glucose varies by meals, activity, and daily metabolic demand." },
  { key: "BodyTemp_F", label: "Body Temperature", unit: "F", explanation: "Body temperature follows circadian rhythm and workload stress." },
  { key: "Sound_dB", label: "Sound", unit: "dB", explanation: "Ambient sound reflects day/night and urban exposure patterns." },
  { key: "AQI", label: "AQI", unit: "", explanation: "AQI trend captures environmental air quality impact across days." },
  { key: "EnvTemp_C", label: "Environment Temp", unit: "C", explanation: "Outdoor temperature in Hyderabad follows daily/seasonal variation." },
  { key: "Humidity_percent", label: "Humidity", unit: "%", explanation: "Humidity trend is anti-correlated with temperature in most days." }
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const SCREEN_WIDTH = Dimensions.get("window").width;
const PALETTE = {
  deepBlue: "#1B1A55",
  teal: "#535C91",
  mint: "#9290C3",
  accent: "#EF4444",
  cream: "#070F2B",
  text: "#FFFFFF",
  white: "#F8FCFF"
};

const INITIAL_FORM = {
  name: "",
  gender: "",
  age: "",
  fitnessLevel: "medium",
  workType: "",
  workStart: "",
  workEnd: "",
  goesGym: false,
  gymStart: "",
  gymEnd: "",
  gymMinDuration: "",
  gymMaxDuration: "",
  breakfastWindow: "",
  lunchWindow: "",
  dinnerWindow: "",
  snackingProbability: "",
  country: "",
  state: "",
  city: ""
};

const VISIT_LOOKUP_ROWS = [
  {
    date: "2023-01-01",
    summary: "Fever and sore throat reported. Temperature reached 102F; paracetamol prescribed."
  },
  {
    date: "2023-01-05",
    summary: "Follow-up visit for fever. Fever reduced; mild cough persisted."
  },
  {
    date: "2023-02-10",
    summary: "Routine blood test done. Hemoglobin normal; platelet count slightly low."
  },
  {
    date: "2023-03-15",
    summary: "Chest discomfort reviewed. ECG was normal; stress-management advised."
  },
  {
    date: "2023-06-20",
    summary: "Annual health checkup completed. Blood pressure remained within normal range."
  },
  {
    date: "2023-08-10",
    summary: "High fever with body pain. Dengue suspected due to low platelet count."
  }
];

const ANOMALY_LOOKUP_ROWS = [
  {
    date: "2024-02-24",
    summary: "Physiological abnormality (10:30:45-10:31:15), severity 0.8534, confidence 0.95."
  },
  {
    date: "2024-02-23",
    summary: "Physiological abnormality (19:12:10-19:12:40), severity 0.8200, confidence 0.94."
  },
  {
    date: "2024-02-22",
    summary: "Physiological abnormality (08:45:30-08:46:00), severity 0.7900, confidence 0.92."
  },
  {
    date: "2024-02-21",
    summary: "Physiological abnormality (21:05:55-21:06:25), severity 0.7700, confidence 0.91."
  },
  {
    date: "2024-02-20",
    summary: "Physiological abnormality (14:18:05-14:18:35), severity 0.7500, confidence 0.90."
  },
  {
    date: "2023-02-19",
    summary: "Physiological abnormality (10:02:40-10:03:10), severity 0.7100, confidence 0.89."
  },
  {
    date: "2023-02-17",
    summary: "Physiological abnormality (17:55:15-17:55:45), severity 0.7300, confidence 0.90."
  },
  {
    date: "2024-02-18",
    summary: "Physiological abnormality (11:20:00-11:20:30), severity 0.6400, confidence 0.89."
  }
];

const DASHBOARD_TOUR_STEPS = [
  {
    title: "Navigation Drawer",
    description: "This drawer is your control center. It opens all major dashboard sections.",
    section: "user_information",
    openDrawer: true
  },
  {
    title: "Profile Section",
    description: "Set up or change your profile photo and verify your login username here.",
    section: "user_information",
    openDrawer: true
  },
  {
    title: "User Information",
    description: "View and edit personal, work, gym, food timing, and location details.",
    section: "user_information",
    openDrawer: false
  },
  {
    title: "Visit Lookup",
    description: "See your visit history with date and summary from medical records.",
    section: "visit_lookup",
    openDrawer: false
  },
  {
    title: "Anomaly Lookup",
    description: "Review detected anomalies with date and summary details.",
    section: "anomaly_lookup",
    openDrawer: false
  },
  {
    title: "Additional Features",
    description: "Set activity timer reminders to receive inactivity alerts.",
    section: "additional_features",
    openDrawer: false
  },
  {
    title: "Health Book",
    description: "Add medical documents using camera capture or file upload.",
    section: "health_book",
    openDrawer: false
  },
  {
    title: "Share + Family",
    description: "Share profile URL/private key and add family members for connected monitoring.",
    section: "share_profile",
    openDrawer: false
  }
];

const DRAWER_ITEMS = [
  ["vitals_trends", "Home", "🏠"],
  ["user_information", "User Information", "👤"],
  ["account_information", "Account Information", "🔐"],
  ["visit_lookup", "Visit Lookup", "📋"],
  ["anomaly_lookup", "Anomaly Lookup", "⚠️"],
  ["additional_features", "Additional Features", "✨"],
  ["health_book", "Health Book", "🩺"],
  ["share_profile", "Share Profile", "🔗"],
  ["add_family_member", "Add Family Member", "👨‍👩‍👧"],
  ["app_walkthrough", "App Walkthrough", "🎯"],
  ["logout", "Logout", "↩️"]
];

const HOME_VITAL_ICONS = {
  HR_bpm: "❤️",
  HRV_ms: "💓",
  Stress: "🧠",
  Sleep_hours: "🌙",
  Respiratory_rate: "🫁",
  SBP: "🩺",
  DBP: "🩺",
  SpO2: "🫧",
  Glucose_mg_dL: "🍬",
  BodyTemp_F: "🌡️",
  Sound_dB: "🔊",
  AQI: "🌫️",
  EnvTemp_C: "🌤️",
  Humidity_percent: "💧"
};

const HOME_VITAL_COLORS = {
  HR_bpm: { primary: "#EF4444", secondary: "#F87171" },
  HRV_ms: { primary: "#FB7185", secondary: "#FDA4AF" },
  Stress: { primary: "#F59E0B", secondary: "#FBBF24" },
  Sleep_hours: { primary: "#3B82F6", secondary: "#60A5FA" },
  Respiratory_rate: { primary: "#14B8A6", secondary: "#2DD4BF" },
  SBP: { primary: "#A855F7", secondary: "#C084FC" },
  DBP: { primary: "#8B5CF6", secondary: "#A78BFA" },
  SpO2: { primary: "#06B6D4", secondary: "#22D3EE" },
  Glucose_mg_dL: { primary: "#F97316", secondary: "#FB923C" },
  BodyTemp_F: { primary: "#DC2626", secondary: "#EF4444" },
  Sound_dB: { primary: "#64748B", secondary: "#94A3B8" },
  AQI: { primary: "#16A34A", secondary: "#4ADE80" },
  EnvTemp_C: { primary: "#0EA5E9", secondary: "#38BDF8" },
  Humidity_percent: { primary: "#0D9488", secondary: "#2DD4BF" }
};

function AnimatedButton({ style, textStyle, onPress, label }) {
  const scale = useRef(new Animated.Value(1)).current;
  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 25,
      bounciness: 6
    }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 25,
      bounciness: 6
    }).start();
  };

  return (
    <Pressable style={style} onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View style={[styles.buttonAnimLayer, { transform: [{ scale }] }]}>
        <Text style={textStyle}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

function AuthBackdrop() {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true
        })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const orbScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1]
  });
  const orbOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.26, 0.42]
  });

  return (
    <View pointerEvents="none" style={styles.authBackdrop}>
      <Animated.View style={[styles.authOrb, styles.authOrbTop, { transform: [{ scale: orbScale }], opacity: orbOpacity }]} />
      <Animated.View style={[styles.authOrb, styles.authOrbMid, { transform: [{ scale: orbScale }], opacity: orbOpacity }]} />
      <Animated.View style={[styles.authOrb, styles.authOrbBottom, { transform: [{ scale: orbScale }], opacity: orbOpacity }]} />
    </View>
  );
}

function generateVitalsForConfiguredUser(days = 60) {
  const results = [];
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));

  for (let day = 0; day < days; day += 1) {
    const dt = new Date(start);
    dt.setDate(start.getDate() + day);
    const dow = dt.getDay();
    const isWorkDay = dow >= 1 && dow <= 5;
    const gymToday = dow !== 0;

    const seasonWave = Math.sin((2 * Math.PI * day) / 30);
    const tempC = 31 + 4 * seasonWave + (Math.random() * 1.4 - 0.7);
    const humidity = clamp(58 - 7 * seasonWave + (Math.random() * 5 - 2.5), 35, 85);
    const aqi = clamp(72 + (isWorkDay ? 10 : -5) + (Math.random() * 18 - 9), 35, 190);
    const sound = clamp(57 + (isWorkDay ? 7 : -3) + (Math.random() * 8 - 4), 38, 92);

    const workLoad = isWorkDay ? 1 : 0.45;
    const gymLoad = gymToday ? 1 : 0.35;
    const sleep = clamp(7.6 + (isWorkDay ? -0.25 : 0.35) + (Math.random() * 0.6 - 0.3), 6.3, 8.7);
    const stress = clamp(24 + workLoad * 18 + gymLoad * 8 - (sleep - 7.2) * 4 + (Math.random() * 8 - 4), 12, 82);

    const hr = clamp(63 + workLoad * 7 + gymLoad * 4 + (Math.random() * 5 - 2.5), 52, 108);
    const hrv = clamp(88 - workLoad * 9 - gymLoad * 6 + (sleep - 7) * 4 + (Math.random() * 10 - 5), 38, 125);
    const rr = clamp(13.6 + workLoad * 1.2 + gymLoad * 0.8 + (Math.random() * 1.2 - 0.6), 10, 24);

    const sbp = clamp(112 + workLoad * 7 + gymLoad * 3 + (Math.random() * 7 - 3.5), 95, 145);
    const dbp = clamp(72 + workLoad * 4 + gymLoad * 2 + (Math.random() * 5 - 2.5), 58, 94);
    const spo2 = clamp(98.4 - (tempC > 35 ? 0.2 : 0) + (Math.random() * 0.6 - 0.3), 95.2, 99.8);
    const glucose = clamp(85 + workLoad * 8 + gymLoad * 3 + (Math.random() * 16 - 8), 68, 146);
    const bodyTempF = clamp(98.3 + workLoad * 0.18 + (Math.random() * 0.6 - 0.3), 97.4, 100.2);

    results.push({
      date: dt.toISOString().slice(0, 10),
      HR_bpm: hr,
      HRV_ms: hrv,
      Stress: stress,
      Sleep_hours: sleep,
      Respiratory_rate: rr,
      SBP: sbp,
      DBP: dbp,
      SpO2: spo2,
      Glucose_mg_dL: glucose,
      BodyTemp_F: bodyTempF,
      Sound_dB: sound,
      AQI: aqi,
      EnvTemp_C: tempC,
      Humidity_percent: humidity
    });
  }

  return results;
}

function getSeverityScore(value, vitalKey) {
  switch (vitalKey) {
    case "HR_bpm":
      return clamp((value - 90) / 50, 0, 1);
    case "HRV_ms":
      return clamp((60 - value) / 50, 0, 1);
    case "Stress":
      return clamp((value - 60) / 40, 0, 1);
    case "Sleep_hours":
      return clamp((7 - value) / 3, 0, 1);
    case "Respiratory_rate":
      return clamp((value - 20) / 15, 0, 1);
    case "SBP":
      return clamp((value - 130) / 50, 0, 1);
    case "DBP":
      return clamp((value - 85) / 30, 0, 1);
    case "SpO2":
      return clamp((96 - value) / 8, 0, 1);
    case "Glucose_mg_dL":
      return clamp((value - 130) / 80, 0, 1);
    case "BodyTemp_F":
      return clamp((value - 99.5) / 2, 0, 1);
    case "Sound_dB":
      return clamp((value - 75) / 35, 0, 1);
    case "AQI":
      return clamp((value - 120) / 250, 0, 1);
    case "EnvTemp_C":
      return clamp(Math.abs(value - 26) / 12, 0, 1);
    case "Humidity_percent":
      return clamp(Math.abs(value - 50) / 40, 0, 1);
    default:
      return 0.2;
  }
}

function getSeverityColor(score) {
  if (score < 0.25) {
    return "#22C55E";
  }
  if (score < 0.5) {
    return "#EAB308";
  }
  if (score < 0.75) {
    return "#F59E0B";
  }
  return "#EF4444";
}

function getSeverityFillColor(score) {
  if (score < 0.25) {
    return "rgba(34,197,94,0.20)";
  }
  if (score < 0.5) {
    return "rgba(234,179,8,0.18)";
  }
  if (score < 0.75) {
    return "rgba(245,158,11,0.20)";
  }
  return "rgba(239,68,68,0.22)";
}

function VitalTrendChart({ values, vitalKey }) {
  const width = Math.max(SCREEN_WIDTH - 34, 320);
  const height = 290;
  const pad = 26;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const first = values[0];
  const last = values[values.length - 1];
  const firstX = pad;
  const lastX = width - pad;
  const firstY = height - pad - ((first - min) / range) * (height - 2 * pad);
  const lastY = height - pad - ((last - min) / range) * (height - 2 * pad);

  const plotPoints = values.map((v, i) => {
    const x = pad + (i * (width - 2 * pad)) / Math.max(values.length - 1, 1);
    const y = height - pad - ((v - min) / range) * (height - 2 * pad);
    return { x, y, v };
  });
  const segments = [];
  for (let i = 0; i < plotPoints.length - 1; i += 1) {
    const p1 = plotPoints[i];
    const p2 = plotPoints[i + 1];
    const segmentValue = (p1.v + p2.v) / 2;
    const localScore = clamp((segmentValue - min) / range, 0, 1);
    const clinicalScore = getSeverityScore(segmentValue, vitalKey);
    const score = 0.65 * localScore + 0.35 * clinicalScore;
    segments.push({
      p1,
      p2,
      color: getSeverityColor(score),
      fill: getSeverityFillColor(score)
    });
  }
  const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
  const firstScore = 0.65 * clamp((first - min) / range, 0, 1) + 0.35 * getSeverityScore(first, vitalKey);
  const lastScore = 0.65 * clamp((last - min) / range, 0, 1) + 0.35 * getSeverityScore(last, vitalKey);

  return (
    <View style={styles.chartWrap}>
      <Svg width={width} height={height}>
        <Line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke={PALETTE.mint} strokeWidth="1" />
        <Line x1={pad} y1={pad} x2={pad} y2={height - pad} stroke={PALETTE.mint} strokeWidth="1" />
        <Line x1={pad} y1={pad + (height - 2 * pad) / 2} x2={width - pad} y2={pad + (height - 2 * pad) / 2} stroke={PALETTE.cream} strokeWidth="1" />
        {segments.map((seg, idx) => (
          <Polyline
            key={`fill-${idx}`}
            points={`${seg.p1.x},${height - pad} ${seg.p1.x},${seg.p1.y} ${seg.p2.x},${seg.p2.y} ${seg.p2.x},${height - pad}`}
            fill={seg.fill}
            stroke="none"
          />
        ))}
        {segments.map((seg, idx) => (
          <Line
            key={`seg-${idx}`}
            x1={seg.p1.x}
            y1={seg.p1.y}
            x2={seg.p2.x}
            y2={seg.p2.y}
            stroke={seg.color}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        ))}
        <Circle cx={firstX} cy={firstY} r="4.5" fill={getSeverityColor(firstScore)} />
        <Circle cx={lastX} cy={lastY} r="5.2" fill={getSeverityColor(lastScore)} />
      </Svg>
      <View style={styles.chartLabelRow}>
        <Text style={styles.chartLabelText}>Min: {min.toFixed(1)}</Text>
        <Text style={styles.chartLabelText}>Avg: {avg.toFixed(1)}</Text>
        <Text style={styles.chartLabelText}>Max: {max.toFixed(1)}</Text>
      </View>
    </View>
  );
}

function buildTrendText(series) {
  if (!series || series.length < 2) {
    return { direction: "stable", change: 0 };
  }
  const first = series[0];
  const last = series[series.length - 1];
  const change = last - first;
  const pct = first !== 0 ? (change / first) * 100 : 0;
  let direction = "stable";
  if (pct > 3) {
    direction = "upward";
  } else if (pct < -3) {
    direction = "downward";
  }
  return { direction, change: pct };
}

function LoginScreen({ onReplay }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerContact, setRegisterContact] = useState("");
  const [registerUsername, setRegisterUsername] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registeredAccount, setRegisteredAccount] = useState(null);
  const [accountInfo, setAccountInfo] = useState({
    username: "",
    contact: "",
    password: ""
  });
  const [showAccountPassword, setShowAccountPassword] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [step, setStep] = useState(1);
  const [saveMessage, setSaveMessage] = useState("");
  const [vitalsHistory, setVitalsHistory] = useState([]);
  const [selectedVitalKey, setSelectedVitalKey] = useState("HR_bpm");
  const [selectedDaysInput, setSelectedDaysInput] = useState("14");
  const [activeVitalKey, setActiveVitalKey] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState("user_information");
  const [drawerQuery, setDrawerQuery] = useState("");
  const [profileImageUri, setProfileImageUri] = useState("");
  const [isEditingUserInfo, setIsEditingUserInfo] = useState(false);
  const [activityTimerMins, setActivityTimerMins] = useState("30");
  const [medDocMessage, setMedDocMessage] = useState("");
  const [familyProfileUrlInput, setFamilyProfileUrlInput] = useState("");
  const [familyPrivateKeyInput, setFamilyPrivateKeyInput] = useState("");
  const [linkedFamilyMembers, setLinkedFamilyMembers] = useState([]);
  const [profilePrivateKey, setProfilePrivateKey] = useState("");
  const [selectedVisitRow, setSelectedVisitRow] = useState(-1);
  const [selectedAnomalyRow, setSelectedAnomalyRow] = useState(-1);
  const [showTour, setShowTour] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);
  const [savedFormByUser, setSavedFormByUser] = useState({});
  const [vitalsByUser, setVitalsByUser] = useState({});
  const [hasCompletedOnboardingByUser, setHasCompletedOnboardingByUser] = useState({});
  const [hasSeenTourByUser, setHasSeenTourByUser] = useState({});
  const inactivityTimerRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);

  const resetToLogin = () => {
    setLoggedInUser(null);
    setShowAccountPassword(false);
    setIsRegistering(false);
    setUsername("");
    setPassword("");
    setDrawerOpen(false);
    setDrawerSection("user_information");
  };

  const applyPostLoginState = (user, contactValue, passwordValue) => {
    const uname = user.username;
    const hasCompleted = !!hasCompletedOnboardingByUser[uname];
    const savedForm = savedFormByUser[uname] || INITIAL_FORM;
    const savedVitals = vitalsByUser[uname] || [];

    setError("");
    setLoggedInUser(user);
    setForm(savedForm);
    setAccountInfo({
      username: uname,
      contact: contactValue || "-",
      password: passwordValue || ""
    });
    setProfilePrivateKey(`${uname}-${Math.random().toString(36).slice(2, 12)}`);

    if (hasCompleted) {
      const fallbackVitals = savedVitals.length > 0 ? savedVitals : generateVitalsForConfiguredUser(60);
      setVitalsHistory(fallbackVitals);
      if (savedVitals.length === 0) {
        setVitalsByUser((prev) => ({ ...prev, [uname]: fallbackVitals }));
      }
      setDrawerSection("vitals_trends");
      setActiveVitalKey(null);
      setStep(6);
    } else {
      setStep(1);
    }
  };

  const handleLogin = () => {
    if (
      registeredAccount &&
      registeredAccount.username === username.trim() &&
      registeredAccount.password === password
    ) {
      const registeredUser = {
        username: registeredAccount.username,
        password: registeredAccount.password,
        name: registeredAccount.username
      };
      applyPostLoginState(registeredUser, registeredAccount.contact, registeredAccount.password);
      return;
    }

    const matchedUser = HARDCODED_USERS.find(
      (u) => u.username === username.trim() && u.password === password
    );

    if (!matchedUser) {
      setError("Invalid username or password");
      return;
    }

    applyPostLoginState(matchedUser, "-", password);
  };

  const handleRegister = () => {
    if (!registerContact.trim() || !registerUsername.trim() || !registerPassword.trim()) {
      setError("Please fill email/phone, username and password");
      return;
    }
    const existsInHardcoded = HARDCODED_USERS.some(
      (u) => u.username.toLowerCase() === registerUsername.trim().toLowerCase()
    );
    if (existsInHardcoded) {
      setError("Username already exists. Try a different one.");
      return;
    }

    const account = {
      contact: registerContact.trim(),
      username: registerUsername.trim(),
      password: registerPassword
    };
    setRegisteredAccount(account);
    setAccountInfo(account);
    setUsername(account.username);
    setPassword(account.password);
    setRegisterContact("");
    setRegisterUsername("");
    setRegisterPassword("");
    setIsRegistering(false);
    setError("");
    Alert.alert("Registration successful", "Please login with your new account.");
  };

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const saveProfile = () => {
    const generated = generateVitalsForConfiguredUser(60);
    setVitalsHistory(generated);
    if (loggedInUser?.username) {
      const uname = loggedInUser.username;
      setSavedFormByUser((prev) => ({ ...prev, [uname]: form }));
      setVitalsByUser((prev) => ({ ...prev, [uname]: generated }));
      setHasCompletedOnboardingByUser((prev) => ({ ...prev, [uname]: true }));
    }
    setDrawerSection("vitals_trends");
    setActiveVitalKey(null);
    setSaveMessage("");
    setStep(6);
  };

  const selectProfileImage = async (mode) => {
    try {
      const ImagePicker = await import("expo-image-picker");
      const isCamera = mode === "camera";
      const permissionResult = isCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert("Permission required", `Please allow ${isCamera ? "camera" : "media"} access.`);
        return;
      }

      const result = isCamera
        ? await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.8 })
        : await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.8 });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setProfileImageUri(result.assets[0].uri);
      }
    } catch (err) {
      Alert.alert("Feature unavailable", "Image picker is not installed. Add expo-image-picker to enable this.");
    }
  };

  const openProfileImageMenu = () => {
    Alert.alert(
      profileImageUri ? "Change Profile Image" : "Set Up Profile Image",
      "Choose image source",
      [
        { text: "Camera", onPress: () => selectProfileImage("camera") },
        { text: "Upload", onPress: () => selectProfileImage("upload") },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const runInactivityReminder = async () => {
    const mins = clamp(parseInt(activityTimerMins || "0", 10) || 0, 1, 1440);
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }

    try {
      const Notifications = await import("expo-notifications");
      await Notifications.requestPermissionsAsync();
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Activity Reminder",
          body: `You have been inactive for ${mins} minutes. Please move a little.`
        },
        trigger: { seconds: mins * 60 }
      });
      Alert.alert("Reminder set", `A notification is scheduled for ${mins} minutes.`);
    } catch (err) {
      inactivityTimerRef.current = setTimeout(() => {
        Alert.alert("Activity Reminder", `You have been inactive for ${mins} minutes.`);
      }, mins * 60 * 1000);
      Alert.alert("Reminder set", `In-app reminder is set for ${mins} minutes.`);
    }
  };

  const handleMedDocUpload = async (mode) => {
    if (mode === "camera") {
      await selectProfileImage("camera");
      setMedDocMessage("Medical document captured from camera.");
      return;
    }

    try {
      const DocumentPicker = await import("expo-document-picker");
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setMedDocMessage(`Uploaded: ${result.assets[0].name}`);
      }
    } catch (err) {
      setMedDocMessage("Document picker unavailable. Add expo-document-picker to enable file upload.");
    }
  };

  const addFamilyMember = () => {
    if (!familyProfileUrlInput.trim() || !familyPrivateKeyInput.trim()) {
      Alert.alert("Missing fields", "Please enter both profile URL and private key.");
      return;
    }
    setLinkedFamilyMembers((prev) => [
      ...prev,
      {
        profileUrl: familyProfileUrlInput.trim(),
        privateKey: familyPrivateKeyInput.trim()
      }
    ]);
    setFamilyProfileUrlInput("");
    setFamilyPrivateKeyInput("");
  };

  useEffect(() => {
    const uname = loggedInUser?.username;
    if (step === 6 && uname && !hasSeenTourByUser[uname]) {
      setDrawerOpen(true);
      setDrawerSection("user_information");
      setTourStepIndex(0);
      setShowTour(true);
    }
  }, [step, loggedInUser, hasSeenTourByUser]);

  const skipTour = () => {
    if (loggedInUser?.username) {
      setHasSeenTourByUser((prev) => ({ ...prev, [loggedInUser.username]: true }));
    }
    setShowTour(false);
  };

  const nextTourStep = () => {
    const nextIdx = tourStepIndex + 1;
    if (nextIdx >= DASHBOARD_TOUR_STEPS.length) {
      if (loggedInUser?.username) {
        setHasSeenTourByUser((prev) => ({ ...prev, [loggedInUser.username]: true }));
      }
      setShowTour(false);
      return;
    }

    const nextStep = DASHBOARD_TOUR_STEPS[nextIdx];
    setTourStepIndex(nextIdx);
    if (nextStep.section) {
      setDrawerSection(nextStep.section);
    }
    if (nextStep.openDrawer) {
      setDrawerOpen(true);
    } else {
      setDrawerOpen(false);
    }
  };

  if (loggedInUser && step <= 6) {
    const profileUrl = `https://triksha.app/profile/${loggedInUser.username}`;

    if (step === 6) {
      const currentTourStep = DASHBOARD_TOUR_STEPS[tourStepIndex] || DASHBOARD_TOUR_STEPS[0];
      const hourNow = new Date().getHours();
      const greeting = hourNow < 12 ? "Good morning" : hourNow < 17 ? "Good afternoon" : "Good evening";
      const displayName = form.name || loggedInUser.name || loggedInUser.username;
      const selectedDays = clamp(parseInt(selectedDaysInput || "14", 10) || 14, 1, 60);
      const activeVital = VITALS_META.find((v) => v.key === activeVitalKey) || null;
      const chartSeries =
        vitalsHistory.length > 0 && activeVital
          ? vitalsHistory.slice(-selectedDays).map((d) => Number(d[activeVital.key]))
          : [];
      const trendMeta = buildTrendText(chartSeries);
      const currentVitals = vitalsHistory.length > 0 ? vitalsHistory[vitalsHistory.length - 1] : null;
      const recentVitals = vitalsHistory.slice(-7);
      const avgHr = recentVitals.length
        ? recentVitals.reduce((acc, d) => acc + Number(d.HR_bpm || 0), 0) / recentVitals.length
        : 0;
      const avgStress = recentVitals.length
        ? recentVitals.reduce((acc, d) => acc + Number(d.Stress || 0), 0) / recentVitals.length
        : 0;
      const avgSleep = recentVitals.length
        ? recentVitals.reduce((acc, d) => acc + Number(d.Sleep_hours || 0), 0) / recentVitals.length
        : 0;
      const firstDate = vitalsHistory.length > 0 ? vitalsHistory[Math.max(vitalsHistory.length - selectedDays, 0)].date : "--";
      const lastDate = vitalsHistory.length > 0 ? vitalsHistory[vitalsHistory.length - 1].date : "--";
      const infoRows = [
        ["Name", form.name || "-"],
        ["Gender", form.gender || "-"],
        ["Age", form.age || "-"],
        ["Work Type / Profession", form.workType || "-"],
        ["Work Start", form.workStart || "-"],
        ["Work End", form.workEnd || "-"],
        ["Fitness Level", form.fitnessLevel || "-"],
        ["Goes Gym", form.goesGym ? "Yes" : "No"],
        ["Gym Start", form.gymStart || "-"],
        ["Gym End", form.gymEnd || "-"],
        ["Gym Min Duration", form.gymMinDuration || "-"],
        ["Gym Max Duration", form.gymMaxDuration || "-"],
        ["Breakfast Window", form.breakfastWindow || "-"],
        ["Lunch Window", form.lunchWindow || "-"],
        ["Dinner Window", form.dinnerWindow || "-"],
        ["Snacking Probability", form.snackingProbability || "-"],
        ["Country", form.country || "-"],
        ["State", form.state || "-"],
        ["City", form.city || "-"]
      ];

      return (
        <View style={styles.dashboardRoot}>
          <View style={styles.dashboardTopBar}>
            <TouchableOpacity onPress={() => setDrawerOpen((prev) => !prev)} style={styles.menuBtn}>
              <Text style={styles.menuBtnText}>☰</Text>
            </TouchableOpacity>
            <Text style={styles.dashboardTitle}>Triksha</Text>
          </View>

          <View style={styles.dashboardBody}>
            {drawerOpen && (
              <View style={styles.drawerPanel}>
                <View style={styles.drawerProfileWrap}>
                  <View style={styles.avatarCircle}>
                    {profileImageUri ? (
                      <Image source={{ uri: profileImageUri }} style={styles.avatarImage} />
                    ) : (
                      <Text style={styles.avatarFallback}>
                        {(loggedInUser.username || "U").slice(0, 1).toUpperCase()}
                      </Text>
                    )}
                  </View>
                  <Text style={styles.drawerUsername}>@{loggedInUser.username}</Text>
                  <TouchableOpacity style={styles.drawerActionBtn} onPress={openProfileImageMenu}>
                    <Text style={styles.drawerActionText}>
                      {profileImageUri ? "Change Profile Photo" : "Set Up Profile Photo"}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TextInput
                  placeholder="Search section"
                  placeholderTextColor={PALETTE.mint}
                  style={styles.drawerSearchInput}
                  value={drawerQuery}
                  onChangeText={setDrawerQuery}
                />

                {DRAWER_ITEMS
                  .filter(([, label]) =>
                    label.toLowerCase().includes(drawerQuery.trim().toLowerCase())
                  )
                  .map(([key, label, icon]) => (
                  <TouchableOpacity
                    key={key}
                    style={[styles.drawerItem, drawerSection === key && styles.drawerItemActive]}
                    onPress={() => {
                      if (key === "logout") {
                        resetToLogin();
                        return;
                      }
                      setDrawerSection(key);
                      setDrawerOpen(false);
                      if (key === "app_walkthrough") {
                        setDrawerSection("user_information");
                        setDrawerOpen(true);
                        setTourStepIndex(0);
                        setShowTour(true);
                      }
                    }}
                  >
                    <View style={styles.drawerItemRow}>
                      <Text style={styles.drawerIcon}>{icon}</Text>
                      <Text style={[styles.drawerItemText, drawerSection === key && styles.drawerItemTextActive]}>
                        {label}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <ScrollView style={styles.dashboardScroll} contentContainerStyle={styles.dashboardContent}>
              {drawerSection === "vitals_trends" && (
                <View style={styles.dashboardCard}>
                  {!activeVital ? (
                    <>
                      <View style={styles.heroCard}>
                        <Text style={styles.homeGreetingText}>{greeting}, {displayName}</Text>
                        <Text style={styles.heroSubText}>Welcome back. Your wellness overview is ready.</Text>
                        <View style={styles.quickStatsRow}>
                          <View style={styles.quickStatChip}>
                            <Text style={styles.quickStatLabel}>❤️ Avg HR</Text>
                            <Text style={styles.quickStatValue}>{avgHr ? avgHr.toFixed(0) : "--"} bpm</Text>
                          </View>
                          <View style={styles.quickStatChip}>
                            <Text style={styles.quickStatLabel}>🧠 Avg Stress</Text>
                            <Text style={styles.quickStatValue}>{avgStress ? avgStress.toFixed(0) : "--"}</Text>
                          </View>
                          <View style={styles.quickStatChip}>
                            <Text style={styles.quickStatLabel}>🌙 Avg Sleep</Text>
                            <Text style={styles.quickStatValue}>{avgSleep ? avgSleep.toFixed(1) : "--"} h</Text>
                          </View>
                        </View>
                        <View style={styles.shortcutRow}>
                          <TouchableOpacity style={styles.shortcutChip} onPress={() => setDrawerSection("visit_lookup")}>
                            <Text style={styles.shortcutText}>Visits</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.shortcutChip} onPress={() => setDrawerSection("anomaly_lookup")}>
                            <Text style={styles.shortcutText}>Anomalies</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.shortcutChip} onPress={() => setDrawerSection("health_book")}>
                            <Text style={styles.shortcutText}>Health Book</Text>
                          </TouchableOpacity>
                        </View>
                      </View>

                      <Text style={styles.sectionIntro}>Tap a vital to open detailed trend and explanation.</Text>
                      {VITALS_META.map((item) => {
                        const colors = HOME_VITAL_COLORS[item.key] || { primary: "#5B8E7D", secondary: "#84B6A2" };
                        return (
                          <TouchableOpacity
                            key={item.key}
                            style={styles.vitalBar}
                            onPress={() => setActiveVitalKey(item.key)}
                            activeOpacity={0.88}
                          >
                            <View style={[styles.vitalBarLayerPrimary, { backgroundColor: colors.primary }]} />
                            <View style={[styles.vitalBarLayerSecondary, { backgroundColor: colors.secondary }]} />
                            <View style={styles.vitalBarContent}>
                              <View style={styles.vitalNameRow}>
                                <View style={styles.vitalIconBubble}>
                                  <Text style={styles.vitalIcon}>{HOME_VITAL_ICONS[item.key] || "•"}</Text>
                                </View>
                                <Text style={styles.vitalName}>{item.label}</Text>
                              </View>
                              <View style={styles.vitalMetaCol}>
                                <Text style={styles.vitalValue}>
                                  {currentVitals ? Number(currentVitals[item.key]).toFixed(1) : "--"}
                                  {item.unit ? ` ${item.unit}` : ""}
                                </Text>
                                <Text style={styles.vitalHint}>View Trend</Text>
                              </View>
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                    </>
                  ) : (
                    <>
                      <Text style={styles.subTitle}>{activeVital.label} Trend</Text>
                      <Text style={styles.infoText}>
                        Time window: {firstDate} to {lastDate} ({selectedDays} days)
                      </Text>
                      <TextInput
                        placeholder="Enter number of days (1-60)"
                        placeholderTextColor={PALETTE.teal}
                        keyboardType="numeric"
                        style={styles.input}
                        value={selectedDaysInput}
                        onChangeText={(v) => setSelectedDaysInput(v.replace(/[^0-9]/g, ""))}
                      />
                      {chartSeries.length > 1 && <VitalTrendChart values={chartSeries} vitalKey={activeVital.key} />}
                      <View style={styles.detailCard}>
                        <View style={[styles.detailBlock, styles.detailBlockMeaning]}>
                          <Text style={[styles.detailTitle, styles.detailTitleMeaning]}>What this vital means</Text>
                          <Text style={styles.detailBodyText}>{activeVital.explanation}</Text>
                        </View>
                        <View style={[styles.detailBlock, styles.detailBlockTrend]}>
                          <Text style={[styles.detailTitle, styles.detailTitleTrend]}>Observed trend</Text>
                          <Text style={styles.detailBodyText}>
                            General trend is {trendMeta.direction}. Net change across {selectedDays} days is{" "}
                            {trendMeta.change.toFixed(1)}%.
                          </Text>
                        </View>
                        <View style={[styles.detailBlock, styles.detailBlockCurrent]}>
                          <Text style={[styles.detailTitle, styles.detailTitleCurrent]}>Current value</Text>
                          <Text style={styles.detailCurrentValue}>
                            {currentVitals ? Number(currentVitals[activeVital.key]).toFixed(1) : "--"}
                            {activeVital.unit ? ` ${activeVital.unit}` : ""}
                          </Text>
                        </View>
                      </View>
                      <AnimatedButton
                        style={[styles.button, styles.graphBackButton]}
                        textStyle={[styles.buttonText, styles.graphBackButtonText]}
                        onPress={() => setActiveVitalKey(null)}
                        label="Back To Home"
                      />
                    </>
                  )}
                </View>
              )}

              {drawerSection === "user_information" && (
                <View style={styles.dashboardCard}>
                  <View style={styles.dashboardCardHeader}>
                    <Text style={styles.dashboardCardTitle}>User Information</Text>
                    <TouchableOpacity
                      style={styles.smallActionBtn}
                      onPress={() => setIsEditingUserInfo((prev) => !prev)}
                    >
                      <Text style={styles.smallActionText}>{isEditingUserInfo ? "Save" : "Edit"}</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.sectionHelperText}>
                    Personal profile, work routine, fitness, meal windows and location details.
                  </Text>

                  <View style={styles.sectionPanel}>
                    {infoRows.map(([key, value]) => (
                      <View key={key} style={styles.infoRow}>
                        <Text style={styles.infoKey}>{key}</Text>
                        {isEditingUserInfo ? (
                          <TextInput
                            style={styles.infoEditInput}
                            value={String(value)}
                            onChangeText={(v) => {
                              const mapping = {
                                Name: "name",
                                Gender: "gender",
                                Age: "age",
                                "Work Type / Profession": "workType",
                                "Work Start": "workStart",
                                "Work End": "workEnd",
                                "Fitness Level": "fitnessLevel",
                                "Goes Gym": "goesGym",
                                "Gym Start": "gymStart",
                                "Gym End": "gymEnd",
                                "Gym Min Duration": "gymMinDuration",
                                "Gym Max Duration": "gymMaxDuration",
                                "Breakfast Window": "breakfastWindow",
                                "Lunch Window": "lunchWindow",
                                "Dinner Window": "dinnerWindow",
                                "Snacking Probability": "snackingProbability",
                                Country: "country",
                                State: "state",
                                City: "city"
                              };
                              if (mapping[key]) {
                                if (mapping[key] === "goesGym") {
                                  updateForm("goesGym", /^(yes|true|1|y)$/i.test(v.trim()));
                                } else {
                                  updateForm(mapping[key], v);
                                }
                              }
                            }}
                          />
                        ) : (
                          <Text style={styles.infoValue}>{String(value)}</Text>
                        )}
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {drawerSection === "account_information" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Account Information</Text>
                  <Text style={styles.sectionHelperText}>
                    Login identity and secure account credentials.
                  </Text>
                  <View style={styles.sectionPanel}>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoKey}>Username</Text>
                      <Text style={styles.infoValue}>{accountInfo.username || loggedInUser.username || "-"}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoKey}>Registered Email / Phone</Text>
                      <Text style={styles.infoValue}>{accountInfo.contact || "-"}</Text>
                    </View>
                    <View style={styles.infoRow}>
                      <Text style={styles.infoKey}>Password</Text>
                      <Text style={styles.infoValue}>
                        {showAccountPassword
                          ? accountInfo.password || "-"
                          : accountInfo.password
                            ? "••••••••"
                            : "-"}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={[styles.smallActionBtn, styles.accentActionBtn]}
                    onPress={() => setShowAccountPassword((prev) => !prev)}
                  >
                    <Text style={styles.smallActionText}>
                      {showAccountPassword ? "Hide Password" : "Show Password"}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {drawerSection === "visit_lookup" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Visit Lookup</Text>
                  <Text style={styles.sectionHelperText}>Tap a row to highlight a visit summary.</Text>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderText, styles.tableDateCol]}>Date</Text>
                    <Text style={[styles.tableHeaderText, styles.tableSummaryCol]}>Summary</Text>
                  </View>
                  {VISIT_LOOKUP_ROWS.map((row, idx) => (
                    <TouchableOpacity
                      key={`${row.date}-${idx}`}
                      style={[styles.tableRow, selectedVisitRow === idx && styles.tableRowActive]}
                      onPress={() => setSelectedVisitRow(idx)}
                      activeOpacity={0.82}
                    >
                      <Text style={[styles.tableDateCol, styles.tableCell]}>{row.date}</Text>
                      <Text style={[styles.tableSummaryCol, styles.tableCell]}>{row.summary}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {drawerSection === "anomaly_lookup" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Anomaly Lookup</Text>
                  <Text style={styles.sectionHelperText}>Tap a row to inspect anomaly summary details.</Text>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderText, styles.tableDateCol]}>Date</Text>
                    <Text style={[styles.tableHeaderText, styles.tableSummaryCol]}>Summary</Text>
                  </View>
                  {ANOMALY_LOOKUP_ROWS.map((row, idx) => (
                    <TouchableOpacity
                      key={`${row.date}-${idx}`}
                      style={[styles.tableRow, selectedAnomalyRow === idx && styles.tableRowActive]}
                      onPress={() => setSelectedAnomalyRow(idx)}
                      activeOpacity={0.82}
                    >
                      <Text style={[styles.tableDateCol, styles.tableCell]}>{row.date}</Text>
                      <Text style={[styles.tableSummaryCol, styles.tableCell]}>{row.summary}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {drawerSection === "additional_features" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Additional Features</Text>
                  <View style={styles.featureCallout}>
                    <Text style={styles.graphExplanation}>
                      Set inactivity reminder. A notification/reminder is sent after the user-defined inactive duration.
                    </Text>
                  </View>
                  <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    value={activityTimerMins}
                    onChangeText={(v) => setActivityTimerMins(v.replace(/[^0-9]/g, ""))}
                    placeholder="Inactivity timer in minutes"
                    placeholderTextColor={PALETTE.teal}
                  />
                  <AnimatedButton
                    style={[styles.button, styles.accentPrimaryBtn]}
                    textStyle={styles.buttonText}
                    onPress={runInactivityReminder}
                    label="Set Activity Timer"
                  />
                </View>
              )}

              {drawerSection === "health_book" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Health Book</Text>
                  <Text style={styles.sectionHelperText}>Choose how you want to provide medical documents.</Text>
                  <View style={styles.row}>
                    <AnimatedButton
                      style={[styles.button, styles.halfButton, styles.accentPrimaryBtn]}
                      textStyle={styles.buttonText}
                      onPress={() => handleMedDocUpload("camera")}
                      label="Use Camera"
                    />
                    <AnimatedButton
                      style={[styles.button, styles.halfButton, styles.secondaryActionBtn]}
                      textStyle={styles.buttonText}
                      onPress={() => handleMedDocUpload("upload")}
                      label="Upload File"
                    />
                  </View>
                  {!!medDocMessage && <Text style={styles.successText}>{medDocMessage}</Text>}
                </View>
              )}

              {drawerSection === "share_profile" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Share Profile</Text>
                  <Text style={styles.sectionHelperText}>
                    Share your unique profile URL and private key with trusted caregivers/family so they can monitor vitals and reports.
                  </Text>
                  <View style={styles.shareCard}>
                    <Text style={styles.shareLabel}>Profile URL</Text>
                    <Text style={styles.shareValue}>{profileUrl}</Text>
                  </View>
                  <View style={styles.shareCard}>
                    <Text style={styles.shareLabel}>Private Key</Text>
                    <Text style={styles.shareValue}>{profilePrivateKey || "-"}</Text>
                  </View>
                </View>
              )}

              {drawerSection === "add_family_member" && (
                <View style={styles.dashboardCard}>
                  <Text style={styles.dashboardCardTitle}>Add Family Member</Text>
                  <Text style={styles.sectionHelperText}>
                    Add a trusted profile using URL and private key.
                  </Text>
                  <TextInput
                    style={styles.input}
                    value={familyProfileUrlInput}
                    onChangeText={setFamilyProfileUrlInput}
                    placeholder="Family profile URL"
                    placeholderTextColor={PALETTE.teal}
                  />
                  <TextInput
                    style={styles.input}
                    value={familyPrivateKeyInput}
                    onChangeText={setFamilyPrivateKeyInput}
                    placeholder="Family private key"
                    placeholderTextColor={PALETTE.teal}
                  />
                  <AnimatedButton
                    style={[styles.button, styles.accentPrimaryBtn]}
                    textStyle={styles.buttonText}
                    onPress={addFamilyMember}
                    label="Add Member"
                  />

                  {linkedFamilyMembers.map((m, idx) => (
                    <View key={`${m.profileUrl}-${idx}`} style={styles.memberRow}>
                      <Text style={styles.memberIndex}>Member {idx + 1}</Text>
                      <Text style={styles.memberText}>URL: {m.profileUrl}</Text>
                      <Text style={styles.memberText}>Key: {m.privateKey}</Text>
                    </View>
                  ))}
                </View>
              )}
            </ScrollView>
          </View>

          {showTour && (
            <View style={styles.tourOverlay}>
              <View style={styles.tourCard}>
                <Text style={styles.tourStepText}>
                  Step {tourStepIndex + 1} of {DASHBOARD_TOUR_STEPS.length}
                </Text>
                <Text style={styles.tourTitle}>{currentTourStep.title}</Text>
                <Text style={styles.tourDescription}>{currentTourStep.description}</Text>
                <View style={styles.tourActions}>
                  <TouchableOpacity style={styles.tourSkipBtn} onPress={skipTour}>
                    <Text style={styles.tourSkipText}>Skip</Text>
                  </TouchableOpacity>
                  <AnimatedButton
                    style={[styles.button, styles.tourNextBtn]}
                    textStyle={styles.buttonText}
                    onPress={nextTourStep}
                    label={tourStepIndex === DASHBOARD_TOUR_STEPS.length - 1 ? "Done" : "Next"}
                  />
                </View>
              </View>
            </View>
          )}
        </View>
      );
    }

    const selectedDays = clamp(parseInt(selectedDaysInput || "14", 10) || 14, 1, 60);
    const activeVital = VITALS_META.find((v) => v.key === activeVitalKey) || null;
    const chartSeries =
      vitalsHistory.length > 0 && activeVital
        ? vitalsHistory.slice(-selectedDays).map((d) => Number(d[activeVital.key]))
        : [];
    const trendMeta = buildTrendText(chartSeries);
    const currentVitals = vitalsHistory.length > 0 ? vitalsHistory[vitalsHistory.length - 1] : null;
    const firstDate = vitalsHistory.length > 0 ? vitalsHistory[Math.max(vitalsHistory.length - selectedDays, 0)].date : "--";
    const lastDate = vitalsHistory.length > 0 ? vitalsHistory[vitalsHistory.length - 1].date : "--";

    if (step === 5 && activeVital) {
      return (
        <ScrollView contentContainerStyle={styles.loginContainer}>
          <AuthBackdrop />
          <View style={styles.authPanel}>
            <Text style={styles.title}>{activeVital.label} Trend</Text>
            <Text style={styles.infoText}>
              Time window: {firstDate} to {lastDate} ({selectedDays} days)
            </Text>
            {chartSeries.length > 1 && <VitalTrendChart values={chartSeries} vitalKey={activeVital.key} />}
            <View style={styles.detailCard}>
              <View style={[styles.detailBlock, styles.detailBlockMeaning]}>
                <Text style={[styles.detailTitle, styles.detailTitleMeaning]}>What this vital means</Text>
                <Text style={styles.detailBodyText}>{activeVital.explanation}</Text>
              </View>
              <View style={[styles.detailBlock, styles.detailBlockTrend]}>
                <Text style={[styles.detailTitle, styles.detailTitleTrend]}>Observed trend</Text>
                <Text style={styles.detailBodyText}>
                  General trend is {trendMeta.direction}. Net change across {selectedDays} days is{" "}
                  {trendMeta.change.toFixed(1)}%.
                </Text>
              </View>
              <View style={[styles.detailBlock, styles.detailBlockCurrent]}>
                <Text style={[styles.detailTitle, styles.detailTitleCurrent]}>Current value</Text>
                <Text style={styles.detailCurrentValue}>
                  {currentVitals ? Number(currentVitals[activeVital.key]).toFixed(1) : "--"}
                  {activeVital.unit ? ` ${activeVital.unit}` : ""}
                </Text>
              </View>
            </View>
            <AnimatedButton
              style={[styles.button, styles.graphBackButton]}
              textStyle={[styles.buttonText, styles.graphBackButtonText]}
              onPress={() => setActiveVitalKey(null)}
              label="Back To Home"
            />
          </View>
        </ScrollView>
      );
    }

    return (
      <ScrollView contentContainerStyle={styles.loginContainer}>
        <AuthBackdrop />
        <View style={styles.authPanel}>
          <Text style={styles.title}>User Details (Step {step}/4)</Text>

        {step === 1 && (
          <View style={styles.section}>
            <TextInput
              placeholder="Name"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.name}
              onChangeText={(v) => updateForm("name", v)}
            />
            <TextInput
              placeholder="Gender"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.gender}
              onChangeText={(v) => updateForm("gender", v)}
            />
            <TextInput
              placeholder="Age"
              placeholderTextColor={PALETTE.teal}
              keyboardType="numeric"
              style={styles.input}
              value={form.age}
              onChangeText={(v) => updateForm("age", v)}
            />
          </View>
        )}

        {step === 2 && (
          <View style={styles.section}>
            <TextInput
              placeholder="Type of Work / Profession"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.workType}
              onChangeText={(v) => updateForm("workType", v)}
            />
            <TextInput
              placeholder="Work Start Time (e.g. 09:00)"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.workStart}
              onChangeText={(v) => updateForm("workStart", v)}
            />
            <TextInput
              placeholder="Work End Time (e.g. 18:00)"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.workEnd}
              onChangeText={(v) => updateForm("workEnd", v)}
            />


            <Text style={styles.label}>Fitness Level</Text>
            <View style={styles.row}>
              {["low", "medium", "high"].map((level) => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.chip,
                    form.fitnessLevel === level && styles.chipActive
                  ]}
                  onPress={() => updateForm("fitnessLevel", level)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      form.fitnessLevel === level && styles.chipTextActive
                    ]}
                  >
                    {level}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.label}>Do you go to gym?</Text>
              <Switch
                value={form.goesGym}
                onValueChange={(v) => updateForm("goesGym", v)}
              />
            </View>

            {form.goesGym && (
              <>
                <TextInput
                  placeholder="Gym Start Time"
                  placeholderTextColor={PALETTE.teal}
                  style={styles.input}
                  value={form.gymStart}
                  onChangeText={(v) => updateForm("gymStart", v)}
                />
                <TextInput
                  placeholder="Gym End Time"
                  placeholderTextColor={PALETTE.teal}
                  style={styles.input}
                  value={form.gymEnd}
                  onChangeText={(v) => updateForm("gymEnd", v)}
                />
                <TextInput
                  placeholder="Gym Min Duration (minutes)"
                  placeholderTextColor={PALETTE.teal}
                  keyboardType="numeric"
                  style={styles.input}
                  value={form.gymMinDuration}
                  onChangeText={(v) => updateForm("gymMinDuration", v)}
                />
                <TextInput
                  placeholder="Gym Max Duration (minutes)"
                  placeholderTextColor={PALETTE.teal}
                  keyboardType="numeric"
                  style={styles.input}
                  value={form.gymMaxDuration}
                  onChangeText={(v) => updateForm("gymMaxDuration", v)}
                />
              </>
            )}
          </View>
        )}

        {step === 3 && (
          <View style={styles.section}>
            <TextInput
              placeholder="Breakfast Window (e.g. 07:00 - 09:00)"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.breakfastWindow}
              onChangeText={(v) => updateForm("breakfastWindow", v)}
            />
            <TextInput
              placeholder="Lunch Window (e.g. 12:00 - 14:00)"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.lunchWindow}
              onChangeText={(v) => updateForm("lunchWindow", v)}
            />
            <TextInput
              placeholder="Dinner Window (e.g. 19:00 - 21:00)"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.dinnerWindow}
              onChangeText={(v) => updateForm("dinnerWindow", v)}
            />
            <TextInput
              placeholder="Snacking Probability (0 to 1)"
              placeholderTextColor={PALETTE.teal}
              keyboardType="numeric"
              style={styles.input}
              value={form.snackingProbability}
              onChangeText={(v) => updateForm("snackingProbability", v)}
            />
          </View>
        )}

        {step === 4 && (
          <View style={styles.section}>
            <TextInput
              placeholder="Country"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.country}
              onChangeText={(v) => updateForm("country", v)}
            />
            <TextInput
              placeholder="State"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.state}
              onChangeText={(v) => updateForm("state", v)}
            />
            <TextInput
              placeholder="City"
              placeholderTextColor={PALETTE.teal}
              style={styles.input}
              value={form.city}
              onChangeText={(v) => updateForm("city", v)}
            />
            {!!saveMessage && <Text style={styles.successText}>{saveMessage}</Text>}
          </View>
        )}
        {step <= 4 && (
          <View style={styles.navRow}>
            {step > 1 ? (
              <AnimatedButton
                style={[styles.button, styles.navButton]}
                textStyle={styles.buttonText}
                onPress={() => setStep(step - 1)}
                label="Previous"
              />
            ) : (
              <View style={styles.navButtonSpacer} />
            )}

            {step < 4 ? (
              <AnimatedButton
                style={[styles.button, styles.navButton]}
                textStyle={styles.buttonText}
                onPress={() => setStep(step + 1)}
                label="Next"
              />
            ) : (
              <AnimatedButton
                style={[styles.button, styles.navButton]}
                textStyle={styles.buttonText}
                onPress={saveProfile}
                label="Save Changes"
              />
            )}
          </View>
        )}
        </View>
      </ScrollView>
    );
  }

  if (loggedInUser) {
    return (
      <View style={styles.loginContainer}>
        <AuthBackdrop />
        <View style={styles.authPanel}>
          <Text style={styles.title}>Welcome, {loggedInUser.name}</Text>
          <Text style={styles.infoText}>You are now logged in.</Text>
          <AnimatedButton
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={resetToLogin}
            label="Logout"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.loginContainer}>
      <AuthBackdrop />
      <View style={styles.authPanel}>
        <Text style={styles.title}>{isRegistering ? "Create Account" : "Triksha Login"}</Text>
        {isRegistering ? (
          <>
            <TextInput
              placeholder="Email or Phone Number"
              placeholderTextColor="#CFC5FF"
              style={styles.input}
              value={registerContact}
              onChangeText={setRegisterContact}
              autoCapitalize="none"
            />
            <TextInput
              placeholder="Choose Username"
              placeholderTextColor="#CFC5FF"
              style={styles.input}
              value={registerUsername}
              onChangeText={setRegisterUsername}
              autoCapitalize="none"
            />
            <TextInput
              placeholder="Create Password"
              placeholderTextColor="#CFC5FF"
              secureTextEntry
              style={styles.input}
              value={registerPassword}
              onChangeText={setRegisterPassword}
            />
          </>
        ) : (
          <>
            <TextInput
              placeholder="Username"
              placeholderTextColor="#CFC5FF"
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#CFC5FF"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
          </>
        )}
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        <AnimatedButton
          style={styles.button}
          textStyle={styles.buttonText}
          onPress={isRegistering ? handleRegister : handleLogin}
          label={isRegistering ? "Register" : "Login"}
        />
        <TouchableOpacity onPress={() => {
          setError("");
          setIsRegistering((prev) => !prev);
        }} style={styles.replayBtn}>
          <Text style={styles.replayText}>
            {isRegistering ? "Back to Login" : "First time? Register"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onReplay} style={styles.replayBtn}>
          <Text style={styles.replayText}>Replay Intro</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function AnimatedSplashScreen() {
  const [showLogin, setShowLogin] = useState(false);

  const outlineX = useRef(new Animated.Value(-260)).current;
  const coreX = useRef(new Animated.Value(260)).current;
  const mergedScale = useRef(new Animated.Value(1)).current;

  const runIntro = () => {
    setShowLogin(false);
    outlineX.setValue(-260);
    coreX.setValue(260);
    mergedScale.setValue(1);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(outlineX, {
          toValue: 0,
          duration: 820,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true
        }),
        Animated.timing(coreX, {
          toValue: 0,
          duration: 820,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true
        })
      ]),
      Animated.sequence([
        Animated.timing(mergedScale, {
          toValue: 1.04,
          duration: 100,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true
        }),
        Animated.timing(mergedScale, {
          toValue: 1,
          duration: 100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true
        })
      ]),
      Animated.delay(700)
    ]).start(() => setShowLogin(true));
  };

  useEffect(() => {
    runIntro();
  }, []);

  if (showLogin) {
    return <LoginScreen onReplay={runIntro} />;
  }

  return (
    <View style={styles.splashContainer}>
      <View style={styles.whiteFrame}>
        <Animated.View style={[styles.logoWrap, { transform: [{ scale: mergedScale }] }]}>
          <Animated.View style={{ transform: [{ translateX: outlineX }] }}>
            <EyeLogo part="outline" />
          </Animated.View>
          <Animated.View
            style={[
              styles.absoluteCenter,
              {
                transform: [{ translateX: coreX }]
              }
            ]}
          >
            <EyeLogo part="core" />
          </Animated.View>
        </Animated.View>
      </View>

      <Text style={styles.brand}>TRIKSHA</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: PALETTE.cream
  },
  whiteFrame: {
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: PALETTE.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: PALETTE.teal
  },
  logoWrap: {
    width: 220,
    height: 270,
    alignItems: "center",
    justifyContent: "center"
  },
  absoluteCenter: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center"
  },
  brand: {
    marginTop: 16,
    fontSize: 38,
    letterSpacing: 2,
    fontWeight: "700",
    color: PALETTE.white
  },
  loginContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: "#120B2E",
    position: "relative",
    overflow: "hidden"
  },
  authBackdrop: {
    ...StyleSheet.absoluteFillObject
  },
  authOrb: {
    position: "absolute",
    borderRadius: 999
  },
  authOrbTop: {
    width: 280,
    height: 280,
    top: -70,
    right: -60,
    backgroundColor: "#A855F7"
  },
  authOrbMid: {
    width: 240,
    height: 240,
    top: 220,
    left: -70,
    backgroundColor: "#EC4899"
  },
  authOrbBottom: {
    width: 220,
    height: 220,
    bottom: -80,
    right: 30,
    backgroundColor: "#22D3EE"
  },
  authPanel: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    padding: 16,
    backgroundColor: "rgba(31,18,75,0.78)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 9
  },
  title: {
    fontSize: 31,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
    color: "#FFFFFF",
    letterSpacing: 0.5,
    textShadowColor: "rgba(168,85,247,0.45)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 7
  },
  input: {
    height: 54,
    borderWidth: 1.5,
    borderColor: "rgba(226,210,255,0.42)",
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 12,
    backgroundColor: "rgba(18,10,46,0.76)",
    color: PALETTE.white
  },
  button: {
    height: 58,
    borderRadius: 16,
    backgroundColor: "#8B5CF6",
    borderWidth: 1,
    borderColor: "rgba(238,225,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 12,
    elevation: 8
  },
  buttonAnimLayer: {
    flex: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonText: {
    color: PALETTE.white,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.4
  },
  replayBtn: {
    alignSelf: "center",
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: "rgba(168,85,247,0.22)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)"
  },
  replayText: {
    color: "#F3E8FF",
    fontWeight: "700"
  },
  section: {
    width: "100%",
    backgroundColor: "rgba(84,52,156,0.48)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.24)",
    borderRadius: 18,
    padding: 14
  },
  label: {
    marginBottom: 8,
    color: PALETTE.white,
    fontWeight: "600"
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
    flexWrap: "wrap"
  },
  chip: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: PALETTE.deepBlue
  },
  chipActive: {
    backgroundColor: PALETTE.mint,
    borderColor: PALETTE.white
  },
  chipText: {
    color: PALETTE.white,
    textTransform: "capitalize"
  },
  chipTextActive: {
    color: PALETTE.white
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  navButton: {
    flex: 0.48,
    minHeight: 58
  },
  navButtonSpacer: {
    flex: 0.48
  },
  errorText: {
    color: PALETTE.white,
    marginBottom: 8,
    fontWeight: "600"
  },
  infoText: {
    textAlign: "center",
    color: PALETTE.white,
    marginTop: 10
  },
  successText: {
    color: PALETTE.mint,
    fontWeight: "600",
    marginTop: 4
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: PALETTE.white,
    marginTop: 6,
    marginBottom: 10
  },
  vitalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: PALETTE.teal,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 10
  },
  vitalRowActive: {
    borderColor: PALETTE.white,
    backgroundColor: "rgba(146,144,195,0.22)"
  },
  vitalBar: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 18,
    marginBottom: 12,
    minHeight: 84,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.24)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5
  },
  vitalBarLayerPrimary: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.94
  },
  vitalBarLayerSecondary: {
    position: "absolute",
    right: -28,
    top: -22,
    width: "76%",
    height: "160%",
    borderRadius: 180,
    opacity: 0.34,
    transform: [{ rotate: "-16deg" }]
  },
  vitalBarContent: {
    minHeight: 84,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  vitalName: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16
  },
  vitalNameRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  vitalIconBubble: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    backgroundColor: "rgba(255,255,255,0.20)"
  },
  vitalIcon: {
    fontSize: 16
  },
  vitalValue: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 17,
    letterSpacing: 0.2,
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  vitalMetaCol: {
    alignItems: "flex-end"
  },
  vitalHint: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "700",
    color: "rgba(255,255,255,0.92)",
    letterSpacing: 0.5,
    textTransform: "uppercase"
  },
  chartWrap: {
    marginTop: 12,
    alignItems: "center",
    backgroundColor: PALETTE.deepBlue,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.14)",
    paddingVertical: 14,
    shadowColor: PALETTE.teal,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4
  },
  chartLabelRow: {
    width: "92%",
    marginTop: 4,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  chartLabelText: {
    color: PALETTE.text,
    fontSize: 12,
    fontWeight: "600"
  },
  graphTitle: {
    marginTop: 10,
    fontWeight: "700",
    color: PALETTE.white
  },
  graphExplanation: {
    marginTop: 6,
    color: PALETTE.white,
    lineHeight: 20
  },
  vitalsListWrap: {
    marginTop: 10,
    maxHeight: 440,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.92)",
    padding: 10
  },
  detailCard: {
    marginTop: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PALETTE.mint,
    backgroundColor: PALETTE.teal
  },
  detailBlock: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  },
  detailBlockMeaning: {
    backgroundColor: "rgba(146,144,195,0.22)",
    borderColor: "rgba(146,144,195,0.55)"
  },
  detailBlockTrend: {
    backgroundColor: "rgba(245,158,11,0.16)",
    borderColor: "rgba(245,158,11,0.48)"
  },
  detailBlockCurrent: {
    backgroundColor: "rgba(34,197,94,0.16)",
    borderColor: "rgba(34,197,94,0.48)"
  },
  detailTitle: {
    marginTop: 2,
    fontWeight: "700",
    color: PALETTE.white
  },
  detailTitleMeaning: {
    color: "#D8D7FF"
  },
  detailTitleTrend: {
    color: "#FDE68A"
  },
  detailTitleCurrent: {
    color: "#86EFAC"
  },
  detailBodyText: {
    marginTop: 6,
    color: PALETTE.white,
    lineHeight: 20
  },
  detailCurrentValue: {
    marginTop: 6,
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800"
  },
  graphBackButton: {
    marginTop: 12,
    backgroundColor: "#6366F1",
    borderWidth: 1,
    borderColor: "#A5B4FC",
    shadowColor: "#6366F1"
  },
  graphBackButtonText: {
    color: "#FFFFFF",
    letterSpacing: 0.6
  },
  homeGreetingText: {
    color: PALETTE.white,
    fontSize: 23,
    fontWeight: "800",
    marginBottom: 12
  },
  heroCard: {
    borderWidth: 1,
    borderColor: "rgba(24,18,43,0.12)",
    borderRadius: 14,
    padding: 12,
    backgroundColor: "rgba(99,89,133,0.10)",
    marginBottom: 10
  },
  heroSubText: {
    color: PALETTE.text,
    marginTop: -6
  },
  quickStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  quickStatChip: {
    width: "31%",
    borderWidth: 1,
    borderColor: "rgba(24,18,43,0.14)",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: PALETTE.deepBlue
  },
  quickStatLabel: {
    color: PALETTE.mint,
    fontWeight: "700",
    fontSize: 11
  },
  quickStatValue: {
    color: PALETTE.white,
    fontWeight: "800",
    marginTop: 2
  },
  shortcutRow: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between"
  },
  shortcutChip: {
    borderWidth: 1,
    borderColor: "rgba(24,18,43,0.16)",
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: PALETTE.deepBlue
  },
  shortcutText: {
    color: PALETTE.teal,
    fontWeight: "700"
  },
  sectionIntro: {
    marginTop: 2,
    marginBottom: 10,
    color: PALETTE.white,
    fontWeight: "700",
    fontSize: 13,
    opacity: 0.95
  },
  dashboardRoot: {
    flex: 1,
    backgroundColor: PALETTE.cream
  },
  dashboardTopBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: PALETTE.teal
  },
  menuBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.22)",
    marginRight: 10
  },
  menuBtnText: {
    color: PALETTE.white,
    fontSize: 20,
    fontWeight: "700"
  },
  dashboardTitle: {
    color: PALETTE.white,
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.4
  },
  dashboardBody: {
    flex: 1,
    flexDirection: "row"
  },
  dashboardScroll: {
    flex: 1
  },
  drawerPanel: {
    width: 270,
    backgroundColor: PALETTE.cream,
    borderRightWidth: 1,
    borderRightColor: "rgba(43,52,103,0.14)",
    padding: 12
  },
  drawerSearchInput: {
    borderWidth: 1,
    borderColor: "rgba(24,18,43,0.16)",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: PALETTE.deepBlue,
    color: PALETTE.white
  },
  drawerProfileWrap: {
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "rgba(146,144,195,0.22)"
  },
  avatarCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: PALETTE.teal,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: 8
  },
  avatarImage: {
    width: "100%",
    height: "100%"
  },
  avatarFallback: {
    color: PALETTE.white,
    fontSize: 30,
    fontWeight: "800"
  },
  drawerUsername: {
    color: PALETTE.white,
    fontWeight: "700",
    marginBottom: 8
  },
  drawerActionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: PALETTE.teal
  },
  drawerActionText: {
    color: PALETTE.white,
    fontWeight: "700",
    fontSize: 12
  },
  drawerItem: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 8,
    backgroundColor: PALETTE.deepBlue
  },
  drawerItemRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  drawerIcon: {
    marginRight: 8,
    fontSize: 15
  },
  drawerItemActive: {
    backgroundColor: PALETTE.mint,
    borderColor: PALETTE.white
  },
  drawerItemText: {
    color: PALETTE.white,
    fontWeight: "600"
  },
  drawerItemTextActive: {
    color: PALETTE.white
  },
  dashboardContent: {
    flexGrow: 1,
    padding: 12
  },
  dashboardCard: {
    backgroundColor: PALETTE.teal,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    padding: 12,
    shadowColor: PALETTE.deepBlue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3
  },
  dashboardCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8
  },
  dashboardCardTitle: {
    color: PALETTE.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8
  },
  sectionHelperText: {
    color: "rgba(255,255,255,0.88)",
    marginBottom: 10,
    lineHeight: 19
  },
  sectionPanel: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "rgba(7,15,43,0.28)"
  },
  smallActionBtn: {
    borderRadius: 10,
    backgroundColor: PALETTE.deepBlue,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    paddingVertical: 6,
    paddingHorizontal: 12
  },
  accentActionBtn: {
    alignSelf: "flex-start",
    marginTop: 10,
    backgroundColor: "#5B21B6",
    borderColor: "#A78BFA"
  },
  smallActionText: {
    color: PALETTE.white,
    fontWeight: "700",
    fontSize: 12
  },
  infoRow: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.12)",
    paddingVertical: 10
  },
  infoKey: {
    color: PALETTE.mint,
    fontWeight: "700",
    marginBottom: 3
  },
  infoValue: {
    color: PALETTE.white,
    fontWeight: "500"
  },
  infoEditInput: {
    backgroundColor: PALETTE.teal,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    borderRadius: 10,
    color: PALETTE.text,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  tableHeader: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.24)",
    borderRadius: 10,
    backgroundColor: "rgba(146,144,195,0.34)",
    padding: 10,
    marginBottom: 8
  },
  tableHeaderText: {
    color: PALETTE.white,
    fontWeight: "700"
  },
  tableDateCol: {
    width: 100
  },
  tableSummaryCol: {
    flex: 1
  },
  tableRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    backgroundColor: "rgba(7,15,43,0.2)"
  },
  tableRowActive: {
    backgroundColor: "rgba(146,144,195,0.45)",
    borderColor: "#C4B5FD"
  },
  tableCell: {
    color: PALETTE.text,
    fontSize: 13,
    lineHeight: 18
  },
  halfButton: {
    flex: 0.49
  },
  featureCallout: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(7,15,43,0.3)",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10
  },
  accentPrimaryBtn: {
    backgroundColor: "#6D28D9",
    borderColor: "#C4B5FD"
  },
  secondaryActionBtn: {
    backgroundColor: "#2563EB",
    borderColor: "#93C5FD"
  },
  shareCard: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    borderRadius: 12,
    padding: 10,
    marginTop: 8,
    backgroundColor: "rgba(7,15,43,0.3)"
  },
  shareLabel: {
    color: PALETTE.mint,
    fontWeight: "700"
  },
  shareValue: {
    color: PALETTE.white,
    fontWeight: "600"
  },
  memberRow: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
    backgroundColor: "rgba(146,144,195,0.22)"
  },
  memberIndex: {
    color: "#C4B5FD",
    fontWeight: "800",
    marginBottom: 4
  },
  memberText: {
    color: PALETTE.text,
    fontSize: 13
  },
  tourOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
    padding: 14
  },
  tourCard: {
    backgroundColor: PALETTE.teal,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PALETTE.mint,
    padding: 14
  },
  tourStepText: {
    color: PALETTE.mint,
    fontWeight: "700",
    fontSize: 12
  },
  tourTitle: {
    marginTop: 4,
    color: PALETTE.white,
    fontSize: 20,
    fontWeight: "800"
  },
  tourDescription: {
    marginTop: 6,
    color: PALETTE.white,
    lineHeight: 20
  },
  tourActions: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  tourSkipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12
  },
  tourSkipText: {
    color: PALETTE.white,
    fontWeight: "700"
  },
  tourNextBtn: {
    minWidth: 120
  }
});










