import type { LocalizedDataPack } from "./contentTypes";

export const CONTENT_PACKS_B: Record<
  "ru" | "ms" | "vi" | "hi" | "th",
  LocalizedDataPack
> = {
  ru: {
    regimes: {
      baseline_expansion: {
        name: "Упорядоченная дезинфляционная база",
        summary:
          "Сдержанная инфляция, стабильное кредитование и умеренная волатильность акций без системного делевериджа.",
        historicalAnalogue: "Низковолатильная экспансия 2017",
      },
      stagflation_squeeze: {
        name: "Стагфляционное сжатие маржи",
        summary:
          "Устойчивая инфляция издержек подрывает реальную покупательную способность, пока центробанки удерживают жесткие ставки.",
        historicalAnalogue: "1973–1974 / Двойное падение акций и облигаций 2022",
      },
      credit_crunch_tail: {
        name: "Системный кредитный кризис и делеверидж",
        summary:
          "Межбанковское фондирование замерзает, кредитные спреды взлетают, неликвидные активы получают жесткие дисконты, занятость падает.",
        historicalAnalogue: "Спираль РЕПО и залогов IV кв. 2008",
      },
      sovereign_yield_shock: {
        name: "Шок доходности гособлигаций и ставок",
        summary:
          "Долгосрочные суверенные доходности резко переоцениваются, одновременно наказывая длинную дюрацию и плавающий долг.",
        historicalAnalogue: "Бойня облигаций 1994 / Кризис LDI в Великобритании 2022",
      },
      deflationary_shock: {
        name: "Острый шок спроса и заморозка ликвидности",
        summary:
          "Внезапный разрыв денежного потока вынуждает операторов с плечом продавать качественные активы по бросовым ценам.",
        historicalAnalogue: "Погоня за наличностью в марте 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Неприятие потерь и асимметрия просадки",
        scenario:
          "Базовая позиция падает на 22% после слабого отчета о прибыли, но ваш 5-летний тезис по денежному потоку остается в силе.",
        prompt: "Как вы управляете аллокацией капитала в ближайшие 48 часов?",
        options: {
          la_01_a: "Полностью ликвидировать позицию, чтобы прекратить психологическую боль",
          la_01_b: "Держать без действий, проверяя котировки каждые 15 минут",
          la_01_c: "Перепроверить критерии фальсификации перед увеличением или сокращением объема",
        },
      },
      la_02: {
        axisLabel: "Неприятие потерь и асимметрия просадки",
        scenario:
          "У вас два актива: Актив A в плюсе +38%, Актив B в минусе -29%. Необходимо срочно высвободить $15 000 наличными.",
        prompt: "Какую позицию вы продадите при отсутствии новых фундаментальных данных?",
        options: {
          la_02_a: "Продать только Актив A, чтобы зафиксировать «гарантированную прибыль»",
          la_02_b: "Продать по половине A и B без учета будущей ожидаемой стоимости",
          la_02_c: "Ранжировать по ожидаемой будущей доходности и налогам, игнорируя цену входа",
        },
      },
      la_03: {
        axisLabel: "Неприятие потерь и асимметрия просадки",
        scenario:
          "Подбрасывание монеты дает +150% на орле и -50% на решке (положительное матожидание = +50%).",
        prompt: "При размере ставки 3% портфеля как вы относитесь к серии независимых бросков?",
        options: {
          la_03_a: "Отказаться от ставки, так как потеря 50% ощущается сильнее выигрыша 150%",
          la_03_b: "Сыграть один раз и остановиться, если первый бросок проиграет",
          la_03_c: "Систематически повторять ставку с использованием дробного критерия Келли",
        },
      },
      hb_01: {
        axisLabel: "Эффект толпы и недавних событий",
        scenario:
          "Класс активов рос на +42% в год 3 года подряд и доминирует в деловых СМИ.",
        prompt: "Как недавняя доходность влияет на вашу модель распределения?",
        options: {
          hb_01_a: "Агрессивно нарастить долю, чтобы не упустить «сдвиг поколения»",
          hb_01_b: "Выровнять долю с консенсусом, чтобы не отстать от конкурентов",
          hb_01_c: "Оценить расширение мультипликаторов и подразумеваемую будущую доходность IRR",
        },
      },
      hb_02: {
        axisLabel: "Эффект толпы и недавних событий",
        scenario:
          "Три авторитетных макроаналитика одновременно предсказывают системный крах в течение 60 дней.",
        prompt: "Что происходит с вашим плановым графиком ребалансировки?",
        options: {
          hb_02_a: "Срочно вывести 80% в кэш, пока консенсус снова не станет бычьим",
          hb_02_b: "Приостановить регулярные взносы в ожидании «ясности»",
          hb_02_c: "Сначала проверить запас ликвидности, затем следовать механическим коридорам",
        },
      },
      hb_03: {
        axisLabel: "Эффект толпы и недавних событий",
        scenario:
          "Последние 4 сделки подряд завершились небольшим убытком, несмотря на строгое следование чек-листу.",
        prompt: "Как вы скорректируете правила риска для сделки №5?",
        options: {
          hb_03_a: "Отказаться от системы и перейти на стратегию, лидировавшую в прошлом месяце",
          hb_03_b: "Удвоить размер позиции, чтобы быстрее отыграть серию из 4 убытков",
          hb_03_c: "Сопоставить размер выборки с ожидаемой дисперсией до изменения параметров",
        },
      },
      oc_01: {
        axisLabel: "Сверхуверенность и калибровка",
        scenario:
          "Вы рассчитываете размер концентрированной ставки с высокой уверенностью в информационном преимуществе.",
        prompt: "Какой доверительный интервал вы назначаете базовому сценарию?",
        options: {
          oc_01_a: "Узкий диапазон (+/- 5%) с аллокацией 35% ликвидного капитала",
          oc_01_b: "Умеренный диапазон (+/- 15%) с неформальным мысленным стоп-лоссом",
          oc_01_c: "Широкий 90%-й интервал с лимитом макс. убытка и триггером Pre-Mortem",
        },
      },
      oc_02: {
        axisLabel: "Сверхуверенность и калибровка",
        scenario:
          "За прошлый год концентрированная позиция выросла на +68% на фоне широкой экспансии ликвидности.",
        prompt: "Чему вы приписываете главный вклад в эту доходность?",
        options: {
          oc_02_a: "Превосходному отбору идей и аналитическому мастерству; увеличить плечо",
          oc_02_b: "В основном навыкам с небольшой помощью рынка; оставить долю без лимита",
          oc_02_c: "Разложить рыночную бету и альфу, затем ребалансировать к бюджету риска",
        },
      },
      oc_03: {
        axisLabel: "Сверхуверенность и калибровка",
        scenario:
          "Перед вложением капитала в неликвидную частную сделку предоставлены только оптимистичные прогнозы.",
        prompt: "Каков ваш первый аналитический шаг?",
        options: {
          oc_03_a: "Принять базовый IRR организатора и войти до закрытия окна",
          oc_03_b: "Срезать прогнозируемый IRR на 20% по эмпирическому правилу",
          oc_03_c: "Провести явный Pre-Mortem с опорой на историческую базовую частоту провалов",
        },
      },
      hd_01: {
        axisLabel: "Гиперболическое дисконтирование",
        scenario:
          "Вы получаете неожиданный бонус $25 000, при том что резервный фонд покрывает лишь 3 месяца.",
        prompt: "Как вы распределите этот незапланированный приток?",
        options: {
          hd_01_a: "Немедленно повысить постоянные ежемесячные расходы на образ жизни",
          hd_01_b: "Вложить 100% в волатильные спекулятивные активы ради быстрого умножения",
          hd_01_c: "Сначала довести резерв в казначейских векселях до 6 месяцев, остаток инвестировать механически",
        },
      },
      hd_02: {
        axisLabel: "Гиперболическое дисконтирование",
        scenario:
          "Сравните варианты: X дает +100% за 12 месяцев; Y спокойно приносит 11% сложного процента 15 лет.",
        prompt: "Какое трение чаще всего разрушает ваши долгосрочные планы?",
        options: {
          hd_02_a: "Скука на 2–4-й год толкает переключаться на быстрорастущие нарративы",
          hd_02_b: "Игнорирование ежегодных комиссий (1,5%+), кажущихся мелкими в 1-й год",
          hd_02_c: "Ни то ни другое — ядро автоматизировано, а спекуляции строго ограничены",
        },
      },
      hd_03: {
        axisLabel: "Гиперболическое дисконтирование",
        scenario:
          "У вас есть краткосрочный долг под 19% годовых и инвестидея с прогнозом 14% годовых.",
        prompt: "Какое действие между обязательством и активом имеет математический приоритет?",
        options: {
          hd_03_a: "Платить минимум по долгу под 19%, чтобы гнаться за ожидаемыми 14%",
          hd_03_b: "Разделить кэш 50/50 между погашением долга и спекуляцией",
          hd_03_c: "Немедленно погасить гарантированный отрицательный перенос 19% сверх мин. резерва",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Эргодичность и нелинейное разорение",
        coreMechanism:
          "Индивидуальный инвестор проходит одну последовательную траекторию во времени, а не среднее по 1000 параллельных вселенных. Стратегия с +15% матожидания и 5% шансом краха в год неизбежно стремится к нулю.",
        failureMode:
          "Использование средних отраслевых показателей или плечевых бэктестов для оправдания размеров, ведущих к маржин-коллу.",
        tacticalProtocol:
          "Ограничьте просадку на один тезис так, чтобы худший стресс оставлял нетронутыми >= 12 месяцев операционной ликвидности.",
      },
      fractional_kelly: {
        title: "Дробное сайзирование по Келли",
        coreMechanism:
          "Полный Келли максимизирует геометрический рост лишь при точном знании вероятности. В реальности параметры плавают, и половинный Келли дает 75% темпа роста при вдвое меньшей дисперсии.",
        failureMode:
          "Завышение вероятности выигрыша на бычьих рынках и ставки за пиком кривой, где больший размер уничтожает капитал.",
        tacticalProtocol:
          "Никогда не превышайте 0,50x от расчетного Келли. Снижайте оценку вероятности на 25% при корреляции выше 0,60.",
      },
      prospect_asymmetry: {
        title: "Теория перспектив и асимметрия диспозиции",
        coreMechanism:
          "Боль от потери примерно в 2,25 раза сильнее радости от равного выигрыша, что толкает продавать победителей рано и пересиживать убытки.",
        failureMode:
          "Портфель превращается в коллекцию аутсайдеров, пока лучшие драйверы роста режутся досрочно ради душевного спокойствия.",
        tacticalProtocol:
          "Оценивайте каждую позицию ежедневно так, будто входите в нее сегодня с чистым кэшем. Историческая цена покупки не важна.",
      },
      base_rate_neglect: {
        title: "Внешний взгляд и калибровка базовой частоты",
        coreMechanism:
          "Люди строят убедительные «внутренние истории» вокруг конкретной сделки, игнорируя статистическую базовую частоту успеха аналогичных проектов.",
        failureMode:
          "Назначение 70% вероятности успеха раннему проекту, когда его эмпирический класс выигрывает менее чем в 15% случаев.",
        tacticalProtocol:
          "Сделайте строку базовой частоты класса обязательной в каждой записи Pre-Mortem до расчета матожидания.",
      },
      convexity_concavity: {
        title: "Выпуклость выплат vs. Вогнутость шорта волатильности",
        coreMechanism:
          "Выпуклые структуры ограничивают убытки при неограниченном апсайде на росте волатильности. Вогнутые приносят мелкий стабильный доход до одного хвостового шока.",
        failureMode:
          "Ошибочное принятие низкой исторической волатильности или высокого Шарпа в спокойном рынке за низкий структурный риск.",
        tacticalProtocol:
          "Проверяйте доходные инструменты на скрытую продажу пут-опционов, запреты на вывод средств и триггеры ковенант.",
      },
      minsky_instability: {
        title: "Цикл финансовой нестабильности Мински",
        coreMechanism:
          "Длительная стабильность сжимает запасы прочности: кредиторы и заемщики сдвигаются от хеджевого финансирования к спекулятивному и Понци.",
        failureMode:
          "Предположение о сохранении доступного кредита при скачке ставок, что зажимает плавающий долг при падении залогов.",
        tacticalProtocol:
          "Проводите стресс-тест покрытия долга личного и бизнес-баланса на скачок плавающей ставки +350 б.п.",
      },
      liquidity_spirals: {
        title: "Вторичные залоговые спирали и дисконты",
        coreMechanism:
          "В системный кризис корреляции стремятся к 1,0 не из-за фундаментала, а потому что фонды продают все ликвидное ради покрытия маржи.",
        failureMode:
          "Опора на якобы «некоррелированные» рисковые активы как на аварийный резерв при жестком делеверидже.",
        tacticalProtocol:
          "Изолируйте подушку выживания только в коротких суверенных бумагах или застрахованном кэше; рисковым активам присвойте нулевой аварийный кредит.",
      },
      hyperbolic_drag: {
        title: "Эрозия гиперболического предпочтения времени",
        coreMechanism:
          "Человеческое дисконтирование резко обрывается между «сейчас» и «через месяц», объясняя распад 20-летних планов на 3-й год.",
        failureMode:
          "Жертвование траекторией с высоким IRR ради мгновенного дофамина, роста фиксированных трат или комиссий.",
        tacticalProtocol:
          "Заранее фиксируйте правила ребалансировки и вводите 72-часовой период охлаждения перед сменой долгосрочной аллокации.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Спираль дисконтов РЕПО 2008 и испарение оптового фондирования",
        era: "2007–2009",
        executiveAbstract:
          "Как ночные дисконты по залогу взлетели с 0–2% до 45%+ по структурному кредиту, превратив платежеспособные балансы в вынужденных продавцов за 72 часа.",
        metricLabels: [
          "Скачок дисконта Tri-Party",
          "Просадка S&P 500 от пика",
          "Расширение спредов (HY)",
          "Межактивная корреляция",
        ],
        metricValues: ["2% -> 45%", "-56,8%", "+1 680 б.п.", "0,89"],
        mechanicsBreakdown: [
          "Дисбаланс сроков: краткосрочные ночные пассивы финансировали длинный сложный залог.",
          "Процикличность маржи: падение цен повышало дисконты, расширяя дефицит капитала быстрее продаж.",
          "Поведенческий ступор: комитеты ориентировались на старые рейтинги, пока спрос полностью не исчез.",
        ],
      },
      brief_disposition_retail: {
        title: "Эффект диспозиции и погоня за отрицательной гаммой в рознице",
        era: "2020–2022",
        executiveAbstract:
          "Эмпирический разбор розничных счетов: ранняя фиксация прибыли и усреднение убытков создают поведенческий тормоз -4,8% в год.",
        metricLabels: [
          "Годовой тормоз тайминга",
          "Удержание победителей/лузеров",
          "Комиссии и проскальзывание",
          "10-летний разрыв ($100k)",
        ],
        metricValues: ["-4,80% / год", "0,58x", "-1,95% / год", "-$91 400"],
        mechanicsBreakdown: [
          "Асимметрия неприятия потерь толкает закрывать +8% ради утешения, позволяя убыткам расти до -40%.",
          "Стадные покупки на пике подразумеваемой волатильности заставляют переплачивать за выпуклость.",
          "Заранее заданные триггеры фальсификации снизили левохвостую дисперсию более чем на 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Маржинальный каскад LDI в британских гилтах 2022",
        era: "Сентябрь 2022",
        executiveAbstract:
          "Когда доходность «безрисковых» гособлигаций подскочила на 130 б.п. за 4 сессии, пенсионные LDI-фонды мгновенно исчерпали залоги.",
        metricLabels: [
          "Скачок 30Y Gilt (4 дня)",
          "Просадка длинных гилтов",
          "Встроенное плечо LDI",
          "Окно экстренной ликвидности",
        ],
        metricValues: ["+132 б.п.", "-31,4%", "4,0x - 7,0x", "< 48 ч"],
        mechanicsBreakdown: [
          "Спокойный режим усыпил бдительность попечителей относительно экстремальной выпуклости 30-летних бондов.",
          "Пул-фонды LDI не успевали собрать живые деньги со спонсоров в 24-часовые дедлайны маржин-коллов.",
          "Возникли вынужденные распродажи самого рынка госдолга до вмешательства Банка Англии.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: самоуверенность моделей и слепота VaR",
        era: "Август–Сентябрь 1998",
        executiveAbstract:
          "Как плечо 25:1 превратило сходящийся статистический арбитраж в экзистенциальный кризис ликвидности после дефолта России.",
        metricLabels: [
          "Балансовое плечо",
          "Ошибка дневной модели VaR",
          "Пиковая просадка капитала",
          "Внебалансовый номинал",
        ],
        metricValues: ["25,4x", "8,3 сигмы", "-92,1%", "$1,25T"],
        mechanicsBreakdown: [
          "Гауссовские модели VaR предполагали стационарность исторических ковариаций под стрессом.",
          "Переполненные сделки вынудили всех конкурентов одновременно закрывать идентичные спреды.",
          "Показывает математическую хрупкость статпреимущества без запаса платежеспособности.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Номинальная иллюзия vs. эрозия покупательной способности (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Разбор денежной иллюзии: почему плоская номинальная доходность акций при инфляции 7–11% незаметно уничтожила свыше 48% реальной стоимости.",
        metricLabels: [
          "Накопленный рост ИПЦ",
          "Реальная просадка акций (73-74)",
          "Пик ключевой ставки",
          "Сжатие реальной доходности",
        ],
        metricValues: ["+104,2%", "-53,6%", "20,0%", "-3,8% сред."],
        mechanicsBreakdown: [
          "Инвесторы, привязанные к номинальным остаткам, не корректировали расходы и пороговую доходность под обесценение денег.",
          "Сжатие мультипликаторов (P/E с 19x до 7x) перекрыло номинальный рост прибыли компаний.",
          "Денежные потоки с ценовой властью и короткие плавающие векселя сохранили опциональность.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Выделить 9-месячный операционный буфер в векселях T-bill",
        assetOrDomain: "Суверенная ликвидность",
        thesis:
          "Фиксация короткой суверенной доходности изолирует семейный запас прочности от корреляции с падением акций.",
        falsificationTrigger:
          "Скачок реализованного ИПЦ опускает короткую реальную доходность ниже -1,5% без номинальной компенсации.",
        preMortemScenario:
          "Упущенная выгода при росте рисковых активов на +25%, соблазняющая преждевременно залезть в резерв.",
        postMortemNotes:
          "Соблюдена 100%-я дисциплина резерва на протяжении скачка волатильности IV квартала.",
      },
      "dec-seed-103": {
        title: "Сократить концентрацию полупроводников выше доли 22%",
        assetOrDomain: "Публичные акции",
        thesis:
          "Ребалансировать непреднамеренный перекос обратно к лимиту 12%, избегая шока односекторной корреляции.",
        falsificationTrigger:
          "Сжатие форвардного EV/EBIT сектора ниже 18x при расширяющейся валовой марже.",
        preMortemScenario:
          "Проданный объем растет еще на +30%, провоцируя импульсивный перезаход из-за FOMO.",
      },
      "dec-seed-102": {
        title: "Погоня за пробоем high-beta после 3 недель роста подряд",
        assetOrDomain: "Тактический моментум",
        thesis:
          "Вход в середине ралли в расчете на продолжение без расчета размера по волатильности ATR.",
        falsificationTrigger:
          "Закрытие ниже 20-дневного диапазона реализованной волатильности.",
        preMortemScenario:
          "Откат к среднему выбивает позицию по стопу в -14% в течение 9 дней.",
        postMortemNotes:
          "Триггер фальсификации сработал через 6 сессий. Выход выполнен механически по правилу Pre-Mortem.",
      },
      "dec-seed-101": {
        title: "Погасить плавающую кредитную линию под 11,4% до капвложений",
        assetOrDomain: "Управление пассивами",
        thesis:
          "Гарантированная безрисковая экономия 11,4% превосходит неопределенную премию за риск акций.",
        falsificationTrigger:
          "Появление рефинансирования ниже 4,5% по фиксированной годовой ставке.",
        preMortemScenario:
          "Временное снижение ликвидности при падении денежного резерва ниже 5 месяцев расходов.",
      },
    },
  },
  ms: {
    regimes: {
      baseline_expansion: {
        name: "Asas Disinflasi Teratur",
        summary:
          "Inflasi terkawal, ketersediaan kredit stabil, dan turun naik ekuiti sederhana tanpa pengurangan leveraj sistemik.",
        historicalAnalogue: "Pengembangan Volatiliti Rendah 2017",
      },
      stagflation_squeeze: {
        name: "Pemampatan Margin Stagflasi",
        summary:
          "Inflasi kos berterusan menghakis kuasa beli sebenar sementara bank pusat mengekalkan kadar faedah ketat.",
        historicalAnalogue: "1973-1974 / Penurunan Berganda Bon-Ekuiti 2022",
      },
      credit_crunch_tail: {
        name: "Krisis Kredit Sistemik & Pengurangan Leveraj",
        summary:
          "Pembiayaan antara bank membeku, spread kredit melebar, aset tidak cair menerima diskaun besar, dan pekerjaan menyusut.",
        historicalAnalogue: "Lingkaran Repo & Cagaran S4 2008",
      },
      sovereign_yield_shock: {
        name: "Kejutan Hasil & Kadar Berdaulat",
        summary:
          "Hasil bon jangka panjang melambung pantas, menghukum portfolio tempoh panjang dan peminjam kadar terapung serentak.",
        historicalAnalogue: "Kejatuhan Bon 1994 / Krisis LDI Gilt UK 2022",
      },
      deflationary_shock: {
        name: "Kejutan Permintaan Akut & Pembekuan Kecairan",
        summary:
          "Gangguan aliran tunai mengejut memaksa pengendali berleveraj menjual aset produktif pada harga tertekan.",
        historicalAnalogue: "Rebutan Tunai Mac 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Satu pegangan teras jatuh 22% selepas laporan pendapatan terlepas sasaran tetapi tesis aliran tunai 5 tahun kekal utuh.",
        prompt: "Bagaimanakah anda melaksanakan peruntukan modal dalam 48 jam berikutnya?",
        options: {
          la_01_a: "Cairkan seluruh pegangan untuk menghentikan kesakitan psikologi serta-merta",
          la_01_b: "Pegang tanpa bertindak sambil menyemak harga setiap 15 minit",
          la_01_c: "Nilai semula kriteria penyangkalan sebelum menambah atau mengurangkan saiz",
        },
      },
      la_02: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Anda memegang dua aset: Aset A untung +38%, Aset B rugi -29%. Anda mesti mendapatkan $15,000 tunai serta-merta.",
        prompt: "Pegangan manakah yang anda cairkan tanpa data asas baharu?",
        options: {
          la_02_a: "Jual Aset A sahaja untuk mengunci 'keuntungan terjamin'",
          la_02_b: "Jual separuh daripada A dan B tanpa mengambil kira nilai jangkaan masa hadapan",
          la_02_c: "Susun mengikut jangkaan pulangan masa depan dan cukai, abaikan harga kos lama",
        },
      },
      la_03: {
        axisLabel: "Keengganan Rugi & Asimetri Penurunan",
        scenario:
          "Pelaburan lambungan syiling menawarkan +150% jika kepala dan -50% jika ekor (jangkaan positif = +50%).",
        prompt: "Pada saiz 3% portfolio, bagaimanakah anda menangani pertaruhan bebas berulang?",
        options: {
          la_03_a: "Tolak kerana kerugian 50% terasa lebih menyakitkan daripada keuntungan 150%",
          la_03_b: "Sertai sekali, kemudian berhenti jika pusingan pertama rugi",
          la_03_c: "Laksanakan secara sistematik merentasi percubaan dengan saiz Kelly pecahan",
        },
      },
      hb_01: {
        axisLabel: "Bias Terkini & Penularan Kumpulan",
        scenario:
          "Satu kelas aset berganda +42% setahun selama 3 tahun berturut-turut dan mendominasi naratif media.",
        prompt: "Bagaimanakah prestasi terkini mempengaruhi model peruntukan anda?",
        options: {
          hb_01_a: "Tingkatkan pemberat secara agresif agar tidak ketinggalan anjakan generasi",
          hb_01_b: "Samakan dengan pemberat penanda aras konsensus agar tidak ketinggalan rakan",
          hb_01_c: "Nilai pengembangan gandaan penilaian dan kadar pulangan tersirat ke hadapan",
        },
      },
      hb_02: {
        axisLabel: "Bias Terkini & Penularan Kumpulan",
        scenario:
          "Tiga pengulas makro disegani meramalkan kejatuhan pasaran sistemik dalam tempoh 60 hari.",
        prompt: "Apakah yang berlaku pada jadual pengimbangan semula portfolio terancang anda?",
        options: {
          hb_02_a: "Pindahkan 80% kepada tunai serta-merta sehingga konsensus kembali optimis",
          hb_02_b: "Tangguhkan sumbangan berjadual sementara menunggu 'kejelasan'",
          hb_02_c: "Sahkan landasan kesolvenan dahulu, kemudian patuhi jalur pengimbangan mekanikal",
        },
      },
      hb_03: {
        axisLabel: "Bias Terkini & Penularan Kumpulan",
        scenario:
          "4 keputusan terakhir anda berakhir dengan kerugian kecil walaupun mengikut senarai semak yang kukuh.",
        prompt: "Bagaimanakah anda melaraskan peraturan risiko pada keputusan #5?",
        options: {
          hb_03_a: "Tinggalkan sistem dan guna strategi apa sahaja yang menang bulan lalu",
          hb_03_b: "Gandakan saiz pegangan untuk menebus 4 kerugian dengan cepat",
          hb_03_c: "Audit saiz sampel berbanding varians jangkaan sebelum mengubah parameter",
        },
      },
      oc_01: {
        axisLabel: "Terlalu Yakin & Penentukuran",
        scenario:
          "Anda menentukan saiz pertaruhan berkeyakinan tinggi di mana anda percaya mempunyai kelebihan maklumat.",
        prompt: "Apakah selang keyakinan yang anda tetapkan untuk kes asas anda?",
        options: {
          oc_01_a: "Julat sempit (+/- 5%), memperuntukkan 35% daripada nilai bersih cair",
          oc_01_b: "Julat sederhana (+/- 15%) dengan henti-rugi mental tidak rasmi",
          oc_01_c: "Selang 90% yang luas dengan had kerugian maksimum dan pencetus pre-mortem",
        },
      },
      oc_02: {
        axisLabel: "Terlalu Yakin & Penentukuran",
        scenario:
          "Sepanjang tahun lalu, pertaruhan portfolio tertumpu naik +68% semasa pengembangan kecairan meluas.",
        prompt: "Kepada apakah anda mengaitkan pemacu utama pulangan tersebut?",
        options: {
          oc_02_a: "Pemilihan tesis unggul dan kemahiran analisis; tingkatkan leveraj",
          oc_02_b: "Kebanyakannya kemahiran dengan sedikit bantuan pasaran; kekalkan tumpuan tanpa had",
          oc_02_c: "Uraikan beta berbanding alfa khusus dan imbangkan semula ke bajet risiko",
        },
      },
      oc_03: {
        axisLabel: "Terlalu Yakin & Penentukuran",
        scenario:
          "Sebelum meletakkan modal ke dalam perjanjian swasta tidak cair, hanya unjuran kenaikan disediakan.",
        prompt: "Apakah langkah analisis pertama anda?",
        options: {
          oc_03_a: "Terima IRR asas penaja dan melabur sebelum tempoh tutup",
          oc_03_b: "Potong unjuran IRR penaja sebanyak 20% sebagai peraturan umum",
          oc_03_c: "Jalankan Pre-Mortem eksplisit menggunakan statistik kadar kegagalan asas sejarah",
        },
      },
      hd_01: {
        axisLabel: "Keutamaan Masa Hiperbolik",
        scenario:
          "Anda menerima bonus luar jangka $25,000 sementara rizab kecemasan anda hanya meliputi 3 bulan.",
        prompt: "Bagaimanakah anda memperuntukkan wang durian runtuh itu?",
        options: {
          hd_01_a: "Naikkan komitmen gaya hidup tetap bulanan dengan segera",
          hd_01_b: "Masukkan 100% ke dalam aset spekulatif bervolatiliti tinggi untuk gandaan pantas",
          hd_01_c: "Penuhkan lantai T-bill 6 bulan dahulu, kemudian laburkan baki secara mekanikal",
        },
      },
      hd_02: {
        axisLabel: "Keutamaan Masa Hiperbolik",
        scenario:
          "Bandingkan dua struktur: Pilihan X membayar 100% dalam 12 bulan; Pilihan Y berganda 11% selama 15 tahun.",
        prompt: "Geseran manakah yang paling kerap mematahkan rancangan pengkompaunan jangka panjang anda?",
        options: {
          hd_02_a: "Kebosanan pada tahun ke-2–4 membuat saya beralih kepada naratif pantas",
          hd_02_b: "Mengabaikan yuran tahunan (1.5%+) kerana kelihatan kecil pada tahun 1",
          hd_02_c: "Tiada — saya mengautomasikan teras kompaun dan mengasingkan spekulasi terhad",
        },
      },
      hd_03: {
        axisLabel: "Keutamaan Masa Hiperbolik",
        scenario:
          "Hutang jangka pendek pada kadar 19% APR wujud bersama peluang yang mendakwa pulangan tahunan 14%.",
        prompt: "Tindakan liabiliti vs aset manakah yang memegang keutamaan matematik?",
        options: {
          hd_03_a: "Bayar minimum hutang 19% agar modal terus mengejar potensi 14%",
          hd_03_b: "Bahagikan tunai 50/50 antara bayaran hutang dan aset spekulatif",
          hd_03_c: "Lupuskan carry negatif 19% terjamin serta-merta selepas kecairan minimum",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodisiti & Kemusnahan Bukan Linear",
        coreMechanism:
          "Pelabur individu hanya mengalami satu laluan masa berjujukan, bukan purata 1,000 alam selari. Strategi +15% jangkaan tetapi 5% risiko muflis tahunan pasti jatuh ke sifar.",
        failureMode:
          "Menggunakan purata industri atau ujian belakang berleveraj untuk mewajarkan saiz yang mendedahkan kunci kira-kira kepada panggilan margin.",
        tacticalProtocol:
          "Hadkan kerugian maksimum setiap tesis agar senario tekanan terburuk mengekalkan sekurang-kurangnya 12 bulan landasan kecairan.",
      },
      fractional_kelly: {
        title: "Pensaizan Kelly Pecahan",
        coreMechanism:
          "Kelly penuh memaksimumkan pertumbuhan geometri hanya apabila kelebihan diketahui tanpa ralat. Separuh Kelly menangkap 75% kadar pertumbuhan sambil memotong varians 50%.",
        failureMode:
          "Melebih-lebihkan kebarangkalian menang semasa pasaran menaik, bertaruh melepasi puncak keluk di mana saiz lebih besar mengurangkan kekayaan.",
        tacticalProtocol:
          "Jangan sekali-kali melebihi 0.50x Kelly tersirat. Potong anggaran kebarangkalian menang 25% apabila korelasi melebihi 0.60.",
      },
      prospect_asymmetry: {
        title: "Teori Prospek & Asimetri Disposisi",
        coreMechanism:
          "Manusia merasakan kesakitan ~2.25x lebih kuat daripada satu unit kerugian berbanding keseronokan keuntungan setara, mendorong penjualan pemenang terlalu awal.",
        failureMode:
          "Portfolio bertukar menjadi koleksi aset lemah sementara enjin kompaun terbaik dicantas awal demi keselesaan psikologi.",
        tacticalProtocol:
          "Nilai semula setiap pegangan setiap hari seolah-olah masuk baharu dengan tunai hari ini. Harga beli sejarah tidak relevan.",
      },
      base_rate_neglect: {
        title: "Pandangan Luar & Penentukuran Kadar Asas",
        coreMechanism:
          "Pembuat keputusan cenderung membina naratif 'pandangan dalam' yang meyakinkan sambil mengabaikan kadar asas statistik usaha lampau yang serupa.",
        failureMode:
          "Memberi 70% peluang kejayaan kepada usaha peringkat awal apabila kelas rujukan empirikal berjaya kurang daripada 15%.",
        tacticalProtocol:
          "Wajibkan medan kadar asas kelas rujukan dalam setiap entri Pre-Mortem sebelum mengira nilai jangkaan.",
      },
      convexity_concavity: {
        title: "Kecembungan Hasil vs. Kecekungan Volatiliti Pendek",
        coreMechanism:
          "Struktur cembung mengehadkan kerugian sambil mengekalkan potensi kenaikan tanpa had. Struktur cekung membayar pendapatan kecil stabil sehingga satu peristiwa ekstrem menghapuskan bertahun-tahun keuntungan.",
        failureMode:
          "Menyangka volatiliti sejarah rendah atau nisbah Sharpe tinggi dalam pasaran tenang bermakna risiko struktur rendah.",
        tacticalProtocol:
          "Audit aset berpendapatan untuk mengesan pendedahan short-put tersembunyi, sekatan penebusan atau pencetus kovenan.",
      },
      minsky_instability: {
        title: "Kitaran Ketidakstabilan Kewangan Minsky",
        coreMechanism:
          "Kestabilan makro berpanjangan mendorong pemberi pinjaman memampatkan margin keselamatan, beralih daripada pembiayaan Lindung Nilai kepada Spekulatif dan Ponzi.",
        failureMode:
          "Mengandaikan ketersediaan kredit sejarah kekal semasa kejutan kadar faedah, memerangkap hutang terapung apabila cagaran jatuh.",
        tacticalProtocol:
          "Uji tekanan nisbah liputan hutang peribadi dan perniagaan terhadap lonjakan kadar terapung +350 bps.",
      },
      liquidity_spirals: {
        title: "Lingkaran Cagaran & Diskaun Peringkat Kedua",
        coreMechanism:
          "Semasa tekanan sistemik, korelasi menghampiri 1.0 kerana dana pelbagai aset terpaksa menjual apa sahaja yang cair untuk memenuhi panggilan margin.",
        failureMode:
          "Bergantung pada aset berisiko yang didakwa 'tidak berkorelasi' sebagai rizab kecairan kecemasan.",
        tacticalProtocol:
          "Asingkan kecairan kelangsungan hidup ke dalam bil berdaulat jangka pendek atau tunai terjamin sahaja.",
      },
      hyperbolic_drag: {
        title: "Hakisan Keutamaan Masa Hiperbolik",
        coreMechanism:
          "Diskaun masa manusia jatuh mendadak antara 'sekarang' dan 'bulan depan', menjelaskan mengapa rancangan 20 tahun runtuh pada tahun ke-3.",
        failureMode:
          "Mengorbankan trajektori kompaun ber-IRR tinggi demi kepuasan segera, inflasi gaya hidup atau kebocoran yuran.",
        tacticalProtocol:
          "Tetapkan peraturan pengimbangan semula lebih awal dan kuatkuasakan tempoh bertenang 72 jam dalam lejar.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Lingkaran Diskaun Repo 2008 & Penyejatan Dana Borong",
        era: "2007–2009",
        executiveAbstract:
          "Bagaimana diskaun cagaran semalaman melonjak daripada 0–2% kepada 45%+, menukar kunci kira-kira solven menjadi penjual paksa dalam 72 jam.",
        metricLabels: [
          "Anjakan Diskaun Tri-Party",
          "Penurunan Puncak-ke-Dasar S&P 500",
          "Pelebaran Spread Kredit (HY)",
          "Korelasi Merentas Aset",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "Ketidakpadanan tempoh: liabiliti semalaman jangka pendek membiayai cagaran kompleks tempoh panjang.",
          "Prosiklikaliti margin: kejatuhan harga mencetuskan diskaun lebih tinggi, membesarkan defisit modal lebih pantas.",
          "Kebekuan tingkah laku: jawatankuasa terpaku pada penarafan lama sehingga bidaan kecairan lenyap.",
        ],
      },
      brief_disposition_retail: {
        title: "Kesan Disposisi & Pengejaran Gamma Negatif Aliran Runcit",
        era: "2020–2022",
        executiveAbstract:
          "Analisis empirikal menunjukkan pengambilan untung awal dan menahan rugi mencipta seretan tingkah laku -4.8% setahun.",
        metricLabels: [
          "Seretan Masa Tahunan",
          "Nisbah Pegangan Menang/Kalah",
          "Seretan Yuran & Gelinciran",
          "Jurang Kompaun 10 Thn ($100k)",
        ],
        metricValues: ["-4.80% / thn", "0.58x", "-1.95% / thn", "-$91,400"],
        mechanicsBreakdown: [
          "Asimetri keengganan rugi mendorong penuaian +8% awal sambil membiarkan kerugian -40% berlarutan.",
          "Kelompok pelabur membeli kecembungan mahal tepat di puncak volatiliti tersirat sebelum turun semula.",
          "Pencetus penyangkalan pra-komitmen memotong varians ekor kiri melebihi 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Lata Margin LDI Gilt UK 2022 & Perangkap Kecembungan",
        era: "September 2022",
        executiveAbstract:
          "Apabila hasil bon berdaulat 'bebas risiko' melonjak 130 bps dalam empat sesi, dana pencen LDI berleveraj kehabisan cagaran serta-merta.",
        metricLabels: [
          "Lonjakan Hasil Gilt 30T (4 Hari)",
          "Penurunan Harga Gilt Panjang",
          "Leveraj LDI Terbenam",
          "Tetingkap Kecairan Kecemasan",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 jam"],
        mechanicsBreakdown: [
          "Rejim volatiliti rendah melalaikan pemegang amanah terhadap kecembungan ekstrem tempoh 30 tahun.",
          "Dana LDI terkumpul gagal memanggil tunai penaja korporat dalam tarikh akhir margin 24 jam.",
          "Mengakibatkan jualan paksa pasaran gilt sendiri sehingga bank pusat campur tangan.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Keyakinan Melampau Model & Kebutaan VaR",
        era: "Ogos–September 1998",
        executiveAbstract:
          "Bagaimana leveraj 25:1 menukar arbitraj statistik penumpuan menjadi krisis kecairan eksistensi apabila Rusia gagal bayar.",
        metricLabels: [
          "Leveraj Kunci Kira-kira",
          "Ralat Harian Model VaR",
          "Penurunan Ekuiti Puncak",
          "Nosional Luar Kunci Kira-kira",
        ],
        metricValues: ["25.4x", "8.3 sigma", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "Model VaR Gaussian mengandaikan matriks kovarians sejarah kekal pegun semasa tekanan pasaran.",
          "Dagangan konsensus sesak menyebabkan meja pesaing mencairkan spread yang sama serentak.",
          "Membuktikan kelebihan statistik tanpa landasan kesolvenan amat rapuh secara matematik.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Ilusi Nominal vs. Hakisan Kuasa Beli Sebenar (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Membongkar ilusi wang: pulangan ekuiti nominal yang mendatar semasa inflasi 7–11% memusnahkan lebih 48% kuasa beli sebenar.",
        metricLabels: [
          "Lonjakan CPI Terkumpul",
          "Penurunan Ekuiti Sebenar (73-74)",
          "Kadar Dasar Puncak",
          "Mampatan Hasil Bon Sebenar",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% purata"],
        mechanicsBreakdown: [
          "Pelabur yang terpaku pada baki nominal gagal melaraskan perbelanjaan dan kadar halangan terhadap penurunan nilai wang.",
          "Pemampatan gandaan (P/E jatuh dari 19x ke 7x) mengatasi pertumbuhan pendapatan nominal.",
          "Aliran tunai dengan kuasa penetapan harga dan bil kadar terapung pendek mengekalkan pilihan.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Asingkan lantai operasi T-bill 9 bulan",
        assetOrDomain: "Kecairan Berdaulat",
        thesis:
          "Mengunci hasil berdaulat tempoh pendek mengasingkan landasan isi rumah daripada korelasi kejatuhan ekuiti.",
        falsificationTrigger:
          "Lonjakan CPI sebenar menekan hasil sebenar jangka pendek di bawah -1.5% tanpa kenaikan nominal.",
        preMortemScenario:
          "Kos peluang jika aset berisiko melonjak +25%, menggoda pengeluaran awal rizab.",
        postMortemNotes:
          "Mengekalkan 100% disiplin rizab sepanjang lonjakan volatiliti S4.",
      },
      "dec-seed-103": {
        title: "Kurangkan beta semikonduktor tertumpu melebihi pemberat 22%",
        assetOrDomain: "Ekuiti Awam",
        thesis:
          "Mengimbangi semula hanyutan tidak sengaja kembali ke had 12% bagi mengelak kejutan korelasi satu sektor.",
        falsificationTrigger:
          "EV/EBIT hadapan sektor menyusut di bawah 18x dengan margin kasar mengembang.",
        preMortemScenario:
          "Pendedahan yang dijual melonjak lagi +30%, mencetuskan kemasukan semula FOMO.",
      },
      "dec-seed-102": {
        title: "Mengejar penembusan beta tinggi selepas 3 minggu kenaikan",
        assetOrDomain: "Momentum Taktikal",
        thesis:
          "Masuk di pertengahan rali menjangkakan kesinambungan tanpa penskalaan saiz mengikut ATR.",
        falsificationTrigger:
          "Tutup di bawah jalur volatiliti direalisasikan 20 hari.",
        preMortemScenario:
          "Tarik balik ke purata menghentikan kedudukan pada -14% dalam tempoh 9 hari.",
        postMortemNotes:
          "Mencapai pencetus penyangkalan dalam 6 sesi. Keluar secara mekanikal mengikut peraturan pre-mortem.",
      },
      "dec-seed-101": {
        title: "Lupuskan talian kredit terapung 11.4% sebelum perbelanjaan modal",
        assetOrDomain: "Pengurusan Liabiliti",
        thesis:
          "Kadar halangan terjamin bebas risiko 11.4% mengatasi premium risiko ekuiti yang tidak pasti.",
        falsificationTrigger:
          "Pembiayaan semula tersedia di bawah kadar tetap APR 4.5%.",
        preMortemScenario:
          "Kemerosotan kecairan sementara jika rizab tunai jatuh di bawah 5 bulan perbelanjaan.",
      },
    },
  },
  vi: {
    regimes: {
      baseline_expansion: {
        name: "Kịch bản Giảm phát Có trật tự",
        summary:
          "Lạm phát được kiểm soát, tín dụng ổn định và biến động cổ phiếu vừa phải mà không xảy ra giảm đòn bẩy hệ thống.",
        historicalAnalogue: "Giai đoạn Mở rộng Biến động Thấp 2017",
      },
      stagflation_squeeze: {
        name: "Ép Biên Lợi nhuận Đình lạm",
        summary:
          "Lạm phát chi phí kéo dài xói mòn sức mua thực trong khi ngân hàng trung ương duy trì lãi suất thắt chặt.",
        historicalAnalogue: "1973–1974 / Đợt Giảm Kép Cổ phiếu-Trái phiếu 2022",
      },
      credit_crunch_tail: {
        name: "Siết Tín dụng Hệ thống & Giải thể Đòn bẩy",
        summary:
          "Nguồn vốn liên ngân hàng đóng băng, chênh lệch tín dụng nới rộng, tài sản kém thanh khoản bị chiết khấu mạnh và việc làm thu hẹp.",
        historicalAnalogue: "Xoáy Repo & Tài sản Thế chấp Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Cú sốc Lợi suất & Lãi suất Trái phiếu Chính phủ",
        summary:
          "Lợi suất dài hạn tăng vọt nhanh chóng, trừng phạt đồng thời danh mục kỳ hạn dài và nợ lãi suất thả nổi.",
        historicalAnalogue: "Thảm sát Trái phiếu 1994 / Khủng hoảng LDI Anh 2022",
      },
      deflationary_shock: {
        name: "Cú sốc Cầu Cấp tính & Đóng băng Thanh khoản",
        summary:
          "Đứt gãy dòng tiền đột ngột buộc các đơn vị dùng đòn bẩy phải bán tháo tài sản sinh lời ở mức giá rẻ mạt.",
        historicalAnalogue: "Cơn khát Tiền mặt Tháng 3/2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Ác cảm Mất mát & Bất đối xứng Sụt giảm",
        scenario:
          "Một vị thế cốt lõi giảm 22% sau báo cáo lợi nhuận thấp hơn kỳ vọng nhưng luận điểm dòng tiền 5 năm vẫn nguyên vẹn.",
        prompt: "Bạn thực thi phân bổ vốn như thế nào trong 48 giờ tới?",
        options: {
          la_01_a: "Thanh lý toàn bộ vị thế để chấm dứt ngay nỗi đau tâm lý",
          la_01_b: "Giữ bất động trong khi kiểm tra bảng giá mỗi 15 phút",
          la_01_c: "Đánh giá lại các tiêu chí bác bỏ luận điểm trước khi tăng hoặc giảm tỷ trọng",
        },
      },
      la_02: {
        axisLabel: "Ác cảm Mất mát & Bất đối xứng Sụt giảm",
        scenario:
          "Bạn nắm hai vị thế: Tài sản A lãi +38%, Tài sản B lỗ -29%. Bạn cần huy động $15,000 tiền mặt ngay lập tức.",
        prompt: "Bạn sẽ bán vị thế nào khi không có dữ liệu cơ bản mới?",
        options: {
          la_02_a: "Chỉ bán Tài sản A để chốt một 'khoản thắng chắc chắn'",
          la_02_b: "Bán một nửa mỗi tài sản A và B bất kể giá trị kỳ vọng tương lai",
          la_02_c: "Xếp hạng theo lợi suất kỳ vọng tương lai và thuế, bỏ qua giá vốn mua vào",
        },
      },
      la_03: {
        axisLabel: "Ác cảm Mất mát & Bất đối xứng Sụt giảm",
        scenario:
          "Trò tung đồng xu mang lại +150% khi mặt ngửa và -50% khi mặt sấp (kỳ vọng dương = +50%).",
        prompt: "Với quy mô 3% danh mục, bạn xử lý các lần cược độc lập lặp lại ra sao?",
        options: {
          la_03_a: "Từ chối vì mất 50% gây đau đớn hơn là được 150%",
          la_03_b: "Tham gia một lần rồi dừng nếu lượt đầu tiên thua",
          la_03_c: "Thực thi có hệ thống qua nhiều lượt bằng quy mô Kelly phân đoạn",
        },
      },
      hb_01: {
        axisLabel: "Thiên kiến Gần đây & Lây lan Bầy đàn",
        scenario:
          "Một loại tài sản tăng trưởng kép +42%/năm suốt 3 năm liên tiếp và thống trị truyền thông đại chúng.",
        prompt: "Hiệu suất gần đây ảnh hưởng thế nào đến mô hình phân bổ của bạn?",
        options: {
          hb_01_a: "Tăng tỷ trọng mạnh tay để không bỏ lỡ làn sóng thế hệ",
          hb_01_b: "Cân bằng theo tỷ trọng đồng thuận để không thua kém đồng nghiệp",
          hb_01_c: "Đánh giá mức mở rộng bội số định giá và tỷ suất sinh lời IRR kỳ vọng tương lai",
        },
      },
      hb_02: {
        axisLabel: "Thiên kiến Gần đây & Lây lan Bầy đàn",
        scenario:
          "Ba chuyên gia vĩ mô uy tín đồng thời dự báo sụp đổ thị trường mang tính hệ thống trong vòng 60 ngày.",
        prompt: "Điều gì xảy ra với lịch trình tái cân bằng danh mục đã định sẵn của bạn?",
        options: {
          hb_02_a: "Chuyển 80% sang tiền mặt ngay lập tức cho đến khi tâm lý tích cực trở lại",
          hb_02_b: "Tạm dừng các khoản đóng góp định kỳ trong khi chờ 'sự rõ ràng'",
          hb_02_c: "Kiểm tra đường băng thanh khoản trước, sau đó tuân thủ biên độ tái cân bằng cơ học",
        },
      },
      hb_03: {
        axisLabel: "Thiên kiến Gần đây & Lây lan Bầy đàn",
        scenario:
          "4 quyết định liên tiếp gần nhất của bạn kết thúc với khoản lỗ nhỏ dù đã tuân thủ danh sách kiểm tra.",
        prompt: "Bạn điều chỉnh quy tắc rủi ro ở giao dịch số 5 như thế nào?",
        options: {
          hb_03_a: "Từ bỏ hệ thống và chuyển sang bất kỳ chiến lược nào thắng lớn tháng trước",
          hb_03_b: "Gấp đôi quy mô vị thế để nhanh chóng gỡ lại chuỗi 4 lệnh thua",
          hb_03_c: "Kiểm tra cỡ mẫu so với phương sai kỳ vọng trước khi thay đổi tham số",
        },
      },
      oc_01: {
        axisLabel: "Quá tự tin & Hiệu chuẩn Xác suất",
        scenario:
          "Bạn đang xác định quy mô một khoản cược tập trung có niềm tin cao nơi bạn cho rằng mình nắm lợi thế thông tin.",
        prompt: "Bạn gán khoảng tin cậy nào cho kịch bản cơ sở của mình?",
        options: {
          oc_01_a: "Biên độ hẹp (+/- 5%), phân bổ 35% giá trị tài sản ròng thanh khoản",
          oc_01_b: "Biên độ vừa (+/- 15%) với mức cắt lỗ nhẩm trong đầu",
          oc_01_c: "Khoảng tin cậy 90% rộng với trần lỗ tối đa và kích hoạt Pre-Mortem",
        },
      },
      oc_02: {
        axisLabel: "Quá tự tin & Hiệu chuẩn Xác suất",
        scenario:
          "Trong năm qua, một vị thế tập trung tăng +68% giữa đợt mở rộng thanh khoản rộng khắp.",
        prompt: "Bạn quy nguyên nhân chính của mức lợi nhuận đó cho điều gì?",
        options: {
          oc_02_a: "Khả năng chọn lọc luận điểm vượt trội và kỹ năng phân tích; tăng đòn bẩy",
          oc_02_b: "Phần lớn là kỹ năng với chút hỗ trợ thị trường; giữ nguyên sự tập trung",
          oc_02_c: "Tách bạch beta thị trường với alpha riêng và tái cân bằng về ngân sách rủi ro",
        },
      },
      oc_03: {
        axisLabel: "Quá tự tin & Hiệu chuẩn Xác suất",
        scenario:
          "Trước khi cam kết vốn vào thương vụ tư nhân kém thanh khoản, chỉ có các dự báo tăng trưởng lạc quan được cung cấp.",
        prompt: "Bước phân tích đầu tiên của bạn là gì?",
        options: {
          oc_03_a: "Chấp nhận IRR cơ sở của bên bảo lãnh và đầu tư trước khi đóng cổng",
          oc_03_b: "Chiết khấu 20% mức IRR dự phóng như một quy tắc kinh nghiệm",
          oc_03_c: "Thực hiện Pre-Mortem tường minh dựa trên tỷ lệ thất bại cơ sở trong lịch sử",
        },
      },
      hd_01: {
        axisLabel: "Chiết khấu Hypebol & Ưu tiên Thời gian",
        scenario:
          "Bạn nhận được khoản thưởng bất ngờ $25,000 khi quỹ dự phòng khẩn cấp mới chỉ đủ cho 3 tháng.",
        prompt: "Bạn phân bổ khoản tiền bất ngờ này thế nào?",
        options: {
          hd_01_a: "Nâng cấp ngay mức chi tiêu lối sống cố định hàng tháng",
          hd_01_b: "Đưa 100% vào tài sản đầu cơ biến động cao để nhân tiền nhanh",
          hd_01_c: "Lấp đầy sàn dự phòng T-bill 6 tháng trước, sau đó phân bổ phần dư một cách cơ học",
        },
      },
      hd_02: {
        axisLabel: "Chiết khấu Hypebol & Ưu tiên Thời gian",
        scenario:
          "So sánh hai cấu trúc: Phương án X trả 100% sau 12 tháng; Phương án Y tăng trưởng kép 11%/năm trong 15 năm.",
        prompt: "Ma sát nào thường xuyên phá vỡ kế hoạch lãi kép dài hạn của bạn nhất?",
        options: {
          hd_02_a: "Sự nhàm chán ở năm thứ 2–4 khiến tôi xoay sang các câu chuyện tăng nóng",
          hd_02_b: "Bỏ qua phí thường niên (1.5%+) vì thấy nhỏ trên sao kê năm đầu tiên",
          hd_02_c: "Không có — tôi tự động hóa phần lõi và cô lập đầu cơ trong ngân sách giới hạn",
        },
      },
      hd_03: {
        axisLabel: "Chiết khấu Hypebol & Ưu tiên Thời gian",
        scenario:
          "Khoản nợ ngắn hạn lãi suất 19%/năm tồn tại song song với cơ hội đầu tư hứa hẹn 14%/năm.",
        prompt: "Hành động giữa nợ và tài sản nào giữ ưu tiên toán học tuyệt đối?",
        options: {
          hd_03_a: "Trả mức tối thiểu khoản nợ 19% để giữ vốn đuổi theo lợi nhuận 14%",
          hd_03_b: "Chia tiền mặt 50/50 giữa trả nợ và cơ hội đầu cơ",
          hd_03_c: "Xóa sạch khoản lỗ chắc chắn 19% ngay sau khi đảm bảo thanh khoản tối thiểu",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Tính Ergodic & Sự sụp đổ Phi tuyến",
        coreMechanism:
          "Nhà đầu tư cá nhân chỉ trải qua một quỹ đạo thời gian nối tiếp duy nhất, không phải trung bình của 1.000 vũ trụ song song. Chiến lược kỳ vọng +15% nhưng xác suất phá sản 5%/năm chắc chắn tiến về 0.",
        failureMode:
          "Dùng mức trung bình ngành hoặc backtest đòn bẩy để biện minh cho quy mô đẩy bảng cân đối vào ngưỡng giải chấp.",
        tacticalProtocol:
          "Giới hạn thua lỗ tối đa mỗi luận điểm sao cho kịch bản căng thẳng xấu nhất vẫn giữ nguyên >= 12 tháng thanh khoản.",
      },
      fractional_kelly: {
        title: "Định cỡ Kelly Phân đoạn",
        coreMechanism:
          "Kelly toàn phần chỉ tối đa hóa tăng trưởng hình học khi biết chính xác lợi thế không sai số. Nửa Kelly thu về 75% tốc độ tăng trưởng trong khi giảm 50% phương sai.",
        failureMode:
          "Đánh giá quá cao xác suất thắng trong thị trường giá lên, đặt cược vượt đỉnh đường cong nơi quy mô lớn hơn làm suy giảm tài sản.",
        tacticalProtocol:
          "Không bao giờ vượt quá 0.50x Kelly hàm ý. Cắt giảm 25% xác suất thắng ước tính khi tương quan vượt 0.60.",
      },
      prospect_asymmetry: {
        title: "Lý thuyết Triển vọng & Bất đối xứng Xử lý",
        coreMechanism:
          "Con người cảm nhận nỗi đau mất mát lớn gấp ~2.25 lần niềm vui từ khoản lãi tương đương, dẫn đến bán sớm mã thắng và gồng lỗ mã thua.",
        failureMode:
          "Danh mục biến thành bộ sưu tập tài sản yếu kém trong khi các động cơ tăng trưởng bị cắt tỉa sớm vì sự an tâm tâm lý.",
        tacticalProtocol:
          "Đánh giá lại mọi khoản nắm giữ hàng ngày như thể mới mua hôm nay bằng tiền mặt. Giá vốn lịch sử không còn ý nghĩa.",
      },
      base_rate_neglect: {
        title: "Góc nhìn Bên ngoài & Hiệu chuẩn Tỷ lệ Cơ sở",
        coreMechanism:
          "Người ra quyết định thích xây dựng câu chuyện nội bộ đầy thuyết phục và phớt lờ tỷ lệ thành công thống kê của các dự án tương tự.",
        failureMode:
          "Gán 70% xác suất thành công cho thương vụ mới trong khi nhóm tham chiếu thực nghiệm chỉ thành công dưới 15%.",
        tacticalProtocol:
          "Bắt buộc có trường tỷ lệ cơ sở của lớp tham chiếu trong mọi mục Pre-Mortem trước khi tính giá trị kỳ vọng.",
      },
      convexity_concavity: {
        title: "Tính Lồi của Lợi suất vs. Tính Lõm khi Bán Biến động",
        coreMechanism:
          "Cấu trúc lồi chặn dưới thua lỗ trong khi giữ tiềm năng tăng vô hạn khi biến động tăng. Cấu trúc lõm trả lợi tức nhỏ đều đặn đến khi một biến cố đuôi xóa sạch nhiều năm.",
        failureMode:
          "Nhầm lẫn biến động thấp trong quá khứ hoặc chỉ số Sharpe cao ở thị trường êm đềm là rủi ro cấu trúc thấp.",
        tacticalProtocol:
          "Kiểm toán các tài sản tạo thu nhập để phát hiện rủi ro bán quyền chọn ẩn, khóa rút vốn hoặc điều khoản siết nợ.",
      },
      minsky_instability: {
        title: "Chu kỳ Bất ổn Tài chính Minsky",
        coreMechanism:
          "Ổn định vĩ mô kéo dài thúc đẩy bên vay và cho vay thu hẹp biên an toàn, dịch chuyển từ tài trợ phòng hộ sang đầu cơ và Ponzi.",
        failureMode:
          "Giả định nguồn tín dụng dồi dào vẫn duy trì khi lãi suất sốc tăng, khiến nợ thả nổi mắc kẹt khi giá tài sản đảm bảo sụt giảm.",
        tacticalProtocol:
          "Kiểm tra sức chịu đựng tỷ lệ bao phủ nợ cá nhân và doanh nghiệp trước cú sốc +350 bps lãi suất thả nổi.",
      },
      liquidity_spirals: {
        title: "Xoáy ốc Tài sản Đảm bảo & Chiết khấu Bậc hai",
        coreMechanism:
          "Khi căng thẳng hệ thống, tương quan tài sản tiến về 1.0 không phải vì yếu tố cơ bản mà vì các quỹ bán mọi thứ còn thanh khoản để nộp ký quỹ.",
        failureMode:
          "Dựa vào tài sản rủi ro được quảng cáo là 'không tương quan' làm quỹ dự phòng khẩn cấp trong cơn giải thể đòn bẩy.",
        tacticalProtocol:
          "Tách biệt thanh khoản sinh tồn duy nhất vào tín phiếu chính phủ ngắn hạn hoặc tiền gửi bảo hiểm; gán giá trị dự phòng 0 cho tài sản rủi ro.",
      },
      hyperbolic_drag: {
        title: "Xói mòn do Ưu tiên Thời gian Hypebol",
        coreMechanism:
          "Mức chiết khấu của con người giảm mạnh giữa 'ngay bây giờ' và 'tháng sau', giải thích vì sao kế hoạch 20 năm sụp đổ ở năm thứ 3.",
        failureMode:
          "Đánh đổi quỹ đạo lãi kép IRR cao lấy sự thỏa mãn tức thì, lạm phát chi tiêu cố định hoặc thất thoát phí kéo dài.",
        tacticalProtocol:
          "Cam kết trước quy tắc tái cân bằng và áp dụng thời gian chờ 72 giờ trên sổ cái trước khi đổi phân bổ dài hạn.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "Xoáy ốc Chiết khấu Repo 2008 & Cạn kiệt Vốn Bán buôn",
        era: "2007–2009",
        executiveAbstract:
          "Cách tỷ lệ chiết khấu tài sản đảm bảo qua đêm nhảy vọt từ 0–2% lên 45%+, biến các bảng cân đối tưởng như lành mạnh thành bên bán tháo bắt buộc trong 72 giờ.",
        metricLabels: [
          "Biến động Chiết khấu Tri-Party",
          "Mức giảm Đỉnh-đến-Đáy S&P 500",
          "Nới rộng Chênh lệch Tín dụng (HY)",
          "Tương quan Liên Tài sản",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "Lệch pha kỳ hạn: nghĩa vụ qua đêm ngắn hạn tài trợ cho tài sản đảm bảo phức tạp dài hạn.",
          "Tính thuận chu kỳ của ký quỹ: giá giảm kích hoạt chiết khấu cao hơn, khoét sâu thâm hụt vốn.",
          "Đóng băng hành vi: các ủy ban bám víu xếp hạng cũ trì hoãn ghi nhận lỗ đến khi lực mua biến mất.",
        ],
      },
      brief_disposition_retail: {
        title: "Hiệu ứng Xử lý & Đuổi theo Gamma Âm trong Dòng tiền Cá nhân",
        era: "2020–2022",
        executiveAbstract:
          "Phân tích thực nghiệm cho thấy việc chốt lời sớm mã thắng và bình quân giá xuống mã thua tạo lực cản hành vi -4.8% mỗi năm.",
        metricLabels: [
          "Lực cản Thời điểm Hàng năm",
          "Tỷ lệ Giữ Mã thắng / Mã thua",
          "Hao hụt Phí & Trượt giá",
          "Khoảng cách Lãi kép 10 Năm ($100k)",
        ],
        metricValues: ["-4.80% / năm", "0.58x", "-1.95% / năm", "-$91,400"],
        mechanicsBreakdown: [
          "Bất đối xứng ác cảm mất mát thúc đẩy thu hoạch khoản lãi +8% nhưng để mặc khoản lỗ -40% lan rộng.",
          "Bầy đàn bùng phát tại đỉnh biến động hàm ý khiến người tham gia mua đắt ngay trước khi biến động hạ nhiệt.",
          "Kích hoạt bác bỏ cam kết trước giúp giảm phương sai đuôi trái hơn 41% ở nhóm có kỷ luật.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Thác Ký quỹ LDI Trái phiếu Anh 2022 & Bẫy Tính lồi Kỳ hạn",
        era: "Tháng 9/2022",
        executiveAbstract:
          "Khi lợi suất trái phiếu chính phủ 'phi rủi ro' tăng vọt 130 bps trong bốn phiên, các quỹ hưu trí LDI dùng đòn bẩy lập tức cạn kiệt tài sản đảm bảo.",
        metricLabels: [
          "Tăng vọt Lợi suất Gilt 30N (4 Ngày)",
          "Sụt giảm Giá Gilt Dài hạn",
          "Đòn bẩy LDI Tích hợp",
          "Cửa sổ Thanh khoản Khẩn cấp",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 giờ"],
        mechanicsBreakdown: [
          "Môi trường biến động thấp khiến ban quản trị coi kỳ hạn 30 năm là tài sản an toàn bất chấp tính lồi cực đoan.",
          "Các quỹ LDI gộp chung thiếu tốc độ gọi tiền mặt từ doanh nghiệp bảo trợ trong hạn chót 24 giờ.",
          "Dẫn đến bán tháo cưỡng bức chính thị trường trái phiếu chính phủ cho đến khi ngân hàng trung ương can thiệp.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Quá tự tin Mô hình & Điểm mù Value-at-Risk",
        era: "Tháng 8–9/1998",
        executiveAbstract:
          "Cách đòn bẩy 25:1 biến các giao dịch kinh doanh chênh lệch thống kê thành khủng hoảng thanh khoản sinh tử khi Nga vỡ nợ.",
        metricLabels: [
          "Đòn bẩy Bảng Cân đối",
          "Sai số Ngày Mô hình VaR",
          "Sụt giảm Vốn Cực đại",
          "Giá trị Danh nghĩa Ngoại bảng",
        ],
        metricValues: ["25.4x", "8.3 sigma", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "Mô hình VaR Gaussian giả định ma trận hiệp phương sai lịch sử giữ nguyên trạng thái tĩnh khi căng thẳng.",
          "Giao dịch đồng thuận quá đông khiến mọi bàn giao dịch đối thủ thanh lý cùng một chênh lệch giá lúc một lượt.",
          "Chứng minh vì sao lợi thế thống kê thiếu đường băng thanh khoản lại mong manh về mặt toán học.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Ảo giác Danh nghĩa vs. Xói mòn Sức mua Thực (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Giải mã ảo giác tiền tệ: vì sao lợi nhuận cổ phiếu danh nghĩa đi ngang trong lạm phát 7–11% đã âm thầm phá hủy hơn 48% sức mua thực.",
        metricLabels: [
          "Tăng Tích lũy CPI",
          "Sụt giảm Thực Cổ phiếu (73-74)",
          "Lãi suất Chính sách Đỉnh",
          "Nén Lợi suất Thực Trái phiếu",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% TB"],
        mechanicsBreakdown: [
          "Nhà đầu tư neo vào số dư danh nghĩa thất bại trong việc điều chỉnh chi tiêu và tỷ suất rào cản theo sự mất giá tiền tệ.",
          "Sự co hẹp bội số định giá (P/E rơi từ 19x xuống 7x) lấn át tăng trưởng lợi nhuận danh nghĩa.",
          "Dòng tiền có quyền định giá và tín phiếu lãi suất thả nổi ngắn hạn bảo toàn được quyền chọn.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Khoanh vùng sàn vận hành T-bill kỳ hạn 9 tháng",
        assetOrDomain: "Thanh khoản Quốc gia",
        thesis:
          "Khóa lợi suất trái phiếu chính phủ ngắn hạn giúp tách đường băng gia đình khỏi tương quan sụt giảm cổ phiếu.",
        falsificationTrigger:
          "CPI thực tế tăng vọt đẩy lợi suất thực ngắn hạn xuống dưới -1.5% mà không tăng lãi suất danh nghĩa.",
        preMortemScenario:
          "Chi phí cơ hội nếu tài sản rủi ro tăng +25%, gây cám dỗ rút sớm quỹ dự phòng.",
        postMortemNotes:
          "Duy trì 100% kỷ luật quỹ dự phòng suốt đợt biến động mạnh Quý 4.",
      },
      "dec-seed-103": {
        title: "Cắt giảm tỷ trọng beta bán dẫn tập trung vượt mức 22%",
        assetOrDomain: "Cổ phiếu Niêm yết",
        thesis:
          "Tái cân bằng độ lệch ngoài ý muốn về trần 12% để tránh cú sốc tương quan đơn ngành.",
        falsificationTrigger:
          "Hệ số EV/EBIT kỳ vọng của ngành nén xuống dưới 18x trong khi biên lợi nhuận gộp mở rộng.",
        preMortemScenario:
          "Phần tỷ trọng đã bán tiếp tục tăng thêm +30%, kích hoạt tâm lý FOMO mua đuổi lại.",
      },
      "dec-seed-102": {
        title: "Mua đuổi phá vỡ beta cao sau 3 tuần tăng liên tiếp",
        assetOrDomain: "Động lượng Chiến thuật",
        thesis:
          "Vào lệnh giữa nhịp tăng kỳ vọng tiếp diễn mà không định cỡ vị thế theo biên độ ATR.",
        falsificationTrigger:
          "Đóng cửa dưới dải biến động thực tế 20 ngày.",
        preMortemScenario:
          "Nhịp điều chỉnh hồi quy về trung bình quét dừng lỗ ở mức -14% trong 9 ngày.",
        postMortemNotes:
          "Chạm kích hoạt bác bỏ sau 6 phiên. Thoát lệnh cơ học theo quy tắc Pre-Mortem, giới hạn thiệt hại.",
      },
      "dec-seed-101": {
        title: "Tất toán hạn mức tín dụng thả nổi 11.4% trước chi tiêu vốn",
        assetOrDomain: "Quản trị Nợ phải trả",
        thesis:
          "Mức lợi suất tiết kiệm chắc chắn phi rủi ro 11.4% vượt trội phần bù rủi ro cổ phiếu đầy bất định.",
        falsificationTrigger:
          "Xuất hiện gói tái cấp vốn lãi suất cố định dưới 4.5%/năm.",
        preMortemScenario:
          "Suy giảm thanh khoản tạm thời nếu dự trữ tiền mặt rơi xuống dưới 5 tháng chi tiêu.",
      },
    },
  },
  hi: {
    regimes: {
      baseline_expansion: {
        name: "व्यवस्थित मुद्रास्फीति-नियंत्रण आधार",
        summary:
          "नियंत्रित मुद्रास्फीति, स्थिर ऋण उपलब्धता और बिना प्रणालीगत डिलीवरेजिंग के मध्यम इक्विटी अस्थिरता।",
        historicalAnalogue: "2017 कम-अस्थिरता विस्तार",
      },
      stagflation_squeeze: {
        name: "स्टैगफ्लेशन मार्जिन संकुचन",
        summary:
          "निरंतर लागत-जनित मुद्रास्फीति वास्तविक क्रय शक्ति को क्षीण करती है जबकि केंद्रीय बैंक सख्त ब्याज दरें बनाए रखते हैं।",
        historicalAnalogue: "1973–1974 / 2022 बॉन्ड-इक्विटी दोहरी गिरावट",
      },
      credit_crunch_tail: {
        name: "प्रणालीगत ऋण संकट और डिलीवरेजिंग",
        summary:
          "अंतरबैंक वित्तपोषण जम जाता है, क्रेडिट स्प्रेड तेजी से चौड़े होते हैं, अतरल परिसंपत्तियों पर भारी हेयरकट लगता है और रोजगार घटता है।",
        historicalAnalogue: "2008 Q4 रेपो और कोलैटरल चक्रवात",
      },
      sovereign_yield_shock: {
        name: "संप्रभु बॉन्ड यील्ड और ब्याज दर आघात",
        summary:
          "दीर्घकालिक संप्रभु यील्ड तेजी से बढ़ती है, जिससे लंबी अवधि के पोर्टफोलियो और फ्लोटिंग-रेट कर्जदार एक साथ प्रभावित होते हैं।",
        historicalAnalogue: "1994 बॉन्ड गिरावट / 2022 UK गिल्ट LDI संकट",
      },
      deflationary_shock: {
        name: "तीव्र मांग आघात और तरलता स्थगन",
        summary:
          "अचानक नकदी प्रवाह में व्यवधान लीवरेज्ड संचालकों को तनावपूर्ण कीमतों पर उत्पादक संपत्तियां बेचने के लिए मजबूर करता है।",
        historicalAnalogue: "मार्च 2020 नकदी संकट",
      },
    },
    questions: {
      la_01: {
        axisLabel: "हानि विमुखता एवं गिरावट विषमता",
        scenario:
          "तिमाही नतीजे चूकने के बाद एक मुख्य स्थिति 22% गिर जाती है, जबकि आपकी 5-वर्षीय नकदी प्रवाह थीसिस बरकरार है।",
        prompt: "अगले 48 घंटों में आप पूंजी आवंटन कैसे निष्पादित करते हैं?",
        options: {
          la_01_a: "मनोवैज्ञानिक दर्द को तुरंत रोकने के लिए पूरी स्थिति बेच दें",
          la_01_b: "हर 15 मिनट में कीमत देखते हुए बिना कुछ किए पकड़े रहें",
          la_01_c: "आकार बढ़ाने या घटाने से पहले असत्य-सिद्धि मानदंडों का पुनः मूल्यांकन करें",
        },
      },
      la_02: {
        axisLabel: "हानि विमुखता एवं गिरावट विषमता",
        scenario:
          "आपके पास दो स्थितियां हैं: परिसंपत्ति A +38% ऊपर है, परिसंपत्ति B -29% नीचे है। आपको तुरंत $15,000 नकद जुटाने हैं।",
        prompt: "नए मूलभूत डेटा के बिना आप कौन-सी स्थिति बेचेंगे?",
        options: {
          la_02_a: "'गारंटीशुदा जीत' लॉक करने के लिए केवल परिसंपत्ति A बेचें",
          la_02_b: "भावी अपेक्षित मूल्य की परवाह किए बिना A और B दोनों का आधा-आधा हिस्सा बेचें",
          la_02_c: "खरीद मूल्य को अनदेखा कर भावी अपेक्षित रिटर्न और कर लागत के अनुसार प्राथमिकता दें",
        },
      },
      la_03: {
        axisLabel: "हानि विमुखता एवं गिरावट विषमता",
        scenario:
          "एक सिक्का उछाल निवेश चित आने पर +150% लाभ और पट आने पर -50% हानि देता है (सकारात्मक अपेक्षित मूल्य = +50%)।",
        prompt: "3% पोर्टफोलियो आकार पर, आप दोहराए जाने वाले स्वतंत्र दांवों को कैसे देखते हैं?",
        options: {
          la_03_a: "दांव अस्वीकार करें क्योंकि 50% खोने का दर्द 150% जीतने से अधिक लगता है",
          la_03_b: "एक बार खेलें और यदि पहली उछाल में हार हो तो रुक जाएं",
          la_03_c: "भिन्नात्मक केली साइजिंग का उपयोग कर सभी परीक्षणों में व्यवस्थित रूप से निष्पादित करें",
        },
      },
      hb_01: {
        axisLabel: "तात्कालिकता पूर्वाग्रह एवं झुंड संक्रामण",
        scenario:
          "एक परिसंपत्ति वर्ग ने लगातार 3 वर्षों तक सालाना +42% चक्रवृद्धि दी है और मुख्यधारा के मीडिया पर छाया हुआ है।",
        prompt: "हालिया पिछला प्रदर्शन आपके आवंटन मॉडल को कैसे प्रभावित करता है?",
        options: {
          hb_01_a: "पीढ़ीगत बदलाव से चूकने से बचने के लिए आक्रामक रूप से भार बढ़ाएं",
          hb_01_b: "समकक्षों से पिछड़ने से बचने के लिए सर्वसम्मति बेंचमार्क भार का मिलान करें",
          hb_01_c: "मूल्यांकन गुणक विस्तार और निहित भावी IRR का मूल्यांकन करें",
        },
      },
      hb_02: {
        axisLabel: "तात्कालिकता पूर्वाग्रह एवं झुंड संक्रामण",
        scenario:
          "तीन सम्मानित मैक्रो टिप्पणीकार एक साथ 60 दिनों के भीतर प्रणालीगत बाजार गिरावट की भविष्यवाणी करते हैं।",
        prompt: "आपके पूर्व-नियोजित पोर्टफोलियो पुनर्संतुलन कार्यक्रम का क्या होता है?",
        options: {
          hb_02_a: "सर्वसम्मति फिर से सकारात्मक होने तक तुरंत 80% नकदी में स्थानांतरित करें",
          hb_02_b: "'स्पष्टता' की प्रतीक्षा करते हुए निर्धारित योगदान रोक दें",
          hb_02_c: "पहले शोधन क्षमता रनवे की जांच करें, फिर यांत्रिक पुनर्संतुलन सीमाओं का पालन करें",
        },
      },
      hb_03: {
        axisLabel: "तात्कालिकता पूर्वाग्रह एवं झुंड संक्रामण",
        scenario:
          "एक मजबूत चेकलिस्ट का पालन करने के बावजूद आपके पिछले लगातार 4 सौदे या निर्णय छोटे नुकसान में समाप्त हुए।",
        prompt: "निर्णय #5 पर आप जोखिम नियमों को कैसे समायोजित करते हैं?",
        options: {
          hb_03_a: "प्रणाली छोड़ दें और पिछले महीने सर्वश्रेष्ठ प्रदर्शन करने वाली रणनीति अपनाएं",
          hb_03_b: "4 नुकसानों की जल्दी भरपाई के लिए स्थिति का आकार दोगुना करें",
          hb_03_c: "पैरामीटर बदलने से पहले अपेक्षित प्रसरण के विरुद्ध नमूना आकार का ऑडिट करें",
        },
      },
      oc_01: {
        axisLabel: "अति-आत्मविश्वास एवं अंशांकन",
        scenario:
          "आप एक केंद्रित उच्च-विश्वास दांव का आकार तय कर रहे हैं जहां आपको सूचनात्मक बढ़त का विश्वास है।",
        prompt: "आप अपने आधार-मामले के परिणाम को कौन-सा विश्वास अंतराल देते हैं?",
        options: {
          oc_01_a: "संकीर्ण सीमा (+/- 5%), तरल निवल संपत्ति का 35% आवंटित करना",
          oc_01_b: "अनौपचारिक मानसिक स्टॉप-लॉस के साथ मध्यम सीमा (+/- 15%)",
          oc_01_c: "अधिकतम-हानि सीमा और प्री-मॉर्टम ट्रिगर के साथ व्यापक 90% विश्वास अंतराल",
        },
      },
      oc_02: {
        axisLabel: "अति-आत्मविश्वास एवं अंशांकन",
        scenario:
          "पिछले वर्ष व्यापक तरलता विस्तार के दौरान एक केंद्रित पोर्टफोलियो दांव ने +68% लाभ दिया।",
        prompt: "आप उस रिटर्न के प्राथमिक चालक का श्रेय किसे देते हैं?",
        options: {
          oc_02_a: "उत्कृष्ट थीसिस चयन और विश्लेषणात्मक कौशल; लीवरेज बढ़ाएं",
          oc_02_b: "मुख्यतः कौशल और थोड़ी बाजार मदद; एकाग्रता असीमित रखें",
          oc_02_c: "बाजार बीटा बनाम विशिष्ट अल्फा को अलग करें और जोखिम बजट पर पुनर्संतुलन करें",
        },
      },
      oc_03: {
        axisLabel: "अति-आत्मविश्वास एवं अंशांकन",
        scenario:
          "एक निजी अतरल सौदे में पूंजी लगाने से पहले केवल आशावादी अनुमान प्रस्तुत किए गए हैं।",
        prompt: "आपका पहला विश्लेषणात्मक कदम क्या है?",
        options: {
          oc_03_a: "प्रायोजक का आधार IRR स्वीकार करें और अवसर बंद होने से पहले निवेश करें",
          oc_03_b: "सामान्य नियम के रूप में अनुमानित IRR में 20% की कटौती करें",
          oc_03_c: "ऐतिहासिक आधार-दर विफलता आंकड़ों के साथ स्पष्ट प्री-मॉर्टम चलाएं",
        },
      },
      hd_01: {
        axisLabel: "अतिपरवलयिक समय प्राथमिकता",
        scenario:
          "केवल 3 महीने के आपातकालीन रिजर्व के बीच आपको $25,000 का अप्रत्याशित बोनस मिलता है।",
        prompt: "आप इस आकस्मिक नकदी को कैसे आवंटित करते हैं?",
        options: {
          hd_01_a: "तुरंत आवर्ती निश्चित जीवनशैली खर्चों को बढ़ाएं",
          hd_01_b: "तेजी से वृद्धि के लिए 100% उच्च-अस्थिरता सट्टा संपत्तियों में लगाएं",
          hd_01_c: "पहले 6-महीने का T-बिल रनवे पूरा करें, फिर अधिशेष को यांत्रिक रूप से लगाएं",
        },
      },
      hd_02: {
        axisLabel: "अतिपरवलयिक समय प्राथमिकता",
        scenario:
          "दो संरचनाओं की तुलना करें: विकल्प X 12 महीने में 100% देता है; विकल्प Y 15 वर्षों तक 11% पर चुपचाप चक्रवृद्धि होता है।",
        prompt: "कौन-सा घर्षण आपकी दीर्घकालिक चक्रवृद्धि योजनाओं को सबसे अधिक तोड़ता है?",
        options: {
          hd_02_a: "वर्ष 2-4 में बोरियत मुझे तेजी से चलने वाले आख्यानों में ले जाती है",
          hd_02_b: "वार्षिक शुल्क (1.5%+) को अनदेखा करना क्योंकि यह पहले वर्ष छोटा दिखता है",
          hd_02_c: "कोई नहीं — मैं मुख्य चक्रवृद्धि को स्वचालित करता हूं और सट्टेबाजी को सीमित रखता हूं",
        },
      },
      hd_03: {
        axisLabel: "अतिपरवलयिक समय प्राथमिकता",
        scenario:
          "19% वार्षिक ब्याज वाला अल्पकालिक कर्ज 14% अनुमानित वार्षिक रिटर्न वाले अवसर के साथ मौजूद है।",
        prompt: "देयता बनाम परिसंपत्ति में से किस कार्य की गणितीय प्राथमिकता है?",
        options: {
          hd_03_a: "14% रिटर्न का पीछा करने के लिए 19% कर्ज पर केवल न्यूनतम भुगतान करें",
          hd_03_b: "कर्ज चुकाने और सट्टा अवसर के बीच नकदी को 50/50 बांटें",
          hd_03_c: "न्यूनतम तरलता के बाद गारंटीकृत 19% नकारात्मक कैरी को तुरंत समाप्त करें",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "एर्गोडिसिटी एवं गैर-रैखिक विनाश",
        coreMechanism:
          "एक व्यक्तिगत निवेशक 1,000 समानांतर ब्रह्मांडों के औसत के बजाय एक ही क्रमिक समय-पथ का अनुभव करता है। +15% अपेक्षा लेकिन 5% वार्षिक दिवालियापन जोखिम वाली रणनीति निश्चित रूप से शून्य हो जाती है।",
        failureMode:
          "मार्जिन कॉल या जबरन परिसमापन के लिए बैलेंस शीट को उजागर करने वाले आकार को सही ठहराने के लिए उद्योग औसत या लीवरेज्ड बैकटेस्ट का उपयोग करना।",
        tacticalProtocol:
          "प्रति थीसिस अधिकतम नुकसान को सीमित करें ताकि सबसे खराब सहसंबद्ध तनाव कम से कम 12 महीने की तरलता सुरक्षित रखे।",
      },
      fractional_kelly: {
        title: "भिन्नात्मक केली स्थिति आकार",
        coreMechanism:
          "पूर्ण केली तभी ज्यामितीय वृद्धि को अधिकतम करता है जब बढ़त बिना त्रुटि के ज्ञात हो। आधा केली 50% कम प्रसरण के साथ 75% विकास दर प्राप्त करता है।",
        failureMode:
          "तेजी के बाजारों में जीत की संभावना को अधिक आंकना, जिससे बड़ा आकार संपत्ति बढ़ाने के बजाय घटाता है।",
        tacticalProtocol:
          "निहित केली के 0.50x से ऊपर कभी आकार न लें। सहसंबंध 0.60 से अधिक होने पर अनुमानित जीत संभावना 25% कम करें।",
      },
      prospect_asymmetry: {
        title: "प्रॉस्पेक्ट सिद्धांत एवं निस्तारण विषमता",
        coreMechanism:
          "मनुष्य समान लाभ की खुशी की तुलना में एक इकाई हानि से ~2.25x अधिक दर्द महसूस करते हैं, जिससे विजेताओं को जल्दी बेचने और हारने वालों को रोके रखने की प्रवृत्ति होती है।",
        failureMode:
          "मनोवैज्ञानिक आराम के लिए सर्वश्रेष्ठ चक्रवृद्धि इंजनों को जल्दी काट दिए जाने से पोर्टफोलियो कमजोर संपत्तियों का संग्रह बन जाता है।",
        tacticalProtocol:
          "प्रतिदिन प्रत्येक होल्डिंग का मूल्यांकन ऐसे करें जैसे आप आज नई नकदी के साथ प्रवेश कर रहे हों। ऐतिहासिक खरीद मूल्य अप्रासंगिक है।",
      },
      base_rate_neglect: {
        title: "बाह्य दृष्टिकोण एवं आधार-दर अंशांकन",
        coreMechanism:
          "निर्णयकर्ता समान पिछली परियोजनाओं की सांख्यिकीय आधार दर को अनदेखा करते हुए विशिष्ट सौदों के आसपास आकर्षक 'आंतरिक कहानी' गढ़ते हैं।",
        failureMode:
          "प्रारंभिक चरण के उद्यम को 70% सफलता संभावना देना जबकि उसका अनुभवजन्य संदर्भ वर्ग 15% से कम सफल होता है।",
        tacticalProtocol:
          "अपेक्षित मूल्य की गणना करने से पहले प्रत्येक प्री-मॉर्टम प्रविष्टि में संदर्भ-वर्ग आधार दर फ़ील्ड अनिवार्य करें।",
      },
      convexity_concavity: {
        title: "पेऑफ उत्तलता बनाम शॉर्ट-वोल अवतलता",
        coreMechanism:
          "उत्तल संरचनाएं अस्थिरता बढ़ने पर असीमित अपसाइड रखते हुए नुकसान को सीमित करती हैं। अवतल संरचनाएं तब तक स्थिर आय देती हैं जब तक कोई चरम घटना वर्षों के लाभ न मिटा दे।",
        failureMode:
          "शांत बाजारों में कम ऐतिहासिक अस्थिरता या उच्च शार्प अनुपात को कम संरचनात्मक जोखिम समझ लेना।",
        tacticalProtocol:
          "छिपे हुए शॉर्ट-पुट जोखिम, निकासी प्रतिबंधों या अनुबंधात्मक शर्तों के लिए आय परिसंपत्तियों का ऑडिट करें।",
      },
      minsky_instability: {
        title: "मिन्स्की वित्तीय अस्थिरता चक्र",
        coreMechanism:
          "लंबे समय की मैक्रो स्थिरता ऋणदाताओं और उधारकर्ताओं को सुरक्षा मार्जिन घटाने के लिए प्रेरित करती है, जिससे वे हेज वित्तपोषण से सट्टा और पोंजी संरचना की ओर बढ़ते हैं।",
        failureMode:
          "ब्याज दर आघातों के दौरान ऐतिहासिक ऋण उपलब्धता बने रहने की धारणा, जिससे कोलैटरल गिरने पर फ्लोटिंग कर्ज फंस जाता है।",
        tacticalProtocol:
          "+350 bps फ्लोटिंग-रेट वृद्धि के विरुद्ध व्यक्तिगत और व्यावसायिक ऋण-सेवा कवरेज अनुपात का स्ट्रेस टेस्ट करें।",
      },
      liquidity_spirals: {
        title: "द्वितीय-क्रम कोलैटरल एवं हेयरकट चक्र",
        coreMechanism:
          "प्रणालीगत तनाव में परिसंपत्ति सहसंबंध 1.0 के करीब पहुंच जाते हैं क्योंकि फंड मार्जिन कॉल पूरा करने के लिए हर तरल संपत्ति बेचने लगते हैं।",
        failureMode:
          "तीव्र डिलीवरेजिंग के दौरान कथित 'गैर-सहसंबद्ध' जोखिम संपत्तियों पर आपातकालीन तरलता के रूप में निर्भर रहना।",
        tacticalProtocol:
          "जीवन-रक्षक तरलता को केवल अल्पकालिक संप्रभु बिलों या बीमित नकदी में अलग रखें; जोखिम परिसंपत्तियों को शून्य आपातकालीन श्रेय दें।",
      },
      hyperbolic_drag: {
        title: "अतिपरवलयिक समय प्राथमिकता क्षरण",
        coreMechanism:
          "मानवीय समय-छूट 'अभी' और 'अगले महीने' के बीच तेजी से गिरती है, जो बताती है कि 20-वर्षीय योजनाएं वर्ष 3 में तात्कालिक प्रलोभन से क्यों टूटती हैं।",
        failureMode:
          "तत्काल संतुष्टि, जीवनशैली खर्च वृद्धि या पुरानी शुल्क लीकेज के लिए उच्च-IRR चक्रवृद्धि पथ का बलिदान करना।",
        tacticalProtocol:
          "पुनर्संतुलन नियम पहले से तय करें और दीर्घकालिक आवंटन बदलने से पहले निर्णय बहीखाते में 72-घंटे की कूलिंग अवधि अनिवार्य करें।",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "2008 रेपो हेयरकट चक्रवात और थोक वित्तपोषण का वाष्पीकरण",
        era: "2007–2009",
        executiveAbstract:
          "कैसे ओवरनाइट कोलैटरल हेयरकट 0–2% से उछलकर 45%+ पर पहुंच गया, जिससे 72 घंटों में सक्षम बैलेंस शीट भी जबरन विक्रेता बन गईं।",
        metricLabels: [
          "ट्राई-पार्टी हेयरकट उछाल",
          "S&P 500 शिखर-से-गर्त गिरावट",
          "क्रेडिट स्प्रेड विस्तार (HY)",
          "क्रॉस-एसेट सहसंबंध",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "परिपक्वता असंतुलन: अल्पकालिक ओवरनाइट देनदारियों ने दीर्घकालिक जटिल कोलैटरल को वित्तपोषित किया।",
          "मार्जिन चक्रीयता: गिरती कीमतों ने ऊंचे हेयरकट को ट्रिगर किया, जिससे पूंजी घाटा तेजी से बढ़ा।",
          "व्यवहारिक जड़ता: समितियां पुरानी रेटिंग से चिपकी रहीं और तरलता खत्म होने तक हानि स्वीकार करने में देरी की।",
        ],
      },
      brief_disposition_retail: {
        title: "खुदरा ऑर्डर प्रवाह में निस्तारण प्रभाव एवं नेगेटिव-गामा पीछा",
        era: "2020–2022",
        executiveAbstract:
          "खुदरा व्यापार समूहों का अनुभवजन्य विश्लेषण दर्शाता है कि जल्दी मुनाफा लेना और घाटे वाले सौदों को रोके रखना सालाना -4.8% का व्यवहारिक बोझ बनाता है।",
        metricLabels: [
          "वार्षिक समय-निर्धारण बोझ",
          "विजेता बनाम हारे धारण अनुपात",
          "टर्नओवर शुल्क और स्लिपेज",
          "10-वर्षीय चक्रवृद्धि अंतर ($100k)",
        ],
        metricValues: ["-4.80% / वर्ष", "0.58x", "-1.95% / वर्ष", "-$91,400"],
        mechanicsBreakdown: [
          "हानि-विमुखता विषमता निवेशकों को +8% लाभ जल्दी समेटने और -40% गिरावट को बने रहने देने के लिए प्रेरित करती है।",
          "निहित अस्थिरता के चरम पर झुंड व्यवहार प्रतिभागियों को महंगी उत्तलता खरीदने के लिए मजबूर करता है।",
          "पूर्व-प्रतिबद्ध असत्य-सिद्धि ट्रिगर्स ने अनुशासित समूहों में बाएं-पूंछ विचरण को 41% से अधिक कम किया।",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022 UK गिल्ट LDI मार्जिन कैस्केड और अवधि उत्तलता जाल",
        era: "सितंबर 2022",
        executiveAbstract:
          "जब 'जोखिम-मुक्त' संप्रभु बॉन्ड यील्ड चार सत्रों में 130 bps उछल गई, तो लीवरेज्ड LDI पेंशन फंडों का कोलैटरल तुरंत समाप्त हो गया।",
        metricLabels: [
          "30Y गिल्ट यील्ड उछाल (4 दिन)",
          "लॉन्ग-गिल्ट मूल्य गिरावट",
          "अंतर्निहित LDI लीवरेज",
          "आपातकालीन तरलता विंडो",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 घंटे"],
        mechanicsBreakdown: [
          "कम-अस्थिरता व्यवस्था ने ट्रस्टियों को अत्यधिक उत्तलता के बावजूद 30-वर्षीय संप्रभु अवधि को कम-जोखिम मानने पर मजबूर किया।",
          "पूल किए गए LDI फंड 24-घंटे की मार्जिन समयसीमा के भीतर कॉर्पोरेट प्रायोजकों से नकदी नहीं बुला सके।",
          "केंद्रीय बैंक के हस्तक्षेप तक अंतर्निहित गिल्ट बाजार की ही जबरन बिक्री हुई।",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: मॉडल अति-आत्मविश्वास एवं वैल्यू-एट-रिस्क अंधता",
        era: "अगस्त–सितंबर 1998",
        executiveAbstract:
          "कैसे 25:1 बैलेंस-शीट लीवरेज ने रूस के डिफ़ॉल्ट के बाद अभिसरण सांख्यिकीय आर्बिट्रेज को अस्तित्वगत तरलता संकट में बदल दिया।",
        metricLabels: [
          "बैलेंस शीट लीवरेज",
          "VaR मॉडल दैनिक त्रुटि",
          "शिखर इक्विटी गिरावट",
          "ऑफ-बैलेंस नोशनल",
        ],
        metricValues: ["25.4x", "8.3 सिग्मा", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "गॉसियन VaR मॉडलों ने माना कि बाजार तनाव के तहत भी ऐतिहासिक सहप्रसरण मैट्रिक्स स्थिर रहते हैं।",
          "भीड़भाड़ वाले ट्रेडों के कारण सभी प्रतिद्वंद्वी डेस्कों को एक साथ समान स्प्रेड बेचने पड़े।",
          "सिद्ध करता है कि शोधन क्षमता रनवे के बिना सांख्यिकीय बढ़त गणितीय रूप से नाजुक होती है।",
        ],
      },
      brief_1970s_stagflation: {
        title: "नाममात्र भ्रम बनाम वास्तविक क्रय शक्ति क्षरण (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "मुद्रा भ्रम का विश्लेषण: 7–11% निरंतर मुद्रास्फीति के दौरान स्थिर नाममात्र इक्विटी रिटर्न ने चुपचाप 48% से अधिक वास्तविक क्रय शक्ति नष्ट कर दी।",
        metricLabels: [
          "संचयी CPI वृद्धि",
          "वास्तविक इक्विटी गिरावट (73-74)",
          "शिखर नीतिगत दर",
          "वास्तविक बॉन्ड यील्ड संकुचन",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% औसत"],
        mechanicsBreakdown: [
          "नाममात्र खाता शेष पर अटके निवेशक मुद्रा अवमूल्यन के लिए व्यय और बाधा दरों को समायोजित करने में विफल रहे।",
          "मूल्यांकन गुणक संकुचन (P/E 19x से गिरकर 7x) ने नाममात्र कॉर्पोरेट आय वृद्धि को पछाड़ दिया।",
          "मूल्य-निर्धारण शक्ति वाले नकदी प्रवाह और अल्पकालिक फ्लोटिंग बिलों ने विकल्प सुरक्षित रखे।",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9-महीने की ट्रेजरी बिल परिचालन सुरक्षा परत अलग रखना",
        assetOrDomain: "संप्रभु तरलता",
        thesis:
          "अल्पकालिक संप्रभु यील्ड लॉक करने से घरेलू रनवे इक्विटी गिरावट सहसंबंध से सुरक्षित रहता है।",
        falsificationTrigger:
          "वास्तविक CPI उछाल से बिना नाममात्र वृद्धि के अल्पकालिक वास्तविक यील्ड -1.5% से नीचे चली जाए।",
        preMortemScenario:
          "यदि जोखिम संपत्तियां +25% बढ़ती हैं तो अवसर लागत के कारण रिजर्व समय से पहले तोड़ने का प्रलोभन।",
        postMortemNotes:
          "चौथी तिमाही की अस्थिरता वृद्धि के दौरान 100% रिजर्व अनुशासन बनाए रखा।",
      },
      "dec-seed-103": {
        title: "22% भार से अधिक केंद्रित सेमीकंडक्टर बीटा को कम करना",
        assetOrDomain: "सार्वजनिक इक्विटी",
        thesis:
          "एकल-क्षेत्र सहसंबंध आघात से बचने के लिए अनपेक्षित बहाव को वापस 12% सीमा पर पुनर्संतुलित करना।",
        falsificationTrigger:
          "बढ़ते सकल मार्जिन के साथ सेक्टर का फॉरवर्ड EV/EBIT 18x से नीचे संकुचित हो जाए।",
        preMortemScenario:
          "बेचा गया हिस्सा बिक्री के बाद +30% और बढ़ जाए, जिससे FOMO के कारण पुनः प्रवेश की इच्छा हो।",
      },
      "dec-seed-102": {
        title: "लगातार 3 सप्ताह की तेजी के बाद हाई-बीटा ब्रेकआउट का पीछा",
        assetOrDomain: "रणनीतिक मोमेंटम",
        thesis:
          "ATR के विरुद्ध आकार तय किए बिना निरंतरता की उम्मीद में रैली के मध्य में प्रवेश किया।",
        falsificationTrigger:
          "20-दिवसीय वास्तविक अस्थिरता बैंड के नीचे बंद होना।",
        preMortemScenario:
          "औसत-प्रत्यावर्तन गिरावट 9 दिनों के भीतर -14% पर स्थिति को स्टॉप-आउट कर देगी।",
        postMortemNotes:
          "6 सत्रों में असत्य-सिद्धि ट्रिगर हिट हुआ। प्री-मॉर्टम नियम के अनुसार यांत्रिक रूप से बाहर निकलकर हानि सीमित की।",
      },
      "dec-seed-101": {
        title: "पूंजीगत व्यय से पहले 11.4% फ्लोटिंग क्रेडिट लाइन समाप्त करना",
        assetOrDomain: "देयता प्रबंधन",
        thesis:
          "गारंटीकृत जोखिम-मुक्त 11.4% बाधा दर अनिश्चित इक्विटी जोखिम प्रीमियम पर हावी है।",
        falsificationTrigger:
          "4.5% निश्चित APR से कम पर पुनर्वित्त उपलब्ध हो जाए।",
        preMortemScenario:
          "यदि नकदी रिजर्व 5 महीने के खर्च से नीचे गिरता है तो अस्थायी तरलता में गिरावट।",
      },
    },
  },
  th: {
    regimes: {
      baseline_expansion: {
        name: "ฐานเงินเฟ้อลดลงอย่างเป็นระเบียบ",
        summary:
          "เงินเฟ้ออยู่ภายใต้การควบคุม สินเชื่อมีเสถียรภาพ และความผันผวนของหุ้นอยู่ในระดับปานกลางโดยไม่มีการลดหนี้เชิงระบบ",
        historicalAnalogue: "การขยายตัวความผันผวนต่ำปี 2017",
      },
      stagflation_squeeze: {
        name: "แรงกดดันอัตรากำไรจากภาวะ Stagflation",
        summary:
          "เงินเฟ้อด้านต้นทุนที่ยืดเยื้อกัดกร่อนอำนาจซื้อที่แท้จริง ขณะที่ธนาคารกลางคงอัตราดอกเบี้ยนโยบายตึงตัว",
        historicalAnalogue: "1973–1974 / หุ้น-พันธบัตรร่วงคู่ปี 2022",
      },
      credit_crunch_tail: {
        name: "วิกฤตสินเชื่อเชิงระบบและการลดภาระหนี้",
        summary:
          "การกู้ยืมระหว่างธนาคารหยุดชะงัก ส่วนต่างเครดิตพุ่งสูง สินทรัพย์ขาดสภาพคล่องถูกหักส่วนลดรุนแรง และการจ้างงานหดตัว",
        historicalAnalogue: "วิกฤต Repo และหลักประกันไตรมาส 4 ปี 2008",
      },
      sovereign_yield_shock: {
        name: "ภาวะช็อกผลตอบแทนพันธบัตรรัฐบาลและดอกเบี้ย",
        summary:
          "อัตราผลตอบแทนพันธบัตรระยะยาวพุ่งขึ้นฉับพลัน ลงโทษทั้งพอร์ตดูเรชันยาวและหนี้ดอกเบี้ยลอยตัวพร้อมกัน",
        historicalAnalogue: "วิกฤตพันธบัตร 1994 / วิกฤต LDI อังกฤษปี 2022",
      },
      deflationary_shock: {
        name: "ภาวะช็อกอุปสงค์เฉียบพลันและสภาพคล่องแช่แข็ง",
        summary:
          "กระแสเงินสดหยุดชะงักกะทันหันบีบให้ผู้ที่ใช้เลเวอเรจต้องเทขายสินทรัพย์คุณภาพในราคาขาดทุน",
        historicalAnalogue: "การแห่ถือเงินสดมีนาคม 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "ความเกลียดชังการขาดทุนและความไม่สมมาตร",
        scenario:
          "สินทรัพย์หลักร่วงลง 22% หลังผลประกอบการต่ำกว่าคาด แต่สมมติฐานกระแสเงินสด 5 ปียังคงสมบูรณ์",
        prompt: "คุณจะบริหารการจัดสรรเงินทุนอย่างไรใน 48 ชั่วโมงข้างหน้า?",
        options: {
          la_01_a: "ขายล้างพอร์ตทั้งหมดทันทีเพื่อหยุดความเจ็บปวดทางจิตใจ",
          la_01_b: "ถืออยู่เฉยๆ โดยเปิดเช็กราคาทุก 15 นาที",
          la_01_c: "ตรวจสอบเกณฑ์หักล้างสมมติฐานใหม่ก่อนเพิ่มหรือลดขนาดสถานะ",
        },
      },
      la_02: {
        axisLabel: "ความเกลียดชังการขาดทุนและความไม่สมมาตร",
        scenario:
          "คุณถือ 2 สถานะ: สินทรัพย์ A กำไร +38% สินทรัพย์ B ขาดทุน -29% คุณต้องใช้เงินสด $15,000 ทันที",
        prompt: "หากไม่มีข้อมูลพื้นฐานใหม่ คุณจะขายสถานะใด?",
        options: {
          la_02_a: "ขายเฉพาะสินทรัพย์ A เพื่อล็อก 'กำไรที่แน่นอน'",
          la_02_b: "ขาย A และ B อย่างละครึ่งโดยไม่สนใจมูลค่าคาดหวังในอนาคต",
          la_02_c: "จัดอันดับตามผลตอบแทนคาดหวังและภาษี โดยไม่ยึดติดต้นทุนเดิม",
        },
      },
      la_03: {
        axisLabel: "ความเกลียดชังการขาดทุนและความไม่สมมาตร",
        scenario:
          "การโยนเหรียญลงทุนให้ผลตอบแทน +150% เมื่อออกหัว และ -50% เมื่อออกก้อย (ค่าคาดหวัง +50%)",
        prompt: "ที่ขนาด 3% ของพอร์ต คุณจัดการการเดิมพันอิสระซ้ำๆ นี้อย่างไร?",
        options: {
          la_03_a: "ปฏิเสธเพราะความเจ็บจากการเสีย 50% หนักกว่าความสุขที่ได้ 150%",
          la_03_b: "ลองเล่นครั้งเดียว แล้วหยุดทันทีหากครั้งแรกขาดทุน",
          la_03_c: "ดำเนินการซ้ำอย่างเป็นระบบด้วยสัดส่วน Fractional Kelly",
        },
      },
      hb_01: {
        axisLabel: "อคติเหตุการณ์ล่าสุดและพฤติกรรมฝูงชน",
        scenario:
          "สินทรัพย์ประเภทหนึ่งเติบโตทบต้น +42% ต่อปีต่อเนื่อง 3 ปี และครองพื้นที่สื่อกระแสหลัก",
        prompt: "ผลงานล่าสุดมีอิทธิพลต่อโมเดลการจัดสรรของคุณอย่างไร?",
        options: {
          hb_01_a: "เพิ่มน้ำหนักอย่างดุดันเพื่อไม่ให้ตกรถการเปลี่ยนแปลงครั้งใหญ่",
          hb_01_b: "ปรับน้ำหนักให้เท่าเกณฑ์มาตรฐานเพื่อไม่ให้แพ้คนส่วนใหญ่",
          hb_01_c: "ประเมินการขยายตัวของระดับมูลค่าและผลตอบแทนคาดหวัง IRR ในอนาคต",
        },
      },
      hb_02: {
        axisLabel: "อคติเหตุการณ์ล่าสุดและพฤติกรรมฝูงชน",
        scenario:
          "นักวิเคราะห์มหภาคชื่อดัง 3 รายทำนายพร้อมกันว่าตลาดจะพังทลายเชิงระบบภายใน 60 วัน",
        prompt: "จะเกิดอะไรขึ้นกับตารางปรับสมดุลพอร์ตที่คุณวางแผนไว้?",
        options: {
          hb_02_a: "ย้าย 80% เป็นเงินสดทันทีจนกว่าตลาดจะกลับมาเป็นขาขึ้น",
          hb_02_b: "หยุดการทยอยลงทุนตามแผนไว้ชั่วคราวเพื่อรอ 'ความชัดเจน'",
          hb_02_c: "ตรวจสภาพคล่องความอยู่รอดก่อน แล้วปฏิบัติตามแถบปรับสมดุลเชิงกลไก",
        },
      },
      hb_03: {
        axisLabel: "อคติเหตุการณ์ล่าสุดและพฤติกรรมฝูงชน",
        scenario:
          "4 รายการล่าสุดของคุณจบลงด้วยการขาดทุนเล็กน้อยแม้จะทำตามเช็กลิสต์ที่รัดกุมแล้วก็ตาม",
        prompt: "คุณปรับกฎความเสี่ยงในรายการที่ 5 อย่างไร?",
        options: {
          hb_03_a: "ละทิ้งระบบเดิมแล้วเปลี่ยนไปใช้กลยุทธ์ที่ทำกำไรสูงสุดเดือนก่อน",
          hb_03_b: "เพิ่มขนาดสถานะเป็นสองเท่าเพื่อเอาคืนความสูญเสีย 4 ครั้งให้เร็ว",
          hb_03_c: "ตรวจสอบขนาดตัวอย่างเทียบกับความแปรปรวนคาดหวังก่อนเปลี่ยนพารามิเตอร์",
        },
      },
      oc_01: {
        axisLabel: "ความมั่นใจเกินจริงและการปรับเทียบ",
        scenario:
          "คุณกำลังกำหนดขนาดสถานะแบบกระจุกตัวที่มีความมั่นใจสูงโดยเชื่อว่าตนมีความได้เปรียบด้านข้อมูล",
        prompt: "คุณกำหนดช่วงความเชื่อมั่นเท่าใดให้กับกรณีฐานของคุณ?",
        options: {
          oc_01_a: "ช่วงแคบ (+/- 5%) พร้อมจัดสรร 35% ของความมั่งคั่งสุทธิสภาพคล่องสูง",
          oc_01_b: "ช่วงปานกลาง (+/- 15%) พร้อมจุดตัดขาดทุนในใจแบบไม่เป็นทางการ",
          oc_01_c: "ช่วงความเชื่อมั่นกว้าง 90% พร้อมเพดานขาดทุนสูงสุดและเงื่อนไข Pre-Mortem",
        },
      },
      oc_02: {
        axisLabel: "ความมั่นใจเกินจริงและการปรับเทียบ",
        scenario:
          "ตลอดปีที่ผ่านมา สถานะที่กระจุกตัวให้ผลตอบแทน +68% ท่ามกลางภาวะสภาพคล่องล้นตลาด",
        prompt: "คุณระบุว่าปัจจัยขับเคลื่อนหลักของผลตอบแทนนั้นมาจากสิ่งใด?",
        options: {
          oc_02_a: "การคัดเลือกและทักษะวิเคราะห์ที่เหนือชั้น; เพิ่มเลเวอเรจเข้าไปอีก",
          oc_02_b: "ส่วนใหญ่เป็นฝีมือโดยมีตลาดช่วยเล็กน้อย; คงสัดส่วนกระจุกตัวไว้ไม่จำกัด",
          oc_02_c: "แยกเบต้าของตลาดออกจากอัลฟ่าเฉพาะตัว แล้วปรับสมดุลกลับสู่งบความเสี่ยง",
        },
      },
      oc_03: {
        axisLabel: "ความมั่นใจเกินจริงและการปรับเทียบ",
        scenario:
          "ก่อนลงเงินในดีลเอกชนที่ขาดสภาพคล่อง มีเพียงตัวเลขคาดการณ์ด้านบวกเท่านั้นที่ถูกนำเสนอ",
        prompt: "ขั้นตอนการวิเคราะห์แรกของคุณคืออะไร?",
        options: {
          oc_03_a: "ยอมรับ IRR กรณีฐานของผู้เสนอขายและลงทุนก่อนปิดรอบ",
          oc_03_b: "หั่นตัวเลข IRR คาดการณ์ลง 20% ตามหลักกะประมาณทั่วไป",
          oc_03_c: "จัดทำ Pre-Mortem อย่างชัดเจนโดยอ้างอิงสถิติอัตราความล้มเหลวฐานในอดีต",
        },
      },
      hd_01: {
        axisLabel: "ความลำเอียงด้านเวลาแบบไฮเพอร์โบลิก",
        scenario:
          "คุณได้รับโบนัสพิเศษ $25,000 ขณะที่เงินสำรองฉุกเฉินยังครอบคลุมค่าใช้จ่ายได้เพียง 3 เดือน",
        prompt: "คุณจัดสรรเงินก้อนพิเศษนี้อย่างไร?",
        options: {
          hd_01_a: "ยกระดับรายจ่ายประจำด้านไลฟ์สไตล์รายเดือนขึ้นทันที",
          hd_01_b: "ใส่ 100% ลงในสินทรัพย์เก็งกำไรผันผวนสูงเพื่อหวังทวีคูณอย่างรวดเร็ว",
          hd_01_c: "เติมพื้นรองรับตั๋วเงินคลังให้ครบ 6 เดือนก่อน แล้วจัดสรรส่วนเกินตามกลไก",
        },
      },
      hd_02: {
        axisLabel: "ความลำเอียงด้านเวลาแบบไฮเพอร์โบลิก",
        scenario:
          "เปรียบเทียบ: ทางเลือก X จ่าย 100% ใน 12 เดือน; ทางเลือก Y ทบต้นเงียบๆ 11% ต่อปีเป็นเวลา 15 ปี",
        prompt: "แรงเสียดทานใดที่ทำลายแผนทบต้นระยะยาวของคุณบ่อยที่สุด?",
        options: {
          hd_02_a: "ความเบื่อหน่ายในปีที่ 2–4 ทำให้หันไปไล่ตามกระแสที่เคลื่อนไหวเร็ว",
          hd_02_b: "มองข้ามค่าธรรมเนียมรายปี (1.5%+) เพราะดูเล็กน้อยในรายงานปีแรก",
          hd_02_c: "ไม่มี — ฉันวางระบบอัตโนมัติให้แกนทบต้นและจำกัดวงเงินเก็งกำไรแยกไว้ต่างหาก",
        },
      },
      hd_03: {
        axisLabel: "ความลำเอียงด้านเวลาแบบไฮเพอร์โบลิก",
        scenario:
          "หนี้ระยะสั้นดอกเบี้ย 19% ต่อปี วางอยู่คู่กับโอกาสลงทุนที่อ้างผลตอบแทนคาดหวัง 14% ต่อปี",
        prompt: "การจัดการหนี้สินเทียบกับสินทรัพย์ใดมีลำดับความสำคัญทางคณิตศาสตร์?",
        options: {
          hd_03_a: "จ่ายขั้นต่ำหนี้ 19% เพื่อเก็บเงินสดไว้ไล่ล่าผลตอบแทนคาดหวัง 14%",
          hd_03_b: "แบ่งเงินสด 50/50 ระหว่างโปะหนี้กับโอกาสเก็งกำไร",
          hd_03_c: "ปิดหนี้ส่วนต่างติดลบแน่นอน 19% ทันทีหลังจากมีสภาพคล่องขั้นต่ำ",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "เออร์โกดิกซิตีและความพินาศแบบไม่เชิงเส้น",
        coreMechanism:
          "นักลงทุนรายบุคคลเดินผ่านเส้นทางเวลาต่อเนื่องเพียงเส้นเดียว ไม่ใช่ค่าเฉลี่ยของ 1,000 จักรวาลคู่ขนาน กลยุทธ์ที่คาดหวัง +15% แต่เสี่ยงล้มละลายปีละ 5% ย่อมลู่เข้าสู่ศูนย์อย่างหลีกเลี่ยงไม่ได้",
        failureMode:
          "การอ้างค่าเฉลี่ยอุตสาหกรรมหรือผลทดสอบย้อนหลังที่ใช้เลเวอเรจมาสร้างความชอบธรรมให้ขนาดพอร์ตที่เสี่ยงถูกบังคับขาย",
        tacticalProtocol:
          "จำกัดความเสียหายสูงสุดต่อหนึ่งสมมติฐานเพื่อให้อย่างน้อย 12 เดือนของเงินสำรองสภาพคล่องยังคงปลอดภัยในภาวะวิกฤต",
      },
      fractional_kelly: {
        title: "การกำหนดขนาดสถานะแบบ Fractional Kelly",
        coreMechanism:
          "Full Kelly จะสูงสุดก็ต่อเมื่อทราบความได้เปรียบโดยไร้ความคลาดเคลื่อน ครึ่งหนึ่งของ Kelly ให้การเติบโต 75% พร้อมลดความแปรปรวนลง 50%",
        failureMode:
          "ประเมินโอกาสชนะสูงเกินจริงในตลาดขาขึ้นจนเดิมพันเกินยอดโค้ง ทำให้ขนาดใหญ่ขึ้นกลับทำลายความมั่งคั่ง",
        tacticalProtocol:
          "ห้ามจัดสรรเกิน 0.50x ของ Kelly โดยนัย และลดโอกาสชนะที่ประเมินลง 25% เมื่อค่าสหสัมพันธ์เกิน 0.60",
      },
      prospect_asymmetry: {
        title: "ทฤษฎีความคาดหวังและความไม่สมมาตรการตัดสินใจ",
        coreMechanism:
          "มนุษย์เจ็บปวดจากการขาดทุนราว 2.25 เท่าของความสุขจากกำไรที่เท่ากัน ทำให้มักขายตัวชนะเร็วเกินไปและกอดตัวแพ้ไว้รอคืนทุน",
        failureMode:
          "พอร์ตกลายเป็นแหล่งสะสมสินทรัพย์ด้อยคุณภาพ ขณะที่ตัวขับเคลื่อนทบต้นที่ดีที่สุดถูกตัดทอนเร็วเพื่อความสบายใจ",
        tacticalProtocol:
          "ประเมินทุกสินทรัพย์ที่ถือใหม่ทุกวันเสมือนเพิ่งนำเงินสดเข้าซื้อวันนี้ ราคาทุนในอดีตไม่มีความหมาย",
      },
      base_rate_neglect: {
        title: "มุมมองภายนอกและการปรับเทียบอัตราฐาน",
        coreMechanism:
          "ผู้ตัดสินใจมักสร้างเรื่องราว 'มุมมองภายใน' ที่น่าเชื่อถือรอบดีลเฉพาะหน้า โดยละเลยอัตราความสำเร็จเชิงสถิติของกรณีคล้ายคลึงในอดีต",
        failureMode:
          "ให้โอกาสสำเร็จ 70% แก่โครงการระยะเริ่มต้นทั้งที่กลุ่มอ้างอิงจริงประสบความสำเร็จต่ำกว่า 15%",
        tacticalProtocol:
          "บังคับให้กรอกอัตราฐานของกลุ่มอ้างอิงในทุกรายการ Pre-Mortem ก่อนคำนวณมูลค่าคาดหวัง",
      },
      convexity_concavity: {
        title: "ความนูนของผลตอบแทน เทียบกับความเว้าของการขายความผันผวน",
        coreMechanism:
          "โครงสร้างนูนจำกัดผลขาดทุนแต่เปิดรับขาขึ้นไม่จำกัดเมื่อความผันผวนพุ่ง โครงสร้างเว้าให้ผลตอบแทนสม่ำเสมอจนเหตุการณ์สุดขั้วเพียงครั้งเดียวกวาดล้างกำไรหลายปี",
        failureMode:
          "เข้าใจผิดว่าความผันผวนต่ำในอดีตหรือ Sharpe Ratio สูงในตลาดสงบหมายถึงความเสี่ยงเชิงโครงสร้างต่ำ",
        tacticalProtocol:
          "ตรวจสอบสินทรัพย์สร้างรายได้เพื่อหาความเสี่ยง Short-Put แฝง ข้อจำกัดการไถ่ถอน หรือเงื่อนไขพันธสัญญาหนี้",
      },
      minsky_instability: {
        title: "วัฏจักรความไม่มั่นคงทางการเงินของมินสกี",
        coreMechanism:
          "เสถียรภาพมหภาคที่ยาวนานทำให้ผู้ให้กู้และผู้กู้บีบส่วนเผื่อความปลอดภัย ย้ายจากสินเชื่อป้องกันความเสี่ยงสู่สินเชื่อเก็งกำไรและพอนซี",
        failureMode:
          "สมมติว่าสินเชื่อจะยังคงหาได้ง่ายระหว่างภาวะช็อกดอกเบี้ย ทำให้หนี้ลอยตัวถูกบีบเมื่อมูลค่าหลักประกันลดลง",
        tacticalProtocol:
          "ทดสอบความสามารถในการชำระหนี้ทั้งส่วนบุคคลและธุรกิจภายใต้ภาวะดอกเบี้ยลอยตัวพุ่งขึ้น +350 bps",
      },
      liquidity_spirals: {
        title: "วงจรหลักประกันและส่วนลดขั้นที่สอง",
        coreMechanism:
          "ในวิกฤตเชิงระบบ ค่าสหสัมพันธ์สินทรัพย์จะพุ่งเข้าหา 1.0 ไม่ใช่เพราะพื้นฐานเหมือนกัน แต่เพราะกองทุนต้องเทขายทุกอย่างที่มีสภาพคล่องเพื่อวางมาร์จิ้น",
        failureMode:
          "พึ่งพาสินทรัพย์เสี่ยงที่อ้างว่า 'ไม่สัมพันธ์กัน' เป็นเงินสำรองฉุกเฉินระหว่างภาวะลดหนี้รุนแรง",
        tacticalProtocol:
          "แยกสภาพคล่องเพื่อความอยู่รอดไว้ในตั๋วเงินคลังระยะสั้นหรือเงินสดมีประกันเท่านั้น ให้เครดิตฉุกเฉินแก่สินทรัพย์เสี่ยงเป็นศูนย์",
      },
      hyperbolic_drag: {
        title: "การกัดกร่อนจากความลำเอียงด้านเวลาแบบไฮเพอร์โบลิก",
        coreMechanism:
          "อัตราคิดลดของมนุษย์ดิ่งลงอย่างชันระหว่าง 'ตอนนี้' กับ 'เดือนหน้า' อธิบายว่าทำไมแผน 20 ปีจึงมักพังทลายในปีที่ 3",
        failureMode:
          "สละเส้นทางทบต้น IRR สูงเพื่อความพึงพอใจฉับพลัน ค่าครองชีพที่ขยายตัวเร็ว หรือค่าธรรมเนียมรั่วไหลเรื้อรัง",
        tacticalProtocol:
          "ผูกมัดกฎปรับสมดุลไว้ล่วงหน้าและบังคับใช้ระยะเวลาทบทวน 72 ชั่วโมงในสมุดบันทึกก่อนปรับพอร์ตระยะยาว",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "วงจรหักลดมูลค่า Repo ปี 2008 และการระเหยของแหล่งทุนขายส่ง",
        era: "2007–2009",
        executiveAbstract:
          "การที่ส่วนลดหลักประกันข้ามคืนพุ่งจาก 0–2% เป็น 45%+ ในตราสารหนี้ซับซ้อน เปลี่ยนงบดุลที่ดูมั่นคงเป็นผู้ถูกบังคับขายใน 72 ชั่วโมง",
        metricLabels: [
          "การเปลี่ยนแปลงส่วนลด Tri-Party",
          "การปรับตัวลงสูงสุดของ S&P 500",
          "ส่วนต่างเครดิตขยายตัว (HY)",
          "สหสัมพันธ์ข้ามสินทรัพย์",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "ความไม่สอดคล้องของอายุ: หนี้สินระยะสั้นข้ามคืนถูกใช้ระดมทุนสำหรับหลักประกันซับซ้อนระยะยาว",
          "ความเป็นวงจรตามมาร์จิ้น: ราคาตลาดที่ลดลงกระตุ้นให้เรียกส่วนลดสูงขึ้น เร่งการขาดแคลนเงินทุน",
          "ความชะงักงันทางพฤติกรรม: คณะกรรมการยึดติดอันดับเครดิตเดิมจนชะลอการรับรู้ขาดทุนกระทั่งผู้ซื้อหายหมด",
        ],
      },
      brief_disposition_retail: {
        title: "ผลกระทบการจัดจำหน่ายและการไล่ล่าแกมมาเชิงลบในรายย่อย",
        era: "2020–2022",
        executiveAbstract:
          "การวิเคราะห์เชิงประจักษ์แสดงให้เห็นว่าการรีบขายทำกำไรและถัวเฉลี่ยตัวขาดทุนสร้างแรงฉุดทางพฤติกรรม -4.8% ต่อปี",
        metricLabels: [
          "แรงฉุดจังหวะเวลาต่อปี",
          "อัตราส่วนถือตัวชนะต่อตัวแพ้",
          "แรงฉุดค่าธรรมเนียมและ Slippage",
          "ช่องว่างทบต้น 10 ปี ($100k)",
        ],
        metricValues: ["-4.80% / ปี", "0.58x", "-1.95% / ปี", "-$91,400"],
        mechanicsBreakdown: [
          "ความเกลียดชังการขาดทุนผลักดันให้เก็บกำไรเล็กๆ +8% แต่ปล่อยให้การขาดทุน -40% ลุกลาม",
          "พฤติกรรมฝูงชนจุดสูงสุดของความผันผวนทำให้นักลงทุนซื้อความนูนในราคาแพงก่อนความผันผวนลดลง",
          "เงื่อนไขหักล้างที่กำหนดล่วงหน้าลดความแปรปรวนฝั่งขาดทุนรุนแรงได้กว่า 41%",
        ],
      },
      brief_uk_ldi_2022: {
        title: "วิกฤตมาร์จิ้น LDI พันธบัตรอังกฤษปี 2022 และกับดักความนูน",
        era: "กันยายน 2022",
        executiveAbstract:
          "เมื่ออัตราผลตอบแทนพันธบัตรรัฐบาลที่ 'ไร้ความเสี่ยง' พุ่ง 130 bps ในสี่วันทำการ กองทุนบำเหน็จบำนาญ LDI ที่ใช้เลเวอเรจก็ขาดหลักประกันทันที",
        metricLabels: [
          "ผลตอบแทน Gilt 30 ปีพุ่ง (4 วัน)",
          "ราคากิลต์ระยะยาวร่วงลง",
          "เลเวอเรจแฝงใน LDI",
          "กรอบเวลาสภาพคล่องฉุกเฉิน",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 ชม."],
        mechanicsBreakdown: [
          "ช่วงความผันผวนต่ำทำให้ผู้ดูแลมองพันธบัตรอายุ 30 ปีเป็นหลักประกันเสี่ยงต่ำแม้มีความนูนสูงมาก",
          "กองทุนรวม LDI ขาดความคล่องตัวในการเรียกเงินสดจากบริษัทผู้สนับสนุนทันกำหนด 24 ชั่วโมง",
          "นำไปสู่การเทขายบังคับในตลาดพันธบัตรรัฐบาลเองจนธนาคารกลางต้องเข้าแทรกแซง",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: ความมั่นใจในโมเดลเกินจริงและความมืดบอดของ VaR",
        era: "สิงหาคม–กันยายน 1998",
        executiveAbstract:
          "เลเวอเรจ 25:1 เปลี่ยนกลยุทธ์อาร์บิทราจเชิงสถิติให้กลายเป็นวิกฤตสภาพคล่องได้อย่างไรเมื่อรัสเซียผิดนัดชำระหนี้",
        metricLabels: [
          "เลเวอเรจในงบดุล",
          "ความคลาดเคลื่อนรายวันของ VaR",
          "การลดลงสูงสุดของส่วนทุน",
          "มูลค่าอ้างอิงนอกงบดุล",
        ],
        metricValues: ["25.4x", "8.3 ซิกมา", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "โมเดล VaR แบบเกาส์เซียนสมมติว่าเมทริกซ์ความแปรปรวนร่วมในอดีตคงที่แม้ในภาวะวิกฤต",
          "สถานะที่เป็นที่นิยมล้นตลาดทำให้ทุกโต๊ะเทรดคู่แข่งต้องปิดส่วนต่างราคาเดียวกันพร้อมกัน",
          "พิสูจน์ว่าความได้เปรียบเชิงสถิติที่ไร้เงินสำรองความอยู่รอดมีความเปราะบางทางคณิตศาสตร์",
        ],
      },
      brief_1970s_stagflation: {
        title: "ภาพลวงตาเชิงตัวเงิน vs. การกัดกร่อนอำนาจซื้อแท้จริง (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "ชำแหละภาพลวงตาทางการเงิน: ผลตอบแทนหุ้นเชิงตัวเงินที่ทรงตัวท่ามกลางเงินเฟ้อ 7–11% ทำลายอำนาจซื้อจริงไปกว่า 48% อย่างเงียบงัน",
        metricLabels: [
          "การพุ่งขึ้นสะสมของ CPI",
          "หุ้นร่วงแท้จริง (1973-74)",
          "อัตราดอกเบี้ยนโยบายสูงสุด",
          "ผลตอบแทนพันธบัตรแท้จริง",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% เฉลี่ย"],
        mechanicsBreakdown: [
          "นักลงทุนที่ยึดติดยอดเงินในบัญชีไม่ปรับอัตราการใช้จ่ายและผลตอบแทนขั้นต่ำตามการเสื่อมค่าของเงิน",
          "การหดตัวของระดับมูลค่า (P/E ร่วงจาก 19x เหลือ 7x) กลบการเติบโตของกำไรบริษัทเชิงตัวเงิน",
          "กระแสเงินสดที่มีอำนาจกำหนดราคาและตั๋วเงินดอกเบี้ยลอยตัวระยะสั้นช่วยรักษาทางเลือกไว้ได้",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "กันสำรองพื้นปฏิบัติการตั๋วเงินคลัง 9 เดือน",
        assetOrDomain: "สภาพคล่องภาครัฐ",
        thesis:
          "การล็อกผลตอบแทนพันธบัตรระยะสั้นช่วยแยกความอยู่รอดของครัวเรือนออกจากสหสัมพันธ์ตลาดหุ้นขาลง",
        falsificationTrigger:
          "อัตราเงินเฟ้อที่เกิดขึ้นจริงดันผลตอบแทนที่แท้จริงระยะสั้นต่ำกว่า -1.5% โดยไม่มีการปรับขึ้นดอกเบี้ย",
        preMortemScenario:
          "ต้นทุนค่าเสียโอกาสหากสินทรัพย์เสี่ยงพุ่ง +25% จนล่อใจให้ถอนเงินสำรองก่อนกำหนด",
        postMortemNotes:
          "รักษาวินัยเงินสำรองครบ 100% ตลอดช่วงความผันผวนสูงในไตรมาส 4",
      },
      "dec-seed-103": {
        title: "ลดน้ำหนักเบต้าเซมิคอนดักเตอร์ที่กระจุกตัวเกิน 22%",
        assetOrDomain: "หุ้นจดทะเบียน",
        thesis:
          "ปรับสมดุลสัดส่วนที่ล้นโดยไม่ตั้งใจกลับสู่เพดาน 12% เพื่อหลีกเลี่ยงแรงกระแทกเชิงกลุ่มอุตสาหกรรมเดียว",
        falsificationTrigger:
          "อัตราส่วน EV/EBIT คาดการณ์ของกลุ่มลดต่ำกว่า 18x พร้อมอัตรากำไรขั้นต้นขยายตัว",
        preMortemScenario:
          "สัดส่วนที่ขายไปพุ่งต่ออีก +30% จนกระตุ้นอารมณ์ FOMO อยากซื้อกลับคืน",
      },
      "dec-seed-102": {
        title: "ไล่ราคาทะลุแนวต้านเบต้าสูงหลังปรับขึ้น 3 สัปดาห์ติด",
        assetOrDomain: "โมเมนตัมเชิงกลยุทธ์",
        thesis:
          "เข้าซื้อกลางรอบขาขึ้นโดยคาดหวังว่าจะไปต่อโดยไม่คำนวณขนาดสถานะเทียบกับ ATR",
        falsificationTrigger:
          "ราคาปิดต่ำกว่ากรอบความผันผวนที่เกิดขึ้นจริง 20 วัน",
        preMortemScenario:
          "การย่อตัวกลับสู่ค่าเฉลี่ยตัดขาดทุนที่ -14% ภายใน 9 วัน",
        postMortemNotes:
          "แตะเงื่อนไขหักล้างใน 6 วันทำการ ออกสถานะตามกลไก Pre-Mortem เพื่อจำกัดความเสียหาย",
      },
      "dec-seed-101": {
        title: "ปิดวงเงินสินเชื่อดอกเบี้ยลอยตัว 11.4% ก่อนลงทุนขยายทุน",
        assetOrDomain: "การบริหารหนี้สิน",
        thesis:
          "ผลตอบแทนปลอดความเสี่ยงที่แน่นอน 11.4% เหนือกว่าส่วนชดเชยความเสี่ยงหุ้นที่ไม่แน่นอน",
        falsificationTrigger:
          "มีสินเชื่อรีไฟแนนซ์ดอกเบี้ยคงที่ต่ำกว่า 4.5% ต่อปี",
        preMortemScenario:
          "สภาพคล่องลดลงชั่วคราวหากเงินสดสำรองต่ำกว่าค่าใช้จ่าย 5 เดือน",
      },
    },
  },
};
