import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';

const PRIMARY = '#1E88E5';
const LIGHT   = '#E3F2FD';
const TEXT    = '#1f2d3d';
const BG      = '#f6fbff';

const AUTHORS = [
  {
    name: 'Әділғазыұлы Шыңғыс',
    role: {
      ru: 'Врач онколог-хирург, магистр медицины, PhD',
      kz: 'Онколог-хирург дәрігер, медицина магистрі, PhD',
      en: 'Oncologist-surgeon, Master of Medicine, PhD',
    },
  },
  {
    name: 'Булегенов Толкын Алпысбаевич',
    role: {
      ru: 'Д.м.н., профессор кафедры госпитальной хирургии НАО «Медицинский университет Семей»',
      kz: 'Медицина ғылымдарының докторы, «Семей медицина университеті» НАО кафедрасының профессоры',
      en: 'Doctor of Medical Sciences, Professor, Semey Medical University',
    },
  },
  {
    name: 'Джусупов Кенешбек Осконбаевич',
    role: {
      ru: 'Асс. профессор, зав. кафедрой общественного здоровья МВШМед АК «МУКыргызстана»',
      kz: 'Ассоциацияланған профессор, ҚМУ АК кафедра меңгерушісі',
      en: 'Associate Professor, Head of Public Health Dept, International University of Kyrgyzstan',
    },
  },
  {
    name: 'Адылханов Тасболат Алпысбесович',
    role: {
      ru: 'Доктор медицинских наук, профессор',
      kz: 'Медицина ғылымдарының докторы, профессор',
      en: 'Doctor of Medical Sciences, Professor',
    },
  },
  {
    name: 'Медеулова Айгуль Рахмановна',
    role: {
      ru: 'PhD, асс. профессор, завкаф оториноларингологии КазНМУ',
      kz: 'PhD, ассоциацияланған профессор, ҚазҰМУ оториноларингология кафедрасының меңгерушісі',
      en: 'PhD, Associate Professor, Head of ENT Dept, KazNMU',
    },
  },
  {
    name: 'Токенова Жаннур Нурлановна',
    role: {
      ru: 'Врач оториноларинголог-сурдолог, магистр, ассистент кафедры НАО МУС',
      kz: 'Оториноларинголог-сурдолог дәрігер, магистр, НАО МУС кафедрасының ассистенті',
      en: 'ENT-audiologist; Master, Assistant at MUS',
    },
  },
];

const GOALS = {
  ru: [
    'Улучшение качества жизни пациентов после лечения рака лёгких',
    'Восстановление дыхательной функции и физической активности',
    'Психологическая поддержка и снижение тревожности',
    'Контроль симптомов и мониторинг состояния',
    'Обучение пациентов и их родственников методам реабилитации',
  ],
  kz: [
    'Өкпе рагын емдегеннен кейін науқастардың өмір сапасын жақсарту',
    'Тыныс алу функциясын және дене белсенділігін қалпына келтіру',
    'Психологиялық қолдау және мазасыздықты азайту',
    'Симптомдарды бақылау және жағдайды бақылау',
    'Науқастар мен туыстарын оңалту әдістеріне үйрету',
  ],
  en: [
    'Improving quality of life for patients after lung cancer treatment',
    'Restoring respiratory function and physical activity',
    'Psychological support and reducing anxiety',
    'Symptom monitoring and condition tracking',
    'Educating patients and their families on rehabilitation methods',
  ],
};

export default function AboutScreen() {
  const { t, language } = useApp();
  const navigation = useNavigation();
  const lang = language || 'ru';

  const title = lang === 'ru' ? 'О проекте' : lang === 'kz' ? 'Жоба туралы' : 'About the Project';
  const goalsTitle = lang === 'ru' ? 'Цели программы' : lang === 'kz' ? 'Бағдарлама мақсаттары' : 'Programme Goals';
  const authorsTitle = lang === 'ru' ? 'Авторы проекта' : lang === 'kz' ? 'Жоба авторлары' : 'Project Authors';
  const desc = lang === 'ru'
    ? 'Программа реабилитации лёгких — ваш персональный помощник в восстановлении при заболевании легких.'
    : lang === 'kz'
    ? 'Өкпені қалпына келтіру бағдарламасы-өкпе ауруын қалпына келтірудегі сіздің жеке көмекшіңіз.'
    : 'The lung rehabilitation program is your personal assistant in recovery from lung disease.';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🫁</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>{title}</Text>
          <Text style={styles.heroSub}>
            {lang === 'ru' ? 'Лёгочная реабилитация' : lang === 'kz' ? 'Өкпені оңалту' : 'Lung Rehabilitation'}
          </Text>
        </View>
      </View>

      <Text style={styles.desc}>{desc}</Text>

      {/* Goals */}
      <Text style={styles.sectionTitle}>{goalsTitle}</Text>
      {(GOALS[lang] || GOALS.ru).map((g, i) => (
        <View key={i} style={styles.goalRow}>
          <View style={styles.goalBullet}><Text style={styles.goalBulletText}>{i + 1}</Text></View>
          <Text style={styles.goalText}>{g}</Text>
        </View>
      ))}

      {/* Authors */}
      <Text style={styles.sectionTitle}>{authorsTitle}</Text>
      {AUTHORS.map((a, i) => (
        <View key={i} style={styles.authorCard}>
          <View style={styles.authorNum}>
            <Text style={styles.authorNumText}>{i + 1}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.authorName}>{a.name}</Text>
            <Text style={styles.authorRole}>{a.role[lang] || a.role.ru}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.disclaimer}>{t('disclaimer')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  content: { padding: 16, paddingBottom: 80, paddingTop: 60 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: PRIMARY, borderRadius: 20, padding: 18, marginBottom: 16 },
  heroEmoji: { fontSize: 40 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#fff' },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,.8)', marginTop: 3 },
  desc: { fontSize: 14, color: '#3D4F61', lineHeight: 22, marginBottom: 20, backgroundColor: '#fff', borderRadius: 14, padding: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: TEXT, marginBottom: 12, marginTop: 4 },
  goalRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8 },
  goalBullet: { width: 26, height: 26, borderRadius: 13, backgroundColor: LIGHT, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  goalBulletText: { fontSize: 12, fontWeight: '800', color: PRIMARY },
  goalText: { flex: 1, fontSize: 13, color: '#3D4F61', lineHeight: 19 },
  authorCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 8 },
  authorNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: LIGHT, alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 },
  authorNumText: { fontSize: 13, fontWeight: '800', color: PRIMARY },
  authorName: { fontSize: 14, fontWeight: '700', color: TEXT, lineHeight: 19 },
  authorRole: { fontSize: 12, color: '#5A6A7A', marginTop: 3, lineHeight: 17 },
  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', marginTop: 16, marginBottom: 10, lineHeight: 16 },
});