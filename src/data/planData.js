// dayOfWeek: 0=Пн/Mon, 1=Вт/Tue, 2=Ср/Wed, 3=Чт/Thu, 4=Пт/Fri, 5=Сб/Sat, 6=Вс/Sun
export const weeklyPlanData = [
  {
    dayOfWeek: 0,
    tasks: [
      { id: 'mon_1', timeRu: '09:00', timeKz: '09:00', timeEn: '09:00', durationMin: 8,  nameRu: 'Диафрагмальное дыхание',  nameKz: 'Диафрагмалық тыныс алу',    nameEn: 'Diaphragmatic Breathing', type: 'breathing' },
      { id: 'mon_2', timeRu: '11:00', timeKz: '11:00', timeEn: '11:00', durationMin: 20, nameRu: 'Утренняя прогулка',        nameKz: 'Таңертеңгі серуен',         nameEn: 'Morning Walk',            type: 'walk'      },
      { id: 'mon_3', timeRu: '20:00', timeKz: '20:00', timeEn: '20:00', durationMin: 5,  nameRu: 'Дневник симптомов',       nameKz: 'Симптомдар күнделігі',      nameEn: 'Symptom Diary',           type: 'diary'     },
    ],
  },
  {
    dayOfWeek: 1,
    tasks: [
      { id: 'tue_1', timeRu: '09:00', timeKz: '09:00', timeEn: '09:00', durationMin: 6,  nameRu: 'Дыхание квадратом',       nameKz: 'Шаршы тыныс алу',           nameEn: 'Box Breathing',           type: 'breathing' },
      { id: 'tue_2', timeRu: '14:00', timeKz: '14:00', timeEn: '14:00', durationMin: 15, nameRu: 'Упражнения сидя',         nameKz: 'Отырып жаттығулар',         nameEn: 'Seated Exercises',        type: 'exercise'  },
      { id: 'tue_3', timeRu: '20:00', timeKz: '20:00', timeEn: '20:00', durationMin: 5,  nameRu: 'Дневник симптомов',       nameKz: 'Симптомдар күнделігі',      nameEn: 'Symptom Diary',           type: 'diary'     },
    ],
  },
  {
    dayOfWeek: 2,
    tasks: [
      { id: 'wed_1', timeRu: '09:00', timeKz: '09:00', timeEn: '09:00', durationMin: 6,  nameRu: 'Дыхание по квадрату',     nameKz: 'Шаршы тыныс алу',           nameEn: 'Box Breathing',           type: 'breathing' },
      { id: 'wed_2', timeRu: '14:00', timeKz: '14:00', timeEn: '14:00', durationMin: 20, nameRu: 'Небольшая прогулка',      nameKz: 'Шағын серуен',              nameEn: 'Short Walk',              type: 'walk'      },
      { id: 'wed_3', timeRu: '20:00', timeKz: '20:00', timeEn: '20:00', durationMin: 5,  nameRu: 'Симптомы',                nameKz: 'Симптомдар',                nameEn: 'Symptoms',                type: 'diary'     },
    ],
  },
  {
    dayOfWeek: 3,
    tasks: [
      { id: 'thu_1', timeRu: '09:00', timeKz: '09:00', timeEn: '09:00', durationMin: 8,  nameRu: 'Диафрагмальное дыхание',  nameKz: 'Диафрагмалық тыныс алу',    nameEn: 'Diaphragmatic Breathing', type: 'breathing' },
      { id: 'thu_2', timeRu: '11:00', timeKz: '11:00', timeEn: '11:00', durationMin: 10, nameRu: 'Спокойное дыхание',       nameKz: 'Тыныш тыныс алу',           nameEn: 'Calm Breathing',          type: 'breathing' },
      { id: 'thu_3', timeRu: '16:00', timeKz: '16:00', timeEn: '16:00', durationMin: 15, nameRu: 'Растяжка',                nameKz: 'Созылу',                    nameEn: 'Stretching',              type: 'exercise'  },
    ],
  },
  {
    dayOfWeek: 4,
    tasks: [
      { id: 'fri_1', timeRu: '09:00', timeKz: '09:00', timeEn: '09:00', durationMin: 10, nameRu: 'Глубокое дыхание',        nameKz: 'Терең тыныс алу',           nameEn: 'Deep Breathing',          type: 'breathing' },
      { id: 'fri_2', timeRu: '14:00', timeKz: '14:00', timeEn: '14:00', durationMin: 25, nameRu: 'Прогулка',                nameKz: 'Серуен',                    nameEn: 'Walk',                    type: 'walk'      },
      { id: 'fri_3', timeRu: '20:00', timeKz: '20:00', timeEn: '20:00', durationMin: 5,  nameRu: 'Дневник симптомов',       nameKz: 'Симптомдар күнделігі',      nameEn: 'Symptom Diary',           type: 'diary'     },
    ],
  },
  {
    dayOfWeek: 5,
    tasks: [
      { id: 'sat_1', timeRu: '10:00', timeKz: '10:00', timeEn: '10:00', durationMin: 8,  nameRu: 'Дыхательная гимнастика',  nameKz: 'Тыныс гимнастикасы',        nameEn: 'Breathing Gymnastics',    type: 'breathing' },
      { id: 'sat_2', timeRu: '15:00', timeKz: '15:00', timeEn: '15:00', durationMin: 20, nameRu: 'Лёгкие упражнения',       nameKz: 'Жеңіл жаттығулар',          nameEn: 'Light Exercises',         type: 'exercise'  },
    ],
  },
  {
    dayOfWeek: 6,
    tasks: [
      { id: 'sun_1', timeRu: '10:00', timeKz: '10:00', timeEn: '10:00', durationMin: 30, nameRu: 'Прогулка в парке',        nameKz: 'Саябақта серуен',           nameEn: 'Park Walk',               type: 'walk'      },
      { id: 'sun_2', timeRu: '20:00', timeKz: '20:00', timeEn: '20:00', durationMin: 5,  nameRu: 'Итоги недели',            nameKz: 'Апта қорытындысы',          nameEn: 'Weekly Summary',          type: 'diary'     },
    ],
  },
];