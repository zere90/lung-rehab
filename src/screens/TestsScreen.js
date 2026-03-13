import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  SafeAreaView, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useApp } from '../context/AppContext';
import { Card, COLORS, Disclaimer } from '../components/SharedComponents';
import { qlqC30, qlqLC13 } from '../data/testsData';

const SCALE_4 = [1, 2, 3, 4];
const SCALE_7 = [1, 2, 3, 4, 5, 6, 7];

// ✅ FIXED: added 'en' key
const LABELS_4 = {
  ru: { 1: 'Совсем нет', 2: 'Немного', 3: 'Довольно сильно', 4: 'Очень сильно' },
  kz: { 1: 'Мүлдем жоқ', 2: 'Аздап', 3: 'Айтарлықтай', 4: 'Өте күшті' },
  en: { 1: 'Not at all', 2: 'A little', 3: 'Quite a bit', 4: 'Very much' },
};

export default function TestsScreen() {
  const { t, language } = useApp();
  const lang = language || 'ru';

  const [activeTest, setActiveTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [savedResults, setSavedResults] = useState([]);

  React.useEffect(() => { loadResults(); }, []);

  const loadResults = async () => {
    try {
      const raw = await AsyncStorage.getItem('testResults');
      if (raw) setSavedResults(JSON.parse(raw));
    } catch {}
  };

  const startTest = (testId) => {
    setActiveTest(testId);
    setAnswers({});
    setCurrentQ(0);
    setShowResult(false);
  };
  const closeTest = () => { setActiveTest(null); setShowResult(false); };

  const testData = activeTest === 'c30' ? qlqC30 : qlqLC13;
  const questions = testData?.questions || [];
  const question = questions[currentQ];

  const handleAnswer = (qId, value) => {
    const newAnswers = { ...answers, [qId]: value };
    setAnswers(newAnswers);
    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ(q => q + 1), 300);
    } else {
      finishTest(newAnswers);
    }
  };

  const finishTest = async (finalAnswers) => {
    const result = {
      testId: testData.id,
      date: new Date().toISOString(),
      answers: finalAnswers,
      score: computeScore(finalAnswers),
    };
    const updated = [result, ...savedResults].slice(0, 20);
    setSavedResults(updated);
    await AsyncStorage.setItem('testResults', JSON.stringify(updated));
    setShowResult(true);
  };

  const computeScore = (ans) => {
    const vals = Object.values(ans);
    if (!vals.length) return 0;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    const maxVal = testData.id === 'qlq_c30'
      ? (questions.filter(q => q.type === '1-7').length > 0 ? 5.5 : 4)
      : 4;
    return Math.round(((avg - 1) / (maxVal - 1)) * 100);
  };

  const getScoreColor = (score) => {
    if (score <= 30) return '#48BB78';
    if (score <= 60) return '#F6AD55';
    return '#FC8181';
  };

  // ✅ FIXED: proper locale for EN
  const formatDate = (iso) => {
    const d = new Date(iso);
    const locale = lang === 'ru' ? 'ru-RU' : lang === 'kz' ? 'kk-KZ' : 'en-GB';
    return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // ✅ FIXED: uses all 3 languages
  const getTestName = (testId) => {
    if (testId === 'qlq_c30') {
      return lang === 'kz' ? qlqC30.nameKz : lang === 'en' ? (qlqC30.nameEn || qlqC30.nameRu) : qlqC30.nameRu;
    }
    return lang === 'kz' ? qlqLC13.nameKz : lang === 'en' ? (qlqLC13.nameEn || qlqLC13.nameRu) : qlqLC13.nameRu;
  };

  const getQuestionText = (q) => {
    if (!q) return '';
    return lang === 'kz' ? q.kz : lang === 'en' ? (q.en || q.ru) : q.ru;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* ✅ FIXED: uses t() instead of hardcoded strings */}
        <View style={styles.header}>
          <Text style={styles.title}>{t('testsTitle')}</Text>
          <Text style={styles.subtitle}>{t('testsSub')}</Text>
        </View>

        {/* Test cards */}
        {[{ id: 'c30', data: qlqC30 }, { id: 'lc13', data: qlqLC13 }].map(({ id, data }) => (
          <TouchableOpacity key={id} onPress={() => startTest(id)} activeOpacity={0.85}>
            <Card style={styles.testCard}>
              <View style={[styles.testIcon, { backgroundColor: id === 'c30' ? COLORS.primary + '15' : '#48BB7815' }]}>
                <Ionicons name="clipboard-outline" size={26} color={id === 'c30' ? COLORS.primary : '#48BB78'} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.testName}>
                  {lang === 'kz' ? data.nameKz : lang === 'en' ? (data.nameEn || data.nameRu) : data.nameRu}
                </Text>
                <Text style={styles.testDesc}>
                  {lang === 'kz' ? data.descKz : lang === 'en' ? (data.descEn || data.descRu) : data.descRu}
                </Text>
                <View style={styles.testMeta}>
                  <Ionicons name="help-circle-outline" size={14} color={COLORS.subtext} />
                  <Text style={styles.testMetaText}>
                    {data.questions?.length} {t('questionsWord')} · ~{id === 'c30' ? 10 : 5} {t('minWord')}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.subtext} />
            </Card>
          </TouchableOpacity>
        ))}

        {/* History */}
        {savedResults.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>{t('testHistory')}</Text>
            {savedResults.slice(0, 5).map((r, i) => (
              <Card key={i} style={styles.historyCard}>
                <View style={styles.historyRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.historyName}>{getTestName(r.testId)}</Text>
                    <Text style={styles.historyDate}>{formatDate(r.date)}</Text>
                  </View>
                  <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(r.score) + '15' }]}>
                    <Text style={[styles.scoreNum, { color: getScoreColor(r.score) }]}>{r.score}</Text>
                    <Text style={[styles.scoreLabel, { color: getScoreColor(r.score) }]}>/ 100</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        <Disclaimer />
      </ScrollView>

      {/* Test Modal */}
      <Modal visible={!!activeTest && !showResult} animationType="slide">
        <SafeAreaView style={styles.modalSafe}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={closeTest} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle} numberOfLines={1}>
              {activeTest ? getTestName(activeTest === 'c30' ? 'qlq_c30' : 'qlq_lc13') : ''}
            </Text>
            <Text style={styles.modalProgress}>
              {currentQ + 1}/{questions.length}
            </Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${((currentQ + 1) / Math.max(questions.length, 1)) * 100}%` }]} />
          </View>

          {question && (
            <ScrollView contentContainerStyle={styles.questionContainer}>
              <View style={styles.qNumBadge}>
                {/* ✅ FIXED: uses t('questionWord') */}
                <Text style={styles.qNumText}>{t('questionWord')} {currentQ + 1}</Text>
              </View>
              <Text style={styles.questionText}>{getQuestionText(question)}</Text>

              {/* 1-4 scale */}
              {question.type !== '1-7' && (
                <View style={styles.optionsWrap}>
                  {SCALE_4.map(val => (
                    <TouchableOpacity
                      key={val}
                      style={[styles.option, answers[question.id] === val && styles.optionSelected]}
                      onPress={() => handleAnswer(question.id, val)}
                      activeOpacity={0.75}
                    >
                      <View style={[styles.optionDot, answers[question.id] === val && styles.optionDotSelected]}>
                        <Text style={[styles.optionDotNum, answers[question.id] === val && { color: '#fff' }]}>{val}</Text>
                      </View>
                      <Text style={[styles.optionText, answers[question.id] === val && styles.optionTextSelected]}>
                        {/* ✅ FIXED: uses lang-specific labels including EN */}
                        {(LABELS_4[lang] || LABELS_4.ru)[val]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* 1-7 scale */}
              {question.type === '1-7' && (
                <View style={styles.scale7Wrap}>
                  <View style={styles.scale7Labels}>
                    <Text style={styles.scale7LabelMin}>
                      {lang === 'kz' ? question.labelMinKz : lang === 'en' ? (question.labelMinEn || question.labelMinRu) : question.labelMinRu}
                    </Text>
                    <Text style={styles.scale7LabelMax}>
                      {lang === 'kz' ? question.labelMaxKz : lang === 'en' ? (question.labelMaxEn || question.labelMaxRu) : question.labelMaxRu}
                    </Text>
                  </View>
                  <View style={styles.scale7Row}>
                    {SCALE_7.map(val => (
                      <TouchableOpacity
                        key={val}
                        style={[styles.scale7Btn, answers[question.id] === val && styles.scale7BtnSelected]}
                        onPress={() => handleAnswer(question.id, val)}
                      >
                        <Text style={[styles.scale7Num, answers[question.id] === val && styles.scale7NumSelected]}>{val}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}
            </ScrollView>
          )}

          <View style={styles.modalNav}>
            {currentQ > 0 && (
              <TouchableOpacity style={styles.navPrevBtn} onPress={() => setCurrentQ(q => q - 1)}>
                <Ionicons name="arrow-back" size={18} color={COLORS.primary} />
                {/* ✅ FIXED: uses t('backWord') */}
                <Text style={styles.navPrevText}>{t('backWord')}</Text>
              </TouchableOpacity>
            )}
          </View>
        </SafeAreaView>
      </Modal>

      {/* Result Modal */}
      <Modal visible={showResult} transparent animationType="fade">
        <View style={styles.resultOverlay}>
          <View style={styles.resultCard}>
            <Ionicons name="checkmark-circle" size={60} color={COLORS.primary} />
            {/* ✅ FIXED: uses t() */}
            <Text style={styles.resultTitle}>{t('testComplete')}</Text>
            <Text style={styles.resultDesc}>{t('testCompleteDesc')}</Text>
            {savedResults[0] && (
              <View style={[styles.resultScore, { backgroundColor: getScoreColor(savedResults[0].score) + '15' }]}>
                <Text style={[styles.resultScoreNum, { color: getScoreColor(savedResults[0].score) }]}>
                  {savedResults[0].score}/100
                </Text>
                <Text style={styles.resultScoreLabel}>{t('symptomIndex')}</Text>
              </View>
            )}
            <TouchableOpacity style={styles.resultBtn} onPress={closeTest}>
              <Text style={styles.resultBtnText}>{t('closeWord')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, paddingHorizontal: 16 },
  header: { paddingTop: 16, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.subtext, marginTop: 4 },
  testCard: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  testIcon: { width: 52, height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  testName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  testDesc: { fontSize: 12, color: COLORS.subtext, marginTop: 2, lineHeight: 16 },
  testMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  testMetaText: { fontSize: 12, color: COLORS.subtext, marginLeft: 3 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
  historySection: { marginTop: 8 },
  historyCard: {},
  historyRow: { flexDirection: 'row', alignItems: 'center' },
  historyName: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  historyDate: { fontSize: 12, color: COLORS.subtext, marginTop: 2 },
  scoreBadge: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center' },
  scoreNum: { fontSize: 22, fontWeight: '800' },
  scoreLabel: { fontSize: 11, fontWeight: '600' },
  modalSafe: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  closeBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', elevation: 2 },
  modalTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, flex: 1, textAlign: 'center', marginHorizontal: 8 },
  modalProgress: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  progressTrack: { height: 4, backgroundColor: COLORS.border, marginHorizontal: 16, borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  questionContainer: { padding: 20, paddingTop: 24 },
  qNumBadge: { backgroundColor: COLORS.primary + '15', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 12 },
  qNumText: { fontSize: 11, fontWeight: '700', color: COLORS.primary, letterSpacing: 0.5 },
  questionText: { fontSize: 18, fontWeight: '600', color: COLORS.text, lineHeight: 26, marginBottom: 28 },
  optionsWrap: { gap: 10 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: COLORS.border, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  optionSelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '08' },
  optionDot: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  optionDotSelected: { backgroundColor: COLORS.primary },
  optionDotNum: { fontSize: 16, fontWeight: '800', color: COLORS.subtext },
  optionText: { fontSize: 15, fontWeight: '500', color: COLORS.text, flex: 1 },
  optionTextSelected: { fontWeight: '700', color: COLORS.primary },
  scale7Wrap: { gap: 12 },
  scale7Labels: { flexDirection: 'row', justifyContent: 'space-between' },
  scale7LabelMin: { fontSize: 12, color: '#48BB78', fontWeight: '600' },
  scale7LabelMax: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  scale7Row: { flexDirection: 'row', gap: 8 },
  scale7Btn: { flex: 1, aspectRatio: 1, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1.5, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  scale7BtnSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  scale7Num: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  scale7NumSelected: { color: '#fff' },
  modalNav: { paddingHorizontal: 20, paddingBottom: 20, paddingTop: 8, flexDirection: 'row', justifyContent: 'flex-start' },
  navPrevBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.primary },
  navPrevText: { fontSize: 14, fontWeight: '600', color: COLORS.primary },
  resultOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  resultCard: { backgroundColor: '#fff', borderRadius: 24, padding: 32, alignItems: 'center', width: '100%', gap: 12 },
  resultTitle: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  resultDesc: { fontSize: 14, color: COLORS.subtext, textAlign: 'center', lineHeight: 20 },
  resultScore: { borderRadius: 16, padding: 20, alignItems: 'center', width: '100%' },
  resultScoreNum: { fontSize: 40, fontWeight: '900' },
  resultScoreLabel: { fontSize: 13, color: COLORS.subtext, marginTop: 4 },
  resultBtn: { backgroundColor: COLORS.primary, borderRadius: 16, paddingHorizontal: 40, paddingVertical: 14, width: '100%', alignItems: 'center' },
  resultBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});