const questionnaire = [
  {
    group: "1",
    name: "Запознај ја својата кожа",
    questions: [
      {
        id: 1,
        question: "Како би го опишале вашиот тип на кожа?",
        multiple: false,
        answers: [
          {
            answer: "Нормална – не е ниту премногу сува ниту мрсна.",
            attribute: "NORMAL_SKIN",
          },
          {
            answer:
              "Сува – често чувствувам затегнатост и недостаток на хидратација.",
            attribute: "DRY_SKIN",
          },
          {
            answer:
              "Масна – кожата брзо добива сјај и има зголемено лачење себум.",
            attribute: "OILY_SKIN",
          },
          {
            answer: "Комбинирана – масна Т-зона, а нормални или суви образи.",
            attribute: "COMBINATION_SKIN",
          },
          {
            answer: "Не сум сигурен/сигурна.",
            attribute: "UNKNOWN_SKIN",
          },
        ],
      },
      {
        id: 2,
        question: "Како се чувствува вашата кожа по миење на лицето?",
        multiple: false,
        answers: [
          {
            answer: "Затегната и сува.",
            attribute: "TIGHT_SKIN",
          },
          {
            answer: "Мека и комфорна.",
            attribute: "COMFORTABLE_SKIN",
          },
          {
            answer: "Брзо станува мрсна.",
            attribute: "OILY_AFTER_WASH",
          },
          {
            answer:
              "Чувствувам затегнатост на одредени делови, а на други е нормална.",
            attribute: "COMBINATION_TIGHTNESS",
          },
        ],
      },
      {
        id: 3,
        question: "Како би ја опишале чувствителноста на вашата кожа?",
        multiple: false,
        answers: [
          {
            answer: "Не е чувствителна, добро ги поднесува производите.",
            attribute: "LOW_SENSITIVITY",
          },
          {
            answer: "Понекогаш реагира на нови производи.",
            attribute: "MODERATE_SENSITIVITY",
          },
          {
            answer: "Често имам црвенило, пецкање или иритации.",
            attribute: "HIGH_SENSITIVITY",
          },
          {
            answer: "Многу е чувствителна и внимавам што нанесувам.",
            attribute: "VERY_HIGH_SENSITIVITY",
          },
        ],
      },
    ],
  },
  {
    group: "2",
    name: "Што најмногу ве загрижува кај вашата кожа?",
    questions: [
      {
        id: 4,
        question: "Кои се вашите главни проблеми со кожата?",
        multiple: true,
        answers: [
          {
            answer: "Акни и неправилности.",
            attribute: "ACNE",
          },
          {
            answer: "Проширени пори.",
            attribute: "ENLARGED_PORES",
          },
          {
            answer: "Прекумерно лачење себум.",
            attribute: "EXCESS_SEBUM",
          },
          {
            answer: "Дехидрирана кожа.",
            attribute: "DEHYDRATED_SKIN",
          },
          {
            answer: "Сувост и лупење.",
            attribute: "DRYNESS_FLAKING",
          },
          {
            answer: "Црвенило и чувствителност.",
            attribute: "REDNESS",
          },
          {
            answer: "Пигментациски дамки.",
            attribute: "PIGMENTATION",
          },
          {
            answer: "Фини линии и брчки.",
            attribute: "WRINKLES",
          },
          {
            answer: "Недостаток на сјај и уморен изглед.",
            attribute: "DULL_SKIN",
          },
          {
            answer: "Дамки од стари акни.",
            attribute: "ACNE_MARKS",
          },
        ],
      },
      {
        id: 5,
        question: "Што најмногу сакате да подобрите кај вашата кожа?",
        multiple: false,
        answers: [
          {
            answer: "Да биде подобро хидрирана.",
            attribute: "IMPROVE_HYDRATION",
          },
          {
            answer: "Да има помалку неправилности.",
            attribute: "REDUCE_IMPERFECTIONS",
          },
          {
            answer: "Да биде помалку мрсна.",
            attribute: "REDUCE_OILINESS",
          },
          {
            answer: "Да биде помазна и поеластична.",
            attribute: "IMPROVE_SMOOTHNESS",
          },
          {
            answer: "Да има порамномерен тен.",
            attribute: "EVEN_SKIN_TONE",
          },
          {
            answer: "Да изгледа посвежо и посјајно.",
            attribute: "IMPROVE_RADIANCE",
          },
        ],
      },
      {
        id: 6,
        question: "Дали имате проблем со затнати пори и црнки?",
        multiple: false,
        answers: [
          {
            answer: "Да, многу често.",
            attribute: "FREQUENT_BLACKHEADS",
          },
          {
            answer: "Повремено.",
            attribute: "OCCASIONAL_BLACKHEADS",
          },
          {
            answer: "Само во Т-зоната.",
            attribute: "T_ZONE_BLACKHEADS",
          },
          {
            answer: "Не, немам таков проблем.",
            attribute: "NO_BLACKHEADS",
          },
        ],
      },
      {
        id: 7,
        question: "Доколку имате акни, како би ги опишале?",
        multiple: false,
        answers: [
          {
            answer: "Црвени се и иритирани и чувствувам болка.",
            attribute: "INFLAMED_ACNE",
          },
          {
            answer: "Бели се по боја и не се воспалени.",
            attribute: "WHITE_ACNE",
          },
          {
            answer: "Немам акни.",
            attribute: "NO_ACNE",
          },
        ],
      },
    ],
  },
  {
    group: "3",
    name: "Хидратација и заштита",
    questions: [
      {
        id: 8,
        question: "Дали чувствувате дека вашата кожа е дехидрирана?",
        multiple: false,
        answers: [
          {
            answer: "Да, речиси постојано.",
            attribute: "CHRONIC_DEHYDRATION",
          },
          {
            answer: "Повремено, особено во зима.",
            attribute: "OCCASIONAL_DEHYDRATION",
          },
          {
            answer: "Само по миење на лицето.",
            attribute: "POST_WASH_DEHYDRATION",
          },
          {
            answer: "Не.",
            attribute: "NO_DEHYDRATION",
          },
        ],
      },
      {
        id: 9,
        question: "Како реагира вашата кожа на временските промени?",
        multiple: false,
        answers: [
          {
            answer: "Се суши во зима.",
            attribute: "DRYNESS_IN_WINTER",
          },
          {
            answer: "Станува помасна во лето.",
            attribute: "OILINESS_IN_SUMMER",
          },
          {
            answer: "Лесно се иритира од ветер и студ.",
            attribute: "WEATHER_SENSITIVE",
          },
          {
            answer: "Не забележувам значајни промени.",
            attribute: "STABLE_SKIN",
          },
        ],
      },
      {
        id: 10,
        question: "Дали секојдневно користите крема со SPF?",
        multiple: false,
        answers: [
          {
            answer: "Да, секој ден.",
            attribute: "DAILY_SPF",
          },
          {
            answer: "Само кога сум изложен/а на сонце.",
            attribute: "SPF_ON_SUN_EXPOSURE",
          },
          {
            answer: "Повремено.",
            attribute: "OCCASIONAL_SPF",
          },
          {
            answer: "Не користам.",
            attribute: "NO_SPF",
          },
        ],
      },
    ],
  },
  {
    group: "4",
    name: "Возраст и цели на негата",
    questions: [
      {
        id: 11,
        question: "Во која возрасна група припаѓате?",
        multiple: false,
        answers: [
          {
            answer: "Под 14 години.",
            attribute: "UNDER_14",
          },
          {
            answer: "14–20 години.",
            attribute: "AGE_14_20",
          },
          {
            answer: "20–29 години.",
            attribute: "AGE_20_29",
          },
          {
            answer: "30–39 години.",
            attribute: "AGE_30_39",
          },
          {
            answer: "40–49 години.",
            attribute: "AGE_40_49",
          },
          {
            answer: "50–59 години.",
            attribute: "AGE_50_59",
          },
          {
            answer: "Над 60 години.",
            attribute: "AGE_60_PLUS",
          },
        ],
      },
      {
        id: 12,
        question: "Кој е вашиот главен приоритет во негата на кожата?",
        multiple: false,
        answers: [
          {
            answer: "Превенција и одржување здрава кожа.",
            attribute: "PREVENTION",
          },
          {
            answer: "Хидратација и зајакнување на кожната бариера.",
            attribute: "HYDRATION",
          },
          {
            answer: "Контрола на акни и неправилности.",
            attribute: "ACNE_CONTROL",
          },
          {
            answer: "Анти-ејџ нега.",
            attribute: "ANTI_AGING",
          },
          {
            answer: "Осветлување и изедначување на тенот.",
            attribute: "BRIGHTENING",
          },
          {
            answer: "Смирување на чувствителна кожа.",
            attribute: "SENSITIVE_SKIN_CARE",
          },
        ],
      },
    ],
  },
  {
    group: "5",
    name: "Вашите навики за нега",
    questions: [
      {
        id: 13,
        question: "Колку чекори во негата на лицето практикувате моментално?",
        multiple: false,
        answers: [
          {
            answer: "Само миење на лицето.",
            attribute: "BASIC_ROUTINE",
          },
          {
            answer: "Миење и хидратантна крема.",
            attribute: "SIMPLE_ROUTINE",
          },
          {
            answer: "Миење, серум и крема.",
            attribute: "MEDIUM_ROUTINE",
          },
          {
            answer: "Комплетна утринска и вечерна рутина.",
            attribute: "FULL_ROUTINE",
          },
        ],
      },
      {
        id: 14,
        question: "Каква текстура на производи преферирате?",
        multiple: false,
        answers: [
          {
            answer: "Лесни, водени текстури и гелови.",
            attribute: "LIGHT_TEXTURE",
          },
          {
            answer: "Свиленкасти серуми и лесни емулзии.",
            attribute: "MEDIUM_TEXTURE",
          },
          {
            answer: "Богати креми и хранливи балсами.",
            attribute: "RICH_TEXTURE",
          },
          {
            answer: "Немам посебна преференција.",
            attribute: "ANY_TEXTURE",
          },
        ],
      },
      {
        id: 15,
        question: "Колку време сакате да посветувате на дневната нега?",
        multiple: false,
        answers: [
          {
            answer: "2–3 минути – сакам едноставна рутина.",
            attribute: "SHORT_ROUTINE",
          },
          {
            answer: "5 минути – неколку внимателно избрани производи.",
            attribute: "MEDIUM_ROUTINE",
          },
          {
            answer: "10 минути или повеќе – уживам во ритуалот на нега.",
            attribute: "LONG_ROUTINE",
          },
        ],
      },
    ],
  },
];
