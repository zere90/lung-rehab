import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';

const PRIMARY = '#1E88E5';
const DARK    = '#0D47A1';
const LIGHT   = '#E3F2FD';
const BG      = '#f6fbff';
const TEXT    = '#1f2d3d';

// ✅ Quick action grid items (4 per row with 2 rows = 8 tiles)
const QUICK_GRID = [
  { key: 'breathing',    screen: 'Breathing',    icon: '🌬️', color: '#E3F2FD', border: '#90CAF9',  tkLabel: 'breathingExercises',  tkDesc: 'breathingExercisesDesc'  },
  { key: 'education',    screen: 'Education',    icon: '📚', color: '#F3E5F5', border: '#CE93D8',  tkLabel: 'educationSection',    tkDesc: 'educationSectionDesc'    },
  { key: 'plan',         screen: 'Plan',         icon: '📅', color: '#FFF8E1', border: '#FFE082',  tkLabel: 'rehabPlan',           tkDesc: 'rehabPlanDesc'           },
  { key: 'diary',        screen: 'Diary',        icon: '📋', color: '#E8F5E9', border: '#A5D6A7',  tkLabel: 'symptomsTracker',     tkDesc: 'symptomsTrackerDesc'     },
  { key: 'diet',         screen: 'Diet',         icon: '🥗', color: '#F1F8E9', border: '#C5E1A5',  tkLabel: 'dietSection',         tkDesc: 'dietSectionDesc'         },
  { key: 'psych',        screen: 'PsychSupport', icon: '🧠', color: '#FCE4EC', border: '#F48FB1',  tkLabel: 'psychSection',        tkDesc: 'psychSectionDesc'        },
  { key: 'tests',        screen: 'Tests',        icon: '📝', color: '#E8EAF6', border: '#9FA8DA',  tkLabel: 'testsSection',        tkDesc: 'testsSectionDesc'        },
  { key: 'about',        screen: 'About',        icon: 'ℹ️', color: '#E1F5FE', border: '#80DEEA',  tkLabel: 'aboutSection',        tkDesc: 'aboutSectionDesc'        },
];

export default function HomeScreen() {
  const { language, totalSessions, totalMinutes, streakDays, getWeeklyProgress, switchLanguage, t } = useApp();
  const navigation = useNavigation();
  const lang = language || 'ru';
  const progress = getWeeklyProgress();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Language switcher */}
      <View style={styles.langRow}>
        {['ru', 'kz', 'en'].map(l => (
          <TouchableOpacity
            key={l}
            style={[styles.langBtn, lang === l && styles.langBtnActive]}
            onPress={() => switchLanguage(l)}
          >
            <Text style={[styles.langBtnText, lang === l && styles.langBtnTextActive]}>{l.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🫁</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>{t('greeting')}</Text>
          <Text style={styles.heroSub}>{t('programSub')}</Text>
        </View>
      </View>

      {/* Progress card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t('weeklyProgress')}</Text>
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.barPct}>{progress}%</Text>
        <View style={styles.statsRow}>
          {[
            { val: totalSessions, label: t('sessions')   },
            { val: totalMinutes,  label: t('minutes')    },
            { val: streakDays,    label: t('streakDays') },
          ].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statNum}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick actions — 4-column grid */}
      <Text style={styles.sectionTitle}>{t('quickActions')}</Text>
      <View style={styles.grid}>
        {QUICK_GRID.map(q => (
          <TouchableOpacity
            key={q.key}
            style={[styles.tile, { backgroundColor: q.color, borderColor: q.border }]}
            onPress={() => navigation.navigate(q.screen)}
            activeOpacity={0.78}
          >
            <View style={[styles.tileIconBox, { backgroundColor: q.border + '66' }]}>
              <Text style={styles.tileIcon}>{q.icon}</Text>
            </View>
            <Text style={styles.tileName} numberOfLines={2}>{t(q.tkLabel)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.disclaimer}>{t('disclaimer')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  content: { padding: 16, paddingBottom: 80, paddingTop: 60 }, // paddingTop for hamburger

  langRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  langBtn: { flex: 1, paddingVertical: 9, borderRadius: 20, borderWidth: 2, borderColor: LIGHT, backgroundColor: '#fff', alignItems: 'center' },
  langBtnActive: { backgroundColor: PRIMARY, borderColor: PRIMARY },
  langBtnText: { fontWeight: '700', fontSize: 13, color: '#7A8FA6' },
  langBtnTextActive: { color: '#fff' },

  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: PRIMARY, borderRadius: 20, padding: 18, marginBottom: 14 },
  heroEmoji: { fontSize: 40 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#fff' },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,.8)', marginTop: 3, lineHeight: 17 },

  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 16, shadowColor: PRIMARY, shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: TEXT, marginBottom: 10 },
  barBg: { height: 10, backgroundColor: LIGHT, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: PRIMARY, borderRadius: 5 },
  barPct: { fontSize: 13, color: PRIMARY, fontWeight: '700', marginTop: 6, textAlign: 'right' },
  statsRow: { flexDirection: 'row', marginTop: 14, gap: 8 },
  statItem: { flex: 1, backgroundColor: LIGHT, borderRadius: 12, padding: 12, alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '800', color: PRIMARY },
  statLabel: { fontSize: 11, color: DARK, marginTop: 2, textAlign: 'center' },

  sectionTitle: { fontSize: 16, fontWeight: '800', color: TEXT, marginBottom: 12, marginTop: 4 },

  // ✅ Grid layout matching reference image (4 columns)
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  tile: {
    width: '22.5%',
    aspectRatio: 0.9,
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tileIconBox: {
    width: 40, height: 40, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  tileIcon: { fontSize: 20 },
  tileName: { fontSize: 10, fontWeight: '700', color: TEXT, textAlign: 'center', lineHeight: 13 },

  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', marginTop: 16, marginBottom: 10, lineHeight: 16 },
});