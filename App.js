import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal,
  Animated, SafeAreaView,
} from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AppProvider, useApp } from './src/context/AppContext';
import ProfileScreen from './src/screens/ProfileScreen';
import HomeScreen from './src/screens/HomeScreen';
import BreathingScreen from './src/screens/BreathingScreen';
import BreathingSessionScreen from './src/screens/BreathingSessionScreen';
import DiaryScreen from './src/screens/DiaryScreen';
import PlanScreen from './src/screens/PlanScreen';
import EducationScreen from './src/screens/EducationScreen';
import LessonScreen from './src/screens/LessonScreen';
import TestsScreen from './src/screens/TestsScreen';
import PsychScreen from './src/screens/PsychScreen';
import DietScreen from './src/screens/DietScreen';
import AboutScreen from './src/screens/AboutScreen';

export const navigationRef = createNavigationContainerRef();
const Stack = createStackNavigator();
const PRIMARY = '#1E88E5';

// ─── Sub-navigators (keep screen history intact) ──────────────────────────
function BreathingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BreathingList" component={BreathingScreen} />
      <Stack.Screen name="BreathingSession" component={BreathingSessionScreen} />
    </Stack.Navigator>
  );
}
function EducationStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EducationList" component={EducationScreen} />
      <Stack.Screen name="Lesson" component={LessonScreen} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Home">
      <Stack.Screen name="Home"         component={HomeScreen} />
      <Stack.Screen name="Breathing"    component={BreathingStack} />
      <Stack.Screen name="Education"    component={EducationStack} />
      <Stack.Screen name="Plan"         component={PlanScreen} />
      <Stack.Screen name="Diary"        component={DiaryScreen} />
      <Stack.Screen name="Diet"         component={DietScreen} />
      <Stack.Screen name="PsychSupport" component={PsychScreen} />
      <Stack.Screen name="Tests"        component={TestsScreen} />
      <Stack.Screen name="About"        component={AboutScreen} />
    </Stack.Navigator>
  );
}

// ─── Drawer items ──────────────────────────────────────────────────────────
const DRAWER_ITEMS = [
  { screen: 'Home',         icon: 'home-outline',              key: 'home'         },
  { screen: 'Breathing',    icon: 'fitness-outline',           key: 'breathing'    },
  { screen: 'Education',    icon: 'school-outline',            key: 'lectures'     },
  { screen: 'Plan',         icon: 'calendar-outline',          key: 'plan'         },
  { screen: 'Diary',        icon: 'journal-outline',           key: 'diary'        },
  { screen: 'Diet',         icon: 'nutrition-outline',         key: 'diet'         },
  { screen: 'PsychSupport', icon: 'heart-outline',             key: 'psychSupport' },
  { screen: 'Tests',        icon: 'clipboard-outline',         key: 'tests'        },
  { screen: 'About',        icon: 'information-circle-outline',key: 'about'        },
];

// ─── Drawer Panel ──────────────────────────────────────────────────────────
function DrawerPanel({ visible, onClose, userProfile }) {
  const { t, language, switchLanguage } = useApp();
  const slideX = useRef(new Animated.Value(-300)).current;
  const fadeA  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideX, { toValue: visible ? 0 : -300, duration: 260, useNativeDriver: true }),
      Animated.timing(fadeA,  { toValue: visible ? 0.5 : 0,  duration: 260, useNativeDriver: true }),
    ]).start();
  }, [visible]);

  const goTo = (screen) => {
    onClose();
    setTimeout(() => {
      if (navigationRef.isReady()) navigationRef.navigate(screen);
    }, 280);
  };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={s.drawerWrap}>
        <Animated.View style={[s.backdrop, { opacity: fadeA }]}>
          <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />
        </Animated.View>

        <Animated.View style={[s.panel, { transform: [{ translateX: slideX }] }]}>
          <SafeAreaView style={{ flex: 1 }}>
            {/* Header */}
            <View style={s.panelHeader}>
              <View style={s.panelAvatar}><Text style={{ fontSize: 26 }}>🫁</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={s.panelName} numberOfLines={1}>
                  {userProfile ? `${userProfile.name} ${userProfile.surname}` : ''}
                </Text>
                <Text style={s.panelSub}>
                  {language === 'ru' ? 'Реабилитация лёгких' :
                   language === 'kz' ? 'Өкпені оңалту' : 'Lung Rehab'}
                </Text>
              </View>
              <TouchableOpacity onPress={onClose} style={s.panelClose}>
                <Ionicons name="close" size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Language switcher */}
            <View style={s.langRow}>
              {['ru', 'kz', 'en'].map(l => (
                <TouchableOpacity
                  key={l}
                  style={[s.langBtn, language === l && s.langBtnActive]}
                  onPress={() => switchLanguage(l)}
                >
                  <Text style={[s.langBtnTxt, language === l && s.langBtnTxtActive]}>
                    {l.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Nav items */}
            <View style={{ flex: 1 }}>
              {DRAWER_ITEMS.map(item => (
                <TouchableOpacity
                  key={item.screen}
                  style={s.navItem}
                  onPress={() => goTo(item.screen)}
                  activeOpacity={0.7}
                >
                  <View style={s.navIcon}>
                    <Ionicons name={item.icon} size={20} color={PRIMARY} />
                  </View>
                  <Text style={s.navLabel}>{t(item.key)}</Text>
                  <Ionicons name="chevron-forward" size={15} color="#C8D6E0" />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.panelFooter}>
              {language === 'ru' ? 'Образовательное приложение. Не заменяет медицинскую помощь.' :
               language === 'kz' ? 'Білім беру қосымшасы. Медициналық көмекті алмастырмайды.' :
               'Educational app. Does not replace medical care.'}
            </Text>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────
function AppShell({ userProfile }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { language } = useApp();

  const headerTitle = language === 'ru' ? 'Реабилитация лёгких'
    : language === 'kz' ? 'Өкпені оңалту'
    : 'Lung Rehabilitation';

  return (
    <View style={{ flex: 1 }}>
      {/* ✅ Fixed header bar — hamburger inside header, not floating */}
      <SafeAreaView style={s.appHeader}>
        <TouchableOpacity onPress={() => setDrawerOpen(true)} style={s.headerBurger} activeOpacity={0.8}>
          <View style={s.burgerLine} />
          <View style={[s.burgerLine, { width: 14 }]} />
          <View style={s.burgerLine} />
        </TouchableOpacity>
        <Text style={s.headerTitle} numberOfLines={1}>{headerTitle}</Text>
        <View style={{ width: 46 }} />
      </SafeAreaView>

      <NavigationContainer ref={navigationRef}>
        <MainStack />
      </NavigationContainer>

      <DrawerPanel
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        userProfile={userProfile}
      />
    </View>
  );
}

function Root() {
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('userProfile').then(data => {
      if (data) setUserProfile(JSON.parse(data));
      setProfileLoaded(true);
    });
  }, []);

  if (!profileLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: '#f6fbff', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 48 }}>🏥</Text>
      </View>
    );
  }

  if (!userProfile) {
    return <ProfileScreen onComplete={p => setUserProfile(p)} />;
  }

  return (
    <AppProvider initialLanguage={userProfile.language || 'ru'}>
      <AppShell userProfile={userProfile} />
    </AppProvider>
  );
}

export default function App() { return <Root />; }

// ─── Styles ────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  appHeader: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: PRIMARY, paddingHorizontal: 12, paddingBottom: 10,
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 4,
  },
  headerBurger: {
    width: 42, height: 42, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center', alignItems: 'center', gap: 5,
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '700', color: '#fff' },
  burgerLine: { width: 18, height: 2, backgroundColor: '#fff', borderRadius: 2 },

  drawerWrap: { flex: 1, flexDirection: 'row' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: '#000' },
  panel: {
    width: 280, backgroundColor: '#fff', elevation: 16,
    shadowColor: '#000', shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.18, shadowRadius: 12,
  },

  panelHeader: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: PRIMARY, padding: 20, paddingTop: 24, gap: 12,
  },
  panelAvatar: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  panelName: { fontSize: 14, fontWeight: '700', color: '#fff' },
  panelSub: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  panelClose: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center',
  },

  langRow: {
    flexDirection: 'row', gap: 6, padding: 12, paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#EEF4F8',
  },
  langBtn: {
    flex: 1, paddingVertical: 7, borderRadius: 16,
    borderWidth: 1.5, borderColor: '#D0E8FB', alignItems: 'center',
  },
  langBtnActive: { backgroundColor: PRIMARY, borderColor: PRIMARY },
  langBtnTxt: { fontSize: 12, fontWeight: '700', color: '#7A8FA6' },
  langBtnTxtActive: { color: '#fff' },

  navItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12, gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#EEF4F8',
  },
  navIcon: {
    width: 34, height: 34, borderRadius: 9,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center', alignItems: 'center',
  },
  navLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: '#1f2d3d' },

  panelFooter: {
    fontSize: 10, color: '#A0AEB8',
    textAlign: 'center', paddingHorizontal: 16, paddingBottom: 20, lineHeight: 15,
  },
});