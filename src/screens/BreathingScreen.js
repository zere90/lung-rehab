import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, LayoutAnimation, UIManager, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { exercisesData } from '../data/exercisesData';
// ✅ All 5 images now embedded as base64 (no external URLs)
import { IMG_BOX, IMG_DEEP, IMG_PURSED, IMG_DIAPHRAGM, IMG_RESISTANCE } from '../data/exerciseImages';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const PRIMARY = '#1E88E5';
const DARK    = '#0D47A1';
const LIGHT   = '#E3F2FD';
const BG      = '#f6fbff';
const TEXT    = '#1f2d3d';

// ✅ All images use base64 — no external URLs
const EX_IMAGES = {
  box:        IMG_BOX,
  deep:       IMG_DEEP,
  pursed:     IMG_PURSED,
  diaphragm:  IMG_DIAPHRAGM,
  resistance: IMG_RESISTANCE,
};

const EX_STEPS = {
  box: {
    ru: ['Сядьте прямо, ноги на полу, руки на коленях.','Полностью выдохните весь воздух из лёгких.','Вдохните через нос, считая до 4.','Задержите дыхание, считая до 4.','Выдохните через рот, считая до 4.','Задержитесь без воздуха, считая до 4. Это один цикл.'],
    kz: ['Тік отырыңыз, аяқтар еденде, қолдар тізеде.','Өкпеден барлық ауаны толық шығарыңыз.','4-ке дейін санай отырып мұрын арқылы дем алыңыз.','4-ке дейін санай отырып демді ұстаңыз.','4-ке дейін санай отырып ауыз арқылы дем шығарыңыз.','4-ке дейін санай отырып дем алмаңыз. Бір цикл.'],
    en: ['Sit upright, feet flat on the floor, hands on knees.','Exhale completely, emptying your lungs.','Breathe in through your nose for a count of 4.','Hold your breath for a count of 4.','Exhale through your mouth for a count of 4.','Hold with empty lungs for a count of 4. That is one cycle.'],
  },
  deep: {
    ru: ['Лягте или сядьте удобно. Закройте глаза.','Положите руки на живот.','Полностью выдохните через рот, опустошив лёгкие.','Медленный глубокий вдох через нос (4 сек.) — сначала живот, затем грудь.','Задержите дыхание (2 сек.).','Медленный выдох через рот (6 сек.). Повторите 5–10 раз.'],
    kz: ['Жайлы жатыңыз немесе отырыңыз. Көзіңізді жұмыңыз.','Қолдарыңызды іш аймағына қойыңыз.','Ауыз арқылы толық дем шығарып өкпені босатыңыз.','Мұрын арқылы баяу терең дем алыңыз (4 сек.) — алдымен іш, содан кейін кеуде.','Демді ұстаңыз (2 сек.).','Ауыз арқылы баяу дем шығарыңыз (6 сек.). 5–10 рет қайталаңыз.'],
    en: ['Lie down or sit comfortably. Close your eyes.','Place both hands on your belly.','Exhale completely through your mouth.','Slowly breathe in through your nose (4 sec.) — fill belly first, then chest.','Hold your breath (2 sec.).','Slowly breathe out through your mouth (6 sec.). Repeat 5–10 times.'],
  },
  pursed: {
    ru: ['Расслабьте мышцы шеи и плечей.','Вдохните через нос (2 сек.), рот закрыт.','Сложите губы, как для свиста или задувания свечи.','Медленно выдыхайте через поджатые губы (4–6 сек.) — в 2 раза дольше, чем вдох.','Почувствуйте лёгкое сопротивление воздуха.','Повторяйте при одышке и во время нагрузки.'],
    kz: ['Мойын мен иық бұлшықеттерін босаңсытыңыз.','Мұрын арқылы дем алыңыз (2 сек.), ауыз жабық.','Ысқырғандай ерніңізді жиыңыз.','Жиылған ерін арқылы баяу дем шығарыңыз (4–6 сек.) — дем алудан 2 есе ұзақ.','Ауаның жеңіл кедергісін сезініңіз.','Ентігу кезінде және жүктеме кезінде қайталаңыз.'],
    en: ['Relax your neck and shoulder muscles.','Breathe in through your nose for 2 seconds, mouth closed.','Pucker your lips as if about to whistle or blow out a candle.','Breathe out slowly through pursed lips (4–6 sec.) — twice as long as inhale.','Feel the slight resistance of the air.','Repeat whenever you feel breathless or during activity.'],
  },
  diaphragm: {
    ru: ['Лягте на спину или сядьте с прямой спиной.','Положите одну руку на грудь, другую — на живот ниже рёберной дуги.','Медленно вдохните через нос (4 сек.) — живот поднимается, грудь почти не движется.','Задержите дыхание на 1 секунду.','Выдохните через слегка открытый рот (6 сек.) — живот медленно опускается.','Пауза 2 секунды. Повторите.'],
    kz: ['Арқаңызға жатыңыз немесе тік отырыңыз.','Бір қолыңызды кеудеге, екіншісін қабырға доғасынан төмен қарынға қойыңыз.','Мұрын арқылы баяу дем алыңыз (4 сек.) — іш көтерілуі, кеуде қозғалмауы керек.','Демді 1 секунд ұстаңыз.','Жартылай ашық ауыз арқылы дем шығарыңыз (6 сек.) — іш баяу түседі.','2 секунд үзіліс. Қайталаңыз.'],
    en: ['Lie on your back or sit with a straight back.','Place one hand on your chest, the other on your belly below your ribs.','Slowly breathe in through your nose (4 sec.) — belly rises, chest barely moves.','Hold for 1 second.','Exhale through slightly parted lips (6 sec.) — belly slowly falls.','Pause 2 seconds. Repeat.'],
  },
  resistance: {
    ru: ['⚠️ Только после консультации с врачом.','Сядьте прямо. Возьмите тонкую трубочку (Ø 3–5 мм) или специальный тренажёр.','Глубокий вдох через нос (3 сек.).','Задержите дыхание на 2 секунды.','Выдохните через трубочку очень медленно (8 сек.) — создавайте сопротивление.','Пауза 2 сек. При головокружении — немедленно прекратите.'],
    kz: ['⚠️ Тек дәрігермен кеңескеннен кейін.','Тік отырыңыз. Жұқа сабақша (Ø 3–5 мм) немесе арнайы тренажёр алыңыз.','Мұрын арқылы терең дем алыңыз (3 сек.).','Демді 2 секунд ұстаңыз.','Сабақша арқылы өте баяу дем шығарыңыз (8 сек.) — кедергі жасаңыз.','2 сек. үзіліс. Бас айналса — бірден тоқтаңыз.'],
    en: ['⚠️ Only after consulting your doctor.','Sit upright. Use a thin straw (Ø 3–5 mm) or a respiratory trainer device.','Take a deep breath in through your nose (3 sec.).','Hold your breath for 2 seconds.','Exhale very slowly through the straw (8 sec.) — create resistance.','Pause 2 sec. Stop immediately if you feel dizzy.'],
  },
};

const DIFF = {
  easy:   { bgColor: '#E8F5E9', textColor: '#2E7D32', ru: 'Лёгкий', kz: 'Оңай',  en: 'Easy'   },
  medium: { bgColor: '#FFF8E1', textColor: '#F57F17', ru: 'Средний', kz: 'Орта',  en: 'Medium' },
  hard:   { bgColor: '#FFEBEE', textColor: '#C62828', ru: 'Сложный', kz: 'Қиын',  en: 'Hard'   },
};

const PHASE_COLORS = { inhale: '#48BB78', hold: '#F6AD55', exhale: PRIMARY, pause: '#CBD5E0' };

// ✅ All 3 languages defined for labels
const LABELS = {
  ru: { goal: 'Цели на сегодня', completedOf: 'из', exWord: 'упражнений', sessLabel: 'Сессий сегодня', minLabel: 'Минут всего', start: 'Начать', stepsTitle: 'Как выполнять', phasesTitle: 'Схема дыхания', disclaimer: 'Упражнения выполняйте по назначению врача. При ухудшении — остановитесь.', phases: { inhale: 'Вдох', hold: 'Задержка', exhale: 'Выдох', pause: 'Пауза' } },
  kz: { goal: 'Бүгінгі мақсаттар', completedOf: '/', exWord: 'жаттығу', sessLabel: 'Бүгін сеанс', minLabel: 'Барлық минут', start: 'Бастау', stepsTitle: 'Қалай орындауға', phasesTitle: 'Тыныс алу үлгісі', disclaimer: 'Жаттығуларды дәрігер тағайымдауы бойынша орындаңыз.', phases: { inhale: 'Дем алу', hold: 'Ұстау', exhale: 'Дем шығару', pause: 'Үзіліс' } },
  en: { goal: "Today's Goals", completedOf: 'of', exWord: 'exercises done', sessLabel: "Today's sessions", minLabel: 'Total minutes', start: 'Start', stepsTitle: 'How to perform', phasesTitle: 'Breathing pattern', disclaimer: 'Perform exercises as directed by your doctor. Stop if you feel unwell.', phases: { inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale', pause: 'Pause' } },
};

export default function BreathingScreen() {
  const { language, sessions, totalMinutes } = useApp();
  const navigation = useNavigation();
  const lang = language || 'ru';
  const L = LABELS[lang] || LABELS.ru;
  const [expandedId, setExpandedId] = useState(null);

  const todayStr = new Date().toDateString();
  const todaySessions = sessions.filter(s => new Date(s.date).toDateString() === todayStr);
  const completedTodayIds = [...new Set(todaySessions.map(s => s.exerciseId))];
  const completedToday = completedTodayIds.length;
  const totalExercises = exercisesData.length;
  const progress = totalExercises > 0 ? Math.round((completedToday / totalExercises) * 100) : 0;

  // ✅ FIXED: properly supports all 3 languages
  function getName(ex) {
    return lang === 'kz' ? ex.nameKz : lang === 'en' ? (ex.nameEn || ex.nameRu) : ex.nameRu;
  }
  function getDesc(ex) {
    return lang === 'kz' ? ex.descKz : lang === 'en' ? (ex.descEn || ex.descRu) : ex.descRu;
  }
  function getSteps(id) {
    const s = EX_STEPS[id];
    if (!s) return [];
    return s[lang] || s.ru;
  }

  function toggle(id) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(prev => (prev === id ? null : id));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Today's Goals */}
      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>{L.goal}</Text>
        <View style={styles.goalRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.goalCount}>
              {completedToday} {L.completedOf} {totalExercises} {L.exWord}
            </Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${progress}%` }]} />
            </View>
          </View>
          <Text style={styles.goalPct}>{progress}%</Text>
        </View>
        <View style={styles.goalStats}>
          <View style={styles.goalStat}>
            <Text style={styles.goalStatNum}>{todaySessions.length}</Text>
            <Text style={styles.goalStatLabel}>{L.sessLabel}</Text>
          </View>
          <View style={styles.goalDivider} />
          <View style={styles.goalStat}>
            <Text style={styles.goalStatNum}>{totalMinutes}</Text>
            <Text style={styles.goalStatLabel}>{L.minLabel}</Text>
          </View>
        </View>
        {completedTodayIds.map(id => {
          const ex = exercisesData.find(e => e.id === id);
          return ex ? (
            <View key={id} style={styles.doneChip}>
              <Text style={styles.doneChipText}>✓ {getName(ex)}</Text>
            </View>
          ) : null;
        })}
      </View>

      {/* Exercise cards */}
      {exercisesData.map(ex => {
        const diff = DIFF[ex.difficulty] || DIFF.easy;
        const isExpanded = expandedId === ex.id;
        const isDoneToday = completedTodayIds.includes(ex.id);
        const imgSrc = EX_IMAGES[ex.id];

        return (
          <View key={ex.id} style={[styles.exCard, isDoneToday && styles.exCardDone]}>
            {isDoneToday && (
              <View style={styles.doneBadge}><Text style={styles.doneBadgeText}>✓</Text></View>
            )}

            <TouchableOpacity style={styles.exHeader} onPress={() => toggle(ex.id)} activeOpacity={0.8}>
              <View style={{ flex: 1 }}>
                <Text style={styles.exTitle}>{getName(ex)}</Text>
                <Text style={styles.exDesc}>{getDesc(ex)}</Text>
                <View style={styles.exMeta}>
                  <Text style={styles.exDur}>⏱ {ex.duration} {L.phases ? (lang === 'en' ? 'min' : 'мин') : 'мин'}</Text>
                  <View style={[styles.diffBadge, { backgroundColor: diff.bgColor }]}>
                    <Text style={[styles.diffText, { color: diff.textColor }]}>{diff[lang] || diff.ru}</Text>
                  </View>
                </View>
              </View>
              <Ionicons name={isExpanded ? 'chevron-up-outline' : 'chevron-down-outline'} size={20} color="#7A8FA6" />
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.exDetails}>
                {/* ✅ Embedded image */}
                {imgSrc ? (
                  <Image
                    source={{ uri: imgSrc }}
                    style={styles.exImage}
                    resizeMode="contain"
                  />
                ) : null}

                {/* Steps */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>📋 {L.stepsTitle}</Text>
                  {getSteps(ex.id).map((step, i) => (
                    <View key={i} style={styles.stepRow}>
                      <View style={styles.stepNum}>
                        <Text style={styles.stepNumText}>{i + 1}</Text>
                      </View>
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  ))}
                </View>

                {/* Phase diagram */}
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>🔄 {L.phasesTitle}</Text>
                  <View style={styles.phaseRow}>
                    {ex.phases.map((ph, i) => (
                      <View key={i} style={styles.phaseItem}>
                        <View style={[styles.phaseCircle, { backgroundColor: PHASE_COLORS[ph.phaseKey] || '#CBD5E0' }]}>
                          <Text style={styles.phaseSec}>{ph.seconds}</Text>
                        </View>
                        <Text style={styles.phaseLabel}>{L.phases[ph.phaseKey] || ph.phaseKey}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            )}

            <TouchableOpacity
              style={styles.startBtn}
              onPress={() => navigation.navigate('BreathingSession', { exercise: ex })}
            >
              <Ionicons name="play" size={14} color="#fff" />
              <Text style={styles.startBtnText}>{L.start}</Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <Text style={styles.disclaimer}>{L.disclaimer}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  content: { padding: 16, paddingBottom: 80, paddingTop: 60 },

  goalCard: { backgroundColor: PRIMARY, borderRadius: 20, padding: 18, marginBottom: 16 },
  goalTitle: { fontSize: 14, color: 'rgba(255,255,255,.85)', fontWeight: '600', marginBottom: 10 },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  goalCount: { fontSize: 13, color: 'rgba(255,255,255,.8)', marginBottom: 6 },
  barBg: { height: 8, backgroundColor: 'rgba(255,255,255,.25)', borderRadius: 4, overflow: 'hidden' },
  barFill: { height: 8, backgroundColor: '#fff', borderRadius: 4 },
  goalPct: { fontSize: 28, fontWeight: '900', color: '#fff', width: 60, textAlign: 'right' },
  goalStats: { flexDirection: 'row', alignItems: 'center', marginTop: 14, backgroundColor: 'rgba(255,255,255,.15)', borderRadius: 12, padding: 10 },
  goalStat: { flex: 1, alignItems: 'center' },
  goalStatNum: { fontSize: 20, fontWeight: '800', color: '#fff' },
  goalStatLabel: { fontSize: 11, color: 'rgba(255,255,255,.75)', marginTop: 2, textAlign: 'center' },
  goalDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,.3)' },
  doneChip: { backgroundColor: 'rgba(255,255,255,.2)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, marginTop: 8, alignSelf: 'flex-start' },
  doneChipText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  exCard: { backgroundColor: '#fff', borderRadius: 18, marginBottom: 12, overflow: 'hidden', shadowColor: PRIMARY, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3, borderWidth: 1, borderColor: LIGHT },
  exCardDone: { borderColor: '#4CAF50', borderWidth: 1.5 },
  doneBadge: { position: 'absolute', top: 10, right: 10, width: 24, height: 24, borderRadius: 12, backgroundColor: '#4CAF50', alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  doneBadgeText: { color: '#fff', fontSize: 12, fontWeight: '800' },

  exHeader: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  exTitle: { fontSize: 15, fontWeight: '700', color: TEXT },
  exDesc: { fontSize: 12, color: '#7A8FA6', marginTop: 3, lineHeight: 16 },
  exMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  exDur: { fontSize: 12, color: '#7A8FA6' },
  diffBadge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  diffText: { fontSize: 11, fontWeight: '700' },

  exDetails: { borderTopWidth: 1, borderTopColor: LIGHT },
  exImage: { width: '100%', height: 200, backgroundColor: '#f8f8f8' },

  section: { padding: 16, paddingBottom: 8 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: TEXT, marginBottom: 10 },
  stepRow: { flexDirection: 'row', gap: 10, marginBottom: 8, alignItems: 'flex-start' },
  stepNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: LIGHT, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  stepNumText: { fontSize: 12, fontWeight: '800', color: PRIMARY },
  stepText: { fontSize: 13, color: '#3D4F61', flex: 1, lineHeight: 19 },

  phaseRow: { flexDirection: 'row', gap: 6 },
  phaseItem: { flex: 1, alignItems: 'center', gap: 4 },
  phaseCircle: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  phaseSec: { fontSize: 15, fontWeight: '900', color: '#fff' },
  phaseLabel: { fontSize: 9, fontWeight: '600', color: '#7A8FA6', textAlign: 'center' },

  startBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, margin: 12, marginTop: 8, backgroundColor: PRIMARY, borderRadius: 14, paddingVertical: 12 },
  startBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },

  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', marginTop: 8, lineHeight: 16 },
});