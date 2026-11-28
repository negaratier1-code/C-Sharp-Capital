import type { LanguageCode } from "./translations";

export interface LegalAndWorkspaceStrings {
  footerBtnLabel: string;
  modalTitle: string;
  modalSubtitle: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  privacyTitle: string;
  privacyBody: string;
  licensingTitle: string;
  licensingBody: string;
  cleanWorkspaceTitle: string;
  cleanWorkspaceDesc: string;
  cleanWorkspaceBtn: string;
  cleanWorkspaceConfirm: string;
  cleanWorkspaceFeedback: string;
  closeLabel: string;
}

const EN_LEGAL: LegalAndWorkspaceStrings = {
  footerBtnLabel: "Terms & Financial Disclaimer",
  modalTitle: "Public Disclosures, Terms & Local Custody",
  modalSubtitle:
    "C-Sharp Capital operates strictly as quantitative decision-support software under 100% client-side custody.",
  disclaimerTitle: "1. Educational & Analytical Software Notice",
  disclaimerBody:
    "All compound simulations, macro stress regimes, cognitive bias scores, mental models, and forensic case studies are deterministic analytical models for educational and self-audit purposes only. Nothing in this terminal constitutes registered investment, tax, or legal advice. Always verify assumptions with qualified fiduciaries before allocating capital.",
  privacyTitle: "2. Zero-Telemetry Privacy Policy",
  privacyBody:
    "C-Sharp Capital runs entirely inside your browser with zero tracking cookies, zero analytics pixels, and zero remote databases. Your balance-sheet inputs, bias diagnostics, and pre-mortem decision logs are saved strictly in local browser storage (localStorage). Export a JSON backup before clearing site data or switching devices.",
  licensingTitle: "3. Whop Commercial Licensing & Access",
  licensingBody:
    "Checkout for Tactical Pass ($26.99 one-time) and Forensic Lab ($7.99/mo subscription) is processed externally via Whop as merchant of record. After purchase, retrieve your unique Whop Software license key from your Whop dashboard and activate it locally in the terminal.",
  cleanWorkspaceTitle: "Start Clean Personal Workspace",
  cleanWorkspaceDesc:
    "Remove preloaded reference entries and reset diagnostic answers so you can record strictly personal decisions.",
  cleanWorkspaceBtn: "Clear Reference Entries",
  cleanWorkspaceConfirm: "Confirm Clean Slate",
  cleanWorkspaceFeedback:
    "Reference entries cleared. Workspace is ready for your personal decisions.",
  closeLabel: "Close",
};

export const LEGAL_TRANSLATIONS: Record<LanguageCode, LegalAndWorkspaceStrings> = {
  en: EN_LEGAL,
  id: {
    footerBtnLabel: "Ketentuan & Disclaimer Finansial",
    modalTitle: "Pengungkapan Publik, Ketentuan & Kustodi Lokal",
    modalSubtitle:
      "C-Sharp Capital beroperasi sepenuhnya sebagai perangkat lunak pendukung keputusan kuantitatif dengan 100% kustodi sisi klien.",
    disclaimerTitle: "1. Pemberitahuan Perangkat Lunak Edukatif & Analitis",
    disclaimerBody:
      "Seluruh simulasi kompon, skenario stres makro, skor bias kognitif, model mental, dan studi kasus forensik merupakan model analitis deterministik untuk tujuan edukasi serta audit mandiri. Konten terminal ini bukan nasihat investasi, pajak, atau hukum berlisensi. Selalu validasi asumsi Anda sebelum mengalokasikan modal.",
    privacyTitle: "2. Kebijakan Privasi Nol-Telemetri",
    privacyBody:
      "C-Sharp Capital berjalan sepenuhnya di browser Anda tanpa cookie pelacakan, tanpa piksel analitik, dan tanpa basis data jarak jauh. Seluruh input neraca, diagnostik bias, dan catatan keputusan pre-mortem hanya tersimpan di localStorage browser Anda. Ekspor cadangan JSON sebelum menghapus data browser atau berpindah perangkat.",
    licensingTitle: "3. Lisensi Komersial Whop & Akses",
    licensingBody:
      "Pembayaran Tactical Pass ($26.99 sekali bayar) dan Forensic Lab ($7.99/bulan) diproses secara eksternal melalui Whop. Setelah pembelian selesai, salin kunci lisensi unik dari dashboard Whop Anda dan aktifkan langsung di terminal ini.",
    cleanWorkspaceTitle: "Mulai Ruang Kerja Pribadi Kosong",
    cleanWorkspaceDesc:
      "Hapus entri referensi bawaan dan atur ulang jawaban diagnostik agar Anda dapat mulai mencatat keputusan pribadi Anda sendiri.",
    cleanWorkspaceBtn: "Hapus Entri Referensi",
    cleanWorkspaceConfirm: "Konfirmasi Kosongkan",
    cleanWorkspaceFeedback:
      "Entri referensi dihapus. Ruang kerja siap untuk catatan keputusan pribadi Anda.",
    closeLabel: "Tutup",
  },
  zh: {
    ...EN_LEGAL,
    footerBtnLabel: "条款与财务免责声明",
    modalTitle: "公开披露、使用条款与本地托管声明",
    modalSubtitle: "C-Sharp Capital 严格作为纯客户端托管的量化决策辅助软件运行。",
    disclaimerTitle: "1. 教育与量化分析软件声明",
    disclaimerBody:
      "所有复利模拟、宏观压力情景、认知偏差评分和案例研究均为确定性分析模型，仅供教育和自我审计使用，不构成任何持牌投资、税务或法律建议。",
    privacyTitle: "2. 零遥测隐私政策",
    privacyBody:
      "C-Sharp Capital 完全在您的浏览器本地运行，不使用跟踪 Cookie 或远程数据库。切换设备或清理浏览器前，请先导出 JSON 备份。",
    licensingTitle: "3. Whop 商业授权与访问",
    licensingBody:
      "Tactical Pass（一次性 $26.99）与 Forensic Lab（月订阅 $7.99/月）均通过 Whop 官方结账处理。购买后请在 Whop 控制台复制您的唯一授权密钥并在此激活。",
    cleanWorkspaceTitle: "开启纯净个人工作区",
    cleanWorkspaceBtn: "清除参考示例条目",
    cleanWorkspaceConfirm: "确认清空工作区",
    cleanWorkspaceFeedback: "参考条目已清除，可开始记录您的个人决策。",
    closeLabel: "关闭",
  },
  es: {
    ...EN_LEGAL,
    footerBtnLabel: "Términos y Aviso Financiero",
    modalTitle: "Divulgaciones Públicas, Términos y Custodia Local",
    disclaimerTitle: "1. Aviso de Software Analítico y Educativo",
    privacyTitle: "2. Política de Privacidad Cero Telemetría",
    licensingTitle: "3. Licencias Comerciales vía Whop",
    cleanWorkspaceTitle: "Iniciar Espacio Personal Limpio",
    cleanWorkspaceBtn: "Borrar Entradas de Referencia",
    cleanWorkspaceConfirm: "Confirmar Limpieza",
    cleanWorkspaceFeedback: "Entradas de referencia eliminadas. Listo para sus decisiones personales.",
    closeLabel: "Cerrar",
  },
  fr: {
    ...EN_LEGAL,
    footerBtnLabel: "Conditions & Avertissement Financier",
    modalTitle: "Mentions Publiques, Conditions & Conservation Locale",
    disclaimerTitle: "1. Logiciel Éducatif et Analytique",
    privacyTitle: "2. Politique de Confidentialité Zéro Télémétrie",
    licensingTitle: "3. Licences Commerciales via Whop",
    cleanWorkspaceTitle: "Démarrer un Espace Personnel Vierge",
    cleanWorkspaceBtn: "Effacer les Entrées de Référence",
    cleanWorkspaceConfirm: "Confirmer l'Effacement",
    cleanWorkspaceFeedback: "Entrées de référence supprimées. Espace prêt pour vos décisions.",
    closeLabel: "Fermer",
  },
  de: {
    ...EN_LEGAL,
    footerBtnLabel: "Nutzungsbedingungen & Finanz-Disclaimer",
    modalTitle: "Öffentliche Hinweise, Bedingungen & Lokale Verwahrung",
    disclaimerTitle: "1. Hinweis zu Analyse- & Bildungssoftware",
    privacyTitle: "2. Null-Telemetrie-Datenschutzrichtlinie",
    licensingTitle: "3. Kommerzielle Lizenzierung über Whop",
    cleanWorkspaceTitle: "Leeren Persönlichen Arbeitsbereich Starten",
    cleanWorkspaceBtn: "Referenzeinträge Entfernen",
    cleanWorkspaceConfirm: "Löschen Bestätigen",
    cleanWorkspaceFeedback: "Referenzeinträge entfernt. Arbeitsbereich bereit für eigene Einträge.",
    closeLabel: "Schließen",
  },
  hi: {
    ...EN_LEGAL,
    footerBtnLabel: "शर्तें और वित्तीय अस्वीकरण",
    modalTitle: "सार्वजनिक प्रकटीकरण, शर्तें और स्थानीय गोपनीयता",
    cleanWorkspaceTitle: "नया व्यक्तिगत कार्यक्षेत्र शुरू करें",
    cleanWorkspaceBtn: "संदर्भ प्रविष्टियाँ साफ़ करें",
    cleanWorkspaceConfirm: "साफ़ करने की पुष्टि करें",
    closeLabel: "बंद करें",
  },
  ar: {
    ...EN_LEGAL,
    footerBtnLabel: "الشروط وإخلاء المسؤولية المالية",
    modalTitle: "الإفصاحات العامة والشروط والحفظ المحلي",
    modalSubtitle: "يعمل C-Sharp Capital كبرنامج دعم قرارات كمي بحفظ محلي بنسبة 100% على جهاز العميل.",
    disclaimerTitle: "1. إشعار البرمجيات التعليمية والتحليلية",
    privacyTitle: "2. سياسة الخصوصية بدون تتبع",
    licensingTitle: "3. التراخيص التجارية عبر Whop",
    cleanWorkspaceTitle: "بدء مساحة عمل شخصية فارغة",
    cleanWorkspaceBtn: "مسح الإدخالات المرجعية",
    cleanWorkspaceConfirm: "تأكيد المسح",
    cleanWorkspaceFeedback: "تم مسح الإدخالات المرجعية. مساحة العمل جاهزة لقراراتك الشخصية.",
    closeLabel: "إغلاق",
  },
  pt: {
    ...EN_LEGAL,
    footerBtnLabel: "Termos e Aviso Financeiro",
    modalTitle: "Divulgações Públicas, Termos e Custódia Local",
    cleanWorkspaceTitle: "Iniciar Espaço Pessoal Limpo",
    cleanWorkspaceBtn: "Limpar Registros de Referência",
    cleanWorkspaceConfirm: "Confirmar Limpeza",
    closeLabel: "Fechar",
  },
  ja: {
    ...EN_LEGAL,
    footerBtnLabel: "利用規約・金融免責事項",
    modalTitle: "公開開示事項・利用規約・ローカル保管ポリシー",
    cleanWorkspaceTitle: "空の個人ワークスペースを開始",
    cleanWorkspaceBtn: "参照エントリを消去",
    cleanWorkspaceConfirm: "消去を確認",
    closeLabel: "閉じる",
  },
  ko: {
    ...EN_LEGAL,
    footerBtnLabel: "이용약관 및 금융 면책 조항",
    modalTitle: "공개 고지, 이용약관 및 로컬 보관 정책",
    cleanWorkspaceTitle: "빈 개인 작업 공간 시작",
    cleanWorkspaceBtn: "참조 항목 지우기",
    cleanWorkspaceConfirm: "초기화 확인",
    closeLabel: "닫기",
  },
  ru: {
    ...EN_LEGAL,
    footerBtnLabel: "Условия и финансовый дисклеймер",
    modalTitle: "Публичное раскрытие, условия и локальное хранение",
    cleanWorkspaceTitle: "Начать с чистого рабочего пространства",
    cleanWorkspaceBtn: "Очистить базовые записи",
    cleanWorkspaceConfirm: "Подтвердить очистку",
    closeLabel: "Закрыть",
  },
  ms: {
    ...EN_LEGAL,
    footerBtnLabel: "Terma & Penafian Kewangan",
    modalTitle: "Pendedahan Awam, Terma & Penjagaan Tempatan",
    cleanWorkspaceTitle: "Mulakan Ruang Kerja Peribadi Kosong",
    cleanWorkspaceBtn: "Padam Entri Rujukan",
    cleanWorkspaceConfirm: "Sahkan Pemadaman",
    closeLabel: "Tutup",
  },
  vi: {
    ...EN_LEGAL,
    footerBtnLabel: "Điều khoản & Miễn trừ Tài chính",
    modalTitle: "Công bố Công khai, Điều khoản & Lưu trữ Cục bộ",
    cleanWorkspaceTitle: "Bắt đầu Không gian Cá nhân Trống",
    cleanWorkspaceBtn: "Xóa Mục Tham chiếu",
    cleanWorkspaceConfirm: "Xác nhận Xóa",
    closeLabel: "Đóng",
  },
  th: {
    ...EN_LEGAL,
    footerBtnLabel: "ข้อกำหนดและคำเตือนทางการเงิน",
    modalTitle: "การเปิดเผยข้อมูลสาธารณะ ข้อกำหนด และการจัดเก็บในเครื่อง",
    cleanWorkspaceTitle: "เริ่มพื้นที่ทำงานส่วนตัวแบบว่าง",
    cleanWorkspaceBtn: "ล้างรายการอ้างอิง",
    cleanWorkspaceConfirm: "ยืนยันการล้างข้อมูล",
    closeLabel: "ปิด",
  },
  tr: {
    ...EN_LEGAL,
    footerBtnLabel: "Koşullar ve Finansal Yasal Uyarı",
    modalTitle: "Kamusal Açıklamalar, Koşullar ve Yerel Saklama",
    cleanWorkspaceTitle: "Temiz Kişisel Çalışma Alanı Başlat",
    cleanWorkspaceBtn: "Referans Kayıtları Temizle",
    cleanWorkspaceConfirm: "Temizlemeyi Onayla",
    closeLabel: "Kapat",
  },
  it: {
    ...EN_LEGAL,
    footerBtnLabel: "Termini e Avviso Finanziario",
    modalTitle: "Informative Pubbliche, Termini e Custodia Locale",
    cleanWorkspaceTitle: "Avvia Spazio Personale Pulito",
    cleanWorkspaceBtn: "Rimuovi Voci di Riferimento",
    cleanWorkspaceConfirm: "Conferma Pulizia",
    closeLabel: "Chiudi",
  },
  nl: {
    ...EN_LEGAL,
    footerBtnLabel: "Voorwaarden & Financiële Disclaimer",
    modalTitle: "Publieke Kennisgeving, Voorwaarden & Lokale Opslag",
    cleanWorkspaceTitle: "Start Schone Persoonlijke Werkruimte",
    cleanWorkspaceBtn: "Referentie-items Wissen",
    cleanWorkspaceConfirm: "Wissen Bevestigen",
    closeLabel: "Sluiten",
  },
  pl: {
    ...EN_LEGAL,
    footerBtnLabel: "Warunki i Zastrzeżenie Finansowe",
    modalTitle: "Informacje Publiczne, Warunki i Przechowywanie Lokalne",
    cleanWorkspaceTitle: "Rozpocznij Czystą Przestrzeń Osobistą",
    cleanWorkspaceBtn: "Wyczyść Wpisy Referencyjne",
    cleanWorkspaceConfirm: "Potwierdź Wyczyszczenie",
    closeLabel: "Zamknij",
  },
  bn: {
    ...EN_LEGAL,
    footerBtnLabel: "শর্তাবলি ও আর্থিক দায়মুক্তি",
    modalTitle: "পাবলিক ডিসক্লোজার, শর্তাবলি ও লোকাল কাস্টডি",
    cleanWorkspaceTitle: "খালি ব্যক্তিগত ওয়ার্কস্পেস শুরু করুন",
    cleanWorkspaceBtn: "রেফারেন্স এন্ট্রি মুছুন",
    cleanWorkspaceConfirm: "মুছে ফেলা নিশ্চিত করুন",
    closeLabel: "বন্ধ করুন",
  },
};

export function getLegalStrings(language: LanguageCode): LegalAndWorkspaceStrings {
  return LEGAL_TRANSLATIONS[language] ?? EN_LEGAL;
}
