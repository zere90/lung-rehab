import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, LayoutAnimation } from 'react-native';
import { useApp } from '../context/AppContext';

const PRIMARY = '#1E88E5';
const LIGHT   = '#E3F2FD';
const BG      = '#f6fbff';
const TEXT    = '#1f2d3d';

const SECTIONS = {
  ru: [
    {
      title: '🥦 Принципы питания при онкологии',
      items: [
        'Дробное питание: 5–6 раз в день небольшими порциями',
        'Достаточное количество белка: 1,2–1,5 г на кг веса тела',
        'Акцент на растительную пищу: овощи, фрукты, бобовые',
        'Ограничение жареного, копчёного, полуфабрикатов',
        'Достаточное потребление жидкости: 1,5–2 литра в день',
        'Ограничение алкоголя и сахара',
      ],
    },
    {
      title: '✅ Рекомендуемые продукты',
      items: [
        'Постное мясо и птица (курица, индейка)',
        'Рыба и морепродукты (2–3 раза в неделю)',
        'Яйца, творог, нежирные молочные продукты',
        'Цельнозерновые крупы (гречка, овсянка, киноа)',
        'Свежие и приготовленные на пару овощи',
        'Ягоды, цитрусовые, гранат',
        'Орехи и семена (в умеренном количестве)',
        'Оливковое масло, авокадо',
      ],
    },
    {
      title: '❌ Продукты, которых следует избегать',
      items: [
        'Фастфуд и переработанные мясные продукты',
        'Копчёности и маринады',
        'Сладкие напитки и кондитерские изделия',
        'Жирная и жареная еда',
        'Алкогольные напитки',
        'Продукты с консервантами и красителями',
      ],
    },
    {
      title: '💊 Важные нутриенты',
      items: [
        'Омега-3: рыбий жир, льняное семя — уменьшает воспаление',
        'Витамин D: жирная рыба, яичный желток, солнечный свет',
        'Цинк: тыквенные семечки, бобовые — поддерживает иммунитет',
        'Антиоксиданты: ягоды, зелёный чай, куркума',
        'Пробиотики: йогурт, кефир — восстанавливают микрофлору',
      ],
    },
    {
      title: '⚠️ При химиотерапии',
      items: [
        'Холодные продукты легче переносятся при тошноте',
        'Имбирный чай помогает при тошноте',
        'Маленькие порции каждые 2–3 часа',
        'Избегайте любимых блюд во время лечения (чтобы не выработалось отвращение)',
        'Мягкая и жидкая пища при язвах во рту',
        'Проконсультируйтесь с диетологом о добавках',
      ],
    },
  ],
  kz: [
    {
      title: '🥦 Онкологиядағы тамақтану принциптері',
      items: [
        'Бөлшекті тамақтану: күніне 5–6 рет аз мөлшерде',
        'Жеткілікті ақуыз: дене салмағының әр кг-на 1,2–1,5 г',
        'Өсімдік тамақтарына назар аудару: көкөністер, жемістер, бұршақтар',
        'Қуырылған, ысталған, жартылай дайын өнімдерді шектеу',
        'Жеткілікті сұйықтық: күніне 1,5–2 литр',
        'Алкоголь мен қантты шектеу',
      ],
    },
    {
      title: '✅ Ұсынылатын өнімдер',
      items: [
        'Майсыз ет және құс еті (тауық, күркетауық)',
        'Балық және теңіз өнімдері (аптасына 2–3 рет)',
        'Жұмыртқа, сүзбе, майсыз сүт өнімдері',
        'Тұтас дәнді жармалар (қарақұмық, сұлы, киноа)',
        'Жаңа және буда пісірілген көкөністер',
        'Жидек, цитрус, гранат',
        'Жаңғақтар мен тұқымдар (орташа мөлшерде)',
        'Зәйтүн майы, авокадо',
      ],
    },
    {
      title: '❌ Болдырмау керек өнімдер',
      items: [
        'Фастфуд және өңделген ет өнімдері',
        'Ысталған және маринадтар',
        'Тәтті сусындар және кондитерлік өнімдер',
        'Майлы және қуырылған тағамдар',
        'Алкогольдік сусындар',
        'Консерванттар мен бояулары бар өнімдер',
      ],
    },
    {
      title: '💊 Маңызды нутриенттер',
      items: [
        'Омега-3: балық майы, зығыр тұқымы — қабынуды азайтады',
        'D витамині: майлы балық, жұмыртқа сарысы, күн сәулесі',
        'Мырыш: асқабақ тұқымы, бұршақтар — иммунитетті қолдайды',
        'Антиоксиданттар: жидектер, жасыл шай, куркума',
        'Пробиотиктер: йогурт, кефир — микрофлораны қалпына келтіреді',
      ],
    },
    {
      title: '⚠️ Химиотерапия кезінде',
      items: [
        'Суық өнімдер жүрек айну кезінде жеңіл сіңіріледі',
        'Зімбір шайы жүрек айнуға көмектеседі',
        'Әр 2–3 сағат сайын кішкентай порциялар',
        'Ем кезінде сүйікті тағамдарды тұтынудан аулақ болыңыз',
        'Ауыз жарасы кезінде жұмсақ тағамдар',
        'Қоспалар туралы диетологпен кеңесіңіз',
      ],
    },
  ],
  en: [
    {
      title: '🥦 Nutrition Principles in Oncology',
      items: [
        'Eat small, frequent meals: 5–6 times per day',
        'Adequate protein: 1.2–1.5 g per kg of body weight',
        'Focus on plant foods: vegetables, fruits, legumes',
        'Limit fried, smoked and processed foods',
        'Stay hydrated: 1.5–2 litres of fluid daily',
        'Limit alcohol and sugar',
      ],
    },
    {
      title: '✅ Recommended Foods',
      items: [
        'Lean meat and poultry (chicken, turkey)',
        'Fish and seafood (2–3 times per week)',
        'Eggs, cottage cheese, low-fat dairy products',
        'Whole grains (buckwheat, oats, quinoa)',
        'Fresh and steamed vegetables',
        'Berries, citrus fruits, pomegranate',
        'Nuts and seeds (in moderation)',
        'Olive oil, avocado',
      ],
    },
    {
      title: '❌ Foods to Avoid',
      items: [
        'Fast food and processed meats',
        'Smoked foods and marinades',
        'Sugary drinks and confectionery',
        'Fatty and fried foods',
        'Alcoholic beverages',
        'Products with preservatives and artificial colours',
      ],
    },
    {
      title: '💊 Key Nutrients',
      items: [
        'Omega-3: fish oil, flaxseed — reduces inflammation',
        'Vitamin D: fatty fish, egg yolk, sunlight',
        'Zinc: pumpkin seeds, legumes — supports immunity',
        'Antioxidants: berries, green tea, turmeric',
        'Probiotics: yoghurt, kefir — restores gut flora',
      ],
    },
    {
      title: '⚠️ During Chemotherapy',
      items: [
        'Cold foods are easier to tolerate when nauseous',
        'Ginger tea helps with nausea',
        'Small portions every 2–3 hours',
        'Avoid favourite foods during treatment (to prevent aversion)',
        'Soft or liquid foods if mouth sores develop',
        'Consult a dietitian about supplements',
      ],
    },
  ],
};

export default function DietScreen() {
  const { language } = useApp();
  const lang = language || 'ru';
  const sections = SECTIONS[lang] || SECTIONS.ru;
  const [expanded, setExpanded] = useState(0);

  const title = lang === 'ru' ? 'Питание при онкологии' : lang === 'kz' ? 'Онкологиядағы тамақтану' : 'Nutrition in Oncology';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🥗</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>{title}</Text>
          <Text style={styles.heroSub}>
            {lang === 'ru' ? 'Рекомендации диетолога' : lang === 'kz' ? 'Диетолог ұсыныстары' : 'Dietitian recommendations'}
          </Text>
        </View>
      </View>

      {sections.map((sec, i) => (
        <View key={i} style={styles.section}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setExpanded(expanded === i ? -1 : i);
            }}
          >
            <Text style={styles.sectionTitle}>{sec.title}</Text>
            <Text style={styles.chevron}>{expanded === i ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {expanded === i && (
            <View style={styles.sectionBody}>
              {sec.items.map((item, j) => (
                <View key={j} style={styles.itemRow}>
                  <View style={styles.dot} />
                  <Text style={styles.itemText}>{item}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ))}

      <Text style={styles.disclaimer}>
        {lang === 'ru' ? 'Консультируйтесь с врачом-диетологом по вопросам питания.' :
         lang === 'kz' ? 'Тамақтану мәселелері бойынша диетолог дәрігермен кеңесіңіз.' :
         'Always consult a dietitian for personalised nutritional advice.'}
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
  section: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 10, overflow: 'hidden' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: TEXT, flex: 1, lineHeight: 20 },
  chevron: { fontSize: 12, color: PRIMARY, marginLeft: 8 },
  sectionBody: { paddingHorizontal: 16, paddingBottom: 14 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  dot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: PRIMARY, marginTop: 6, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, color: '#3D4F61', lineHeight: 19 },
  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', marginTop: 8, lineHeight: 16 },
});