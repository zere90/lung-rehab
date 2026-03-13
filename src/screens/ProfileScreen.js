import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert, StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PRIMARY = '#1E88E5';

const CONTENT = {
  ru: {
    title: 'Добро пожаловать',
    sub: 'Введите ваши данные для начала работы',
    name: 'Имя', namePh: 'Введите имя',
    surname: 'Фамилия', surnamePh: 'Введите фамилию',
    age: 'Возраст', agePh: 'Введите возраст',
    btn: 'Начать →',
    errFields: 'Заполните все поля',
    errAge: 'Введите корректный возраст',
  },
  kz: {
    title: 'Қош келдіңіз',
    sub: 'Деректеріңізді енгізіңіз',
    name: 'Аты', namePh: 'Атыңызды енгізіңіз',
    surname: 'Тегі', surnamePh: 'Тегіңізді енгізіңіз',
    age: 'Жасы', agePh: 'Жасыңызды енгізіңіз',
    btn: 'Бастау →',
    errFields: 'Барлық өрістерді толтырыңыз',
    errAge: 'Дұрыс жасты енгізіңіз',
  },
  en: {
    title: 'Welcome',
    sub: 'Enter your details to get started',
    name: 'First Name', namePh: 'Enter first name',
    surname: 'Last Name', surnamePh: 'Enter last name',
    age: 'Age', agePh: 'Enter your age',
    btn: 'Get Started →',
    errFields: 'Please fill in all fields',
    errAge: 'Please enter a valid age',
  },
};

export default function ProfileScreen({ onComplete }) {
  const [lang, setLang] = useState('ru');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [age, setAge] = useState('');

  const C = CONTENT[lang];

  async function submit() {
    if (!name.trim() || !surname.trim() || !age.trim()) {
      Alert.alert('', C.errFields); return;
    }
    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      Alert.alert('', C.errAge); return;
    }
    const profile = { name: name.trim(), surname: surname.trim(), age: ageNum, language: lang };
    await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
    onComplete(profile);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar barStyle="dark-content" />

      {/* Lang switcher */}
      <View style={styles.langRow}>
        {['ru', 'kz', 'en'].map(l => (
          <TouchableOpacity
            key={l}
            style={[styles.langBtn, lang === l && styles.langBtnActive]}
            onPress={() => setLang(l)}
          >
            <Text style={[styles.langBtnText, lang === l && styles.langBtnTextActive]}>
              {l.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Icon */}
      <View style={styles.iconWrap}>
        <Text style={styles.iconEmoji}>🏥</Text>
      </View>

      <Text style={styles.title}>{C.title}</Text>
      <Text style={styles.sub}>{C.sub}</Text>

      {/* App description */}
      <View style={styles.descCard}>
        <Text style={styles.descText}>
          {lang === 'ru' && '🫁 Программа реабилитации лёгких — ваш персональный помощник в восстановлении при заболевании легких.'}
          {lang === 'kz' && '🫁 Өкпені қалпына келтіру бағдарламасы-өкпе ауруын қалпына келтірудегі сіздің жеке көмекшіңіз.'}
          {lang === 'en' && '🫁 The lung rehabilitation program is your personal assistant in recovery from lung disease.'}
        </Text>
      </View>
      
      {/* Form */}
      <View style={styles.form}>
        <FormField label={C.name} value={name} onChangeText={setName} placeholder={C.namePh} autoCapitalize="words" />
        <FormField label={C.surname} value={surname} onChangeText={setSurname} placeholder={C.surnamePh} autoCapitalize="words" />
        <FormField label={C.age} value={age} onChangeText={setAge} placeholder={C.agePh} keyboardType="numeric" />
      </View>

      <TouchableOpacity style={styles.btn} onPress={submit} activeOpacity={0.85}>
        <Text style={styles.btnText}>{C.btn}</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        {lang === 'ru' && 'Образовательное приложение. Не заменяет медицинскую помощь.'}
        {lang === 'kz' && 'Білім беру қосымшасы. Медициналық көмекті алмастырмайды.'}
        {lang === 'en' && 'Educational application. Does not replace medical advice.'}
      </Text>
    </ScrollView>
  );
}

function FormField({ label, value, onChangeText, placeholder, autoCapitalize, keyboardType }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A0AEB8"
        autoCapitalize={autoCapitalize || 'none'}
        keyboardType={keyboardType || 'default'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F7' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 40, minHeight: '100%' },

  langRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  langBtn: { flex: 1, paddingVertical: 10, borderRadius: 20, borderWidth: 2, borderColor: '#E0E8EE', backgroundColor: '#fff', alignItems: 'center' },
  langBtnActive: { backgroundColor: PRIMARY, borderColor: PRIMARY },
  langBtnText: { fontWeight: '700', fontSize: 14, color: '#7A8FA6' },
  langBtnTextActive: { color: '#fff' },

  iconWrap: { width: 100, height: 100, borderRadius: 28, backgroundColor: 'rgba(30,136,229,.12)', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 20 },
  iconEmoji: { fontSize: 52 },

  title: { fontSize: 30, fontWeight: '800', textAlign: 'center', color: '#1A2B3C' },
  sub: { fontSize: 14, color: '#7A8FA6', textAlign: 'center', marginTop: 8, marginBottom: 20, lineHeight: 20 },

  descCard: { backgroundColor: 'rgba(30,136,229,.08)', borderRadius: 16, padding: 14, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(30,136,229,.2)' },
  descText: { fontSize: 13, color: '#1A2B3C', lineHeight: 20 },

  form: { gap: 14, marginBottom: 20 },
  fieldWrap: {},
  fieldLabel: { fontSize: 13, fontWeight: '600', color: '#1A2B3C', marginBottom: 6 },
  input: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#E0E8EE', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#1A2B3C' },

  btn: { backgroundColor: PRIMARY, borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginBottom: 16, shadowColor: PRIMARY, shadowOpacity: 0.3, shadowRadius: 10, elevation: 5 },
  btnText: { fontSize: 17, fontWeight: '800', color: '#fff' },

  disclaimer: { fontSize: 11, color: '#7A8FA6', textAlign: 'center', lineHeight: 16 },
});