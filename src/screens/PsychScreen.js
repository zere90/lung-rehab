import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, LayoutAnimation } from 'react-native';
import { useApp } from '../context/AppContext';

const PRIMARY = '#1E88E5';
const LIGHT   = '#E3F2FD';
const BG      = '#f6fbff';
const TEXT    = '#1f2d3d';

const CONTENT = {
  ru: {
    hero: 'Психологическая поддержка',
    sub: 'Инструменты для эмоционального благополучия',
    sections: [
      {
        title: '💭 Понимание своих эмоций',
        body: 'Тревога, страх, гнев и печаль — нормальные реакции на онкологический диагноз. Признавать свои чувства — важный шаг к исцелению. Не требуйте от себя быть «всегда сильным».',
      },
      {
        title: '🧘 Техники расслабления',
        tips: [
          'Диафрагмальное дыхание: медленные глубокие вдохи',
          'Прогрессивная мышечная релаксация',
          'Медитация и внимательность (mindfulness)',
          'Йога для онкологических пациентов',
          'Ведение дневника благодарности',
        ],
      },
      {
        title: '🤝 Социальная поддержка',
        tips: [
          'Говорите с близкими о своих чувствах',
          'Присоединитесь к группе поддержки онкологических пациентов',
          'Не отказывайтесь от помощи родных',
          'Поддерживайте регулярное общение с друзьями',
          'Обратитесь к психологу или психотерапевту',
        ],
      },
      {
        title: '🎯 Практические стратегии',
        tips: [
          'Ставьте маленькие достижимые цели на каждый день',
          'Сосредоточьтесь на том, что вы контролируете',
          'Ограничьте поиск медицинской информации в интернете',
          'Найдите хобби или деятельность, которая приносит удовольствие',
          'Соблюдайте режим дня и здоровый сон',
        ],
      },
      {
        title: '🚨 Когда обращаться за помощью',
        body: 'Обратитесь к специалисту, если вы испытываете устойчивую депрессию более двух недель, мысли о причинении себе вреда, неспособность выполнять повседневные функции, или тяжёлую тревогу, мешающую лечению.',
      },
      {
        title: '📞 Помните',
        body: 'Просить о помощи — это признак силы, а не слабости. Психологическая поддержка — неотъемлемая часть онкологического лечения и реабилитации.',
      },
    ],
  },
  kz: {
    hero: 'Психологиялық қолдау',
    sub: 'Эмоциялық денсаулық құралдары',
    sections: [
      {
        title: '💭 Өз эмоцияларыңды түсіну',
        body: 'Мазасыздық, қорқыныш, ашу және қайғы — онкологиялық диагноздың қалыпты реакциялары. Өз сезімдерін мойындау жазылудың маңызды қадамы. Өзіңізден «әрқашан күшті болуды» талап etпеңіз.',
      },
      {
        title: '🧘 Босаңсыту техникалары',
        tips: [
          'Диафрагмалық тыныс алу: баяу терең дем алу',
          'Прогрессивті бұлшықет релаксациясы',
          'Медитация және зейін (mindfulness)',
          'Онкологиялық науқастарға арналған йога',
          'Ризашылық күнделігін жүргізу',
        ],
      },
      {
        title: '🤝 Әлеуметтік қолдау',
        tips: [
          'Туыстарыңызбен сезімдеріңіз туралы сөйлесіңіз',
          'Онкологиялық науқастардың қолдау тобына қосылыңыз',
          'Туыстардың көмегінен бас тартпаңыз',
          'Достарыңызбен тұрақты байланысты сақтаңыз',
          'Психолог немесе психотерапевтке жүгіріңіз',
        ],
      },
      {
        title: '🎯 Практикалық стратегиялар',
        tips: [
          'Күн сайын кішкентай қол жетімді мақсаттар қойыңыз',
          'Бақылайтын нәрсеге назар аударыңыз',
          'Интернеттегі медициналық ақпаратты іздеуді шектеңіз',
          'Ләззат беретін хобби немесе іс-әрекет табыңыз',
          'Күн тәртібін және дені сау ұйқыны сақтаңыз',
        ],
      },
      {
        title: '🚨 Қашан көмек сұрау керек',
        body: 'Екі аптадан астам тұрақты депрессия, өзіне зиян келтіру туралы ойлар, күнделікті міндеттерді орындай алмау немесе емдеуге кедергі келтіретін ауыр мазасыздық сезінсеңіз маманға жүгіріңіз.',
      },
      {
        title: '📞 Есте сақтаңыз',
        body: 'Көмек сұрау — әлсіздік емес, күштіліктің белгісі. Психологиялық қолдау онкологиялық ем мен оңалтудың ажырамас бөлігі болып табылады.',
      },
    ],
  },
  en: {
    hero: 'Psychological Support',
    sub: 'Tools for emotional wellbeing',
    sections: [
      {
        title: '💭 Understanding Your Emotions',
        body: 'Anxiety, fear, anger and sadness are normal responses to a cancer diagnosis. Acknowledging your feelings is an important step towards healing. Do not demand that you always be strong.',
      },
      {
        title: '🧘 Relaxation Techniques',
        tips: [
          'Diaphragmatic breathing: slow, deep breaths',
          'Progressive muscle relaxation',
          'Meditation and mindfulness',
          'Yoga adapted for cancer patients',
          'Keeping a gratitude journal',
        ],
      },
      {
        title: '🤝 Social Support',
        tips: [
          'Talk to loved ones about how you feel',
          'Join a cancer patient support group',
          'Accept help from family and friends',
          'Maintain regular contact with friends',
          'Seek a psychologist or psychotherapist',
        ],
      },
      {
        title: '🎯 Practical Strategies',
        tips: [
          'Set small, achievable goals for each day',
          'Focus on what you can control',
          'Limit searching for medical information online',
          'Find a hobby or activity that brings you joy',
          'Maintain a daily routine and healthy sleep',
        ],
      },
      {
        title: '🚨 When to Seek Help',
        body: 'Seek professional support if you experience persistent depression for more than two weeks, thoughts of self-harm, inability to carry out daily functions, or severe anxiety interfering with treatment.',
      },
      {
        title: '📞 Remember',
        body: 'Asking for help is a sign of strength, not weakness. Psychological support is an integral part of cancer treatment and rehabilitation.',
      },
    ],
  },
};

export default function PsychScreen() {
  const { language } = useApp();
  const lang = language || 'ru';
  const C = CONTENT[lang] || CONTENT.ru;
  const [expanded, setExpanded] = useState(0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🧠</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>{C.hero}</Text>
          <Text style={styles.heroSub}>{C.sub}</Text>
        </View>
      </View>

      {C.sections.map((sec, i) => (
        <TouchableOpacity
          key={i}
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setExpanded(expanded === i ? -1 : i);
          }}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{sec.title}</Text>
            <Text style={styles.chevron}>{expanded === i ? '▲' : '▼'}</Text>
          </View>
          {expanded === i && (
            <View style={styles.cardBody}>
              {sec.body && <Text style={styles.bodyText}>{sec.body}</Text>}
              {sec.tips && sec.tips.map((tip, j) => (
                <View key={j} style={styles.tipRow}>
                  <View style={styles.tipDot} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          )}
        </TouchableOpacity>
      ))}

      <Text style={styles.disclaimer}>
        {lang === 'ru' ? 'При необходимости обратитесь к психологу или психотерапевту.' :
         lang === 'kz' ? 'Қажет болса психолог немесе психотерапевтке жүгіріңіз.' :
         'If needed, please seek help from a psychologist or therapist.'}
      </Text>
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
  card: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 10, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: TEXT, flex: 1, lineHeight: 20 },
  chevron: { fontSize: 12, color: PRIMARY, marginLeft: 8 },
  cardBody: { paddingHorizontal: 16, paddingBottom: 14 },
  bodyText: { fontSize: 13, color: '#3D4F61', lineHeight: 20, marginBottom: 4 },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  tipDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: PRIMARY, marginTop: 6, flexShrink: 0 },
  tipText: { flex: 1, fontSize: 13, color: '#3D4F61', lineHeight: 19 },
  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', marginTop: 8, lineHeight: 16 },
});