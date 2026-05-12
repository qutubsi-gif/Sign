// ─── Mock data for ALJ Motors Dashboard ───────────────────────────────────────

export const CENTERS = [
  { id: 'madinah', nameEn: 'Madinah Main Center', nameAr: 'مركز المدينة الرئيسي', region: 'Madinah' },
  { id: 'salam',   nameEn: 'Al Salam Showroom',   nameAr: 'صالة عرض السلام',    region: 'Madinah' },
  { id: 'yanbu',   nameEn: 'Yanbu Center',         nameAr: 'مركز ينبع',          region: 'Yanbu' },
  { id: 'wajh',    nameEn: 'Al Wajh Center',       nameAr: 'مركز الوجه',         region: 'Al Wajh' },
];

export const BRANDS = ['Toyota', 'Lexus'];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

// ── Executive KPIs ─────────────────────────────────────────────────────────────
export const kpiData = {
  totalVehicleSales:      { value: 1284,   target: 1400, unit: 'units',  trend: +8.2 },
  totalAccessoriesRev:    { value: 4_820_000, target: 5_000_000, unit: 'SAR', trend: +12.4 },
  npsScore:               { value: 67,     target: 70,   unit: 'pts',   trend: -2.1 },
  avgDeliveryDays:        { value: 8.4,    target: 7.0,  unit: 'days',  trend: +1.2 },
  targetAchievement:      { value: 91.7,   target: 100,  unit: '%',     trend: +3.5 },
  grossProfit:            { value: 18_640_000, target: 20_000_000, unit: 'SAR', trend: +5.8 },
  absorptionRatio:        { value: 74.3,   target: 80,   unit: '%',     trend: +2.1 },
};

// ── Monthly Trend ──────────────────────────────────────────────────────────────
export const monthlySalesTrend = [
  { month: 'Jan', actual: 98,  target: 110, accessories: 380_000 },
  { month: 'Feb', actual: 105, target: 110, accessories: 412_000 },
  { month: 'Mar', actual: 122, target: 115, accessories: 480_000 },
  { month: 'Apr', actual: 118, target: 115, accessories: 455_000 },
  { month: 'May', actual: 131, target: 120, accessories: 510_000 },
  { month: 'Jun', actual: 109, target: 120, accessories: 423_000 },
  { month: 'Jul', actual: 97,  target: 115, accessories: 378_000 },
  { month: 'Aug', actual: 103, target: 115, accessories: 401_000 },
  { month: 'Sep', actual: 126, target: 125, accessories: 490_000 },
  { month: 'Oct', actual: 138, target: 125, accessories: 535_000 },
  { month: 'Nov', actual: 142, target: 130, accessories: 560_000 },
  { month: 'Dec', actual: 115, target: 130, accessories: 445_000 },
];

// ── Regional Performance ───────────────────────────────────────────────────────
export const regionalData = [
  {
    id: 'madinah', nameEn: 'Madinah Main', nameAr: 'المدينة الرئيسي', region: 'Madinah',
    salesActual: 487, salesTarget: 520,
    accessoriesPen: 68.4, npsScore: 71, deliveryDays: 7.8,
    revenue: 7_320_000, revenueShare: 38.2,
    status: 'yellow',
    salesRank: 1, accessoriesRank: 2, npsRank: 1, deliveryRank: 2,
  },
  {
    id: 'salam', nameEn: 'Al Salam', nameAr: 'السلام', region: 'Madinah',
    salesActual: 362, salesTarget: 380,
    accessoriesPen: 72.1, npsScore: 69, deliveryDays: 7.2,
    revenue: 5_440_000, revenueShare: 28.4,
    status: 'green',
    salesRank: 2, accessoriesRank: 1, npsRank: 2, deliveryRank: 1,
  },
  {
    id: 'yanbu', nameEn: 'Yanbu', nameAr: 'ينبع', region: 'Yanbu',
    salesActual: 284, salesTarget: 300,
    accessoriesPen: 59.3, npsScore: 63, deliveryDays: 9.8,
    revenue: 4_265_000, revenueShare: 22.2,
    status: 'yellow',
    salesRank: 3, accessoriesRank: 3, npsRank: 3, deliveryRank: 3,
  },
  {
    id: 'wajh', nameEn: 'Al Wajh', nameAr: 'الوجه', region: 'Al Wajh',
    salesActual: 151, salesTarget: 200,
    accessoriesPen: 42.8, npsScore: 54, deliveryDays: 12.4,
    revenue: 2_268_000, revenueShare: 11.2,
    status: 'red',
    salesRank: 4, accessoriesRank: 4, npsRank: 4, deliveryRank: 4,
  },
];

// ── Vehicle Models ─────────────────────────────────────────────────────────────
export const vehicleModels = [
  { model: 'Corolla',    brand: 'Toyota', sold: 287, target: 300, profit: 2_153_000, trend: +5.2  },
  { model: 'Camry',      brand: 'Toyota', sold: 198, target: 200, profit: 2_970_000, trend: +2.1  },
  { model: 'Land Cruiser', brand: 'Toyota', sold: 143, target: 150, profit: 5_005_000, trend: -3.4 },
  { model: 'RAV4',       brand: 'Toyota', sold: 167, target: 160, profit: 1_837_000, trend: +12.3 },
  { model: 'Hilux',      brand: 'Toyota', sold: 224, target: 220, profit: 2_464_000, trend: +8.7  },
  { model: 'Fortuner',   brand: 'Toyota', sold: 112, target: 120, profit: 1_680_000, trend: -6.1  },
  { model: 'Yaris',      brand: 'Toyota', sold: 98,  target: 100, profit:   784_000, trend: +1.5  },
  { model: 'ES 350',     brand: 'Lexus',  sold: 34,  target: 40,  profit: 1_360_000, trend: -12.5 },
  { model: 'LX 600',     brand: 'Lexus',  sold: 21,  target: 25,  profit: 1_575_000, trend: -4.8  },
];

// ── Sales Pipeline ─────────────────────────────────────────────────────────────
export const salesFunnel = [
  { stage: 'Walk-ins',      stageAr: 'الزوار',         value: 3240 },
  { stage: 'Test Drives',   stageAr: 'تجربة القيادة', value: 1820 },
  { stage: 'Quotations',    stageAr: 'العروض',          value: 980  },
  { stage: 'Contracts',     stageAr: 'العقود',          value: 520  },
  { stage: 'Deliveries',    stageAr: 'التسليمات',       value: 487  },
];

// ── Sales Associates ───────────────────────────────────────────────────────────
export const salesAssociates = [
  { id: 1, nameEn: 'Ahmed Al-Rashidi',  nameAr: 'أحمد الراشدي',  center: 'madinah', sales: 94, revenue: 1_410_000, accUpsell: 78.5, nps: 74, closingDays: 3.2, deliveryFollow: 95, attendance: 'present', rank: 1, badge: 'top-performer', target: 100 },
  { id: 2, nameEn: 'Khalid Al-Otaibi',  nameAr: 'خالد العتيبي',  center: 'salam',   sales: 88, revenue: 1_320_000, accUpsell: 82.1, nps: 71, closingDays: 2.8, deliveryFollow: 98, attendance: 'present', rank: 2, badge: 'nps-champion', target: 90 },
  { id: 3, nameEn: 'Mohammed Al-Zahrani', nameAr: 'محمد الزهراني', center: 'madinah', sales: 79, revenue: 1_185_000, accUpsell: 71.4, nps: 68, closingDays: 4.1, deliveryFollow: 87, attendance: 'present', rank: 3, badge: 'accessories-ace', target: 85 },
  { id: 4, nameEn: 'Faisal Al-Dosari',  nameAr: 'فيصل الدوسري',  center: 'yanbu',   sales: 72, revenue: 1_080_000, accUpsell: 65.8, nps: 65, closingDays: 4.5, deliveryFollow: 82, attendance: 'present', rank: 4, badge: null, target: 80 },
  { id: 5, nameEn: 'Abdullah Al-Shehri', nameAr: 'عبدالله الشهري', center: 'salam',  sales: 68, revenue: 1_020_000, accUpsell: 74.3, nps: 70, closingDays: 3.7, deliveryFollow: 91, attendance: 'present', rank: 5, badge: null, target: 75 },
  { id: 6, nameEn: 'Omar Al-Ghamdi',    nameAr: 'عمر الغامدي',    center: 'yanbu',   sales: 61, revenue:   915_000, accUpsell: 58.2, nps: 61, closingDays: 5.2, deliveryFollow: 74, attendance: 'late',    rank: 6, badge: null, target: 75 },
  { id: 7, nameEn: 'Saad Al-Mutairi',   nameAr: 'سعد المطيري',    center: 'wajh',    sales: 48, revenue:   720_000, accUpsell: 42.5, nps: 54, closingDays: 6.8, deliveryFollow: 63, attendance: 'absent',  rank: 7, badge: null, target: 70 },
  { id: 8, nameEn: 'Hassan Al-Bishi',   nameAr: 'حسن البيشي',     center: 'wajh',    sales: 41, revenue:   615_000, accUpsell: 39.1, nps: 51, closingDays: 7.5, deliveryFollow: 58, attendance: 'present', rank: 8, badge: null, target: 65 },
];

// ── Accessories ────────────────────────────────────────────────────────────────
export const accessoriesData = [
  { name: 'Window Tinting',       nameAr: 'تظليل الزجاج',      revenue: 820_000, qty: 412, attach: 68.4 },
  { name: 'Floor Mats (Premium)', nameAr: 'سجادة أرضية فاخرة', revenue: 640_000, qty: 853, attach: 84.2 },
  { name: 'Dash Cam',             nameAr: 'كاميرا اللوحة',      revenue: 480_000, qty: 240, attach: 42.1 },
  { name: 'Seat Covers',          nameAr: 'أغطية المقاعد',       revenue: 420_000, qty: 350, attach: 38.5 },
  { name: 'Body Protection Film', nameAr: 'فيلم حماية الجسم',   revenue: 760_000, qty: 152, attach: 28.7 },
  { name: 'GPS Tracker',          nameAr: 'نظام تتبع GPS',       revenue: 360_000, qty: 360, attach: 55.3 },
  { name: 'Extended Warranty',    nameAr: 'ضمان ممتد',           revenue: 1_240_000, qty: 248, attach: 62.0 },
  { name: 'Insurance Package',    nameAr: 'باقة التأمين',        revenue: 100_000, qty: 40,  attach: 22.4 },
];

export const accessoriesRevTrend = MONTHS.map((m, i) => ({
  month: m,
  madinah: 140_000 + Math.round(Math.sin(i * 0.6) * 20_000),
  salam:   110_000 + Math.round(Math.sin(i * 0.7 + 1) * 15_000),
  yanbu:   85_000  + Math.round(Math.sin(i * 0.5 + 2) * 12_000),
  wajh:    45_000  + Math.round(Math.sin(i * 0.8 + 3) * 8_000),
}));

// ── NPS ────────────────────────────────────────────────────────────────────────
export const npsData = {
  overall: 67,
  promoters: 52,
  passives:  23,
  detractors: 25,
  responses: 842,
};

export const npsMonthly = MONTHS.map((m, i) => ({
  month: m,
  nps: 58 + Math.round(Math.sin(i * 0.7) * 12),
  promoters: 48 + Math.round(Math.sin(i * 0.5) * 8),
  detractors: 28 - Math.round(Math.sin(i * 0.5) * 6),
}));

export const npsCategories = [
  { category: 'Delivery Experience', categoryAr: 'تجربة التسليم',     score: 58, complaints: 42 },
  { category: 'Sales Process',       categoryAr: 'عملية البيع',         score: 72, complaints: 18 },
  { category: 'Vehicle Condition',   categoryAr: 'حالة السيارة',        score: 81, complaints: 11 },
  { category: 'Staff Attitude',      categoryAr: 'تعامل الموظفين',      score: 76, complaints: 14 },
  { category: 'Wait Time',           categoryAr: 'وقت الانتظار',        score: 52, complaints: 58 },
  { category: 'Finance Process',     categoryAr: 'إجراءات التمويل',     score: 63, complaints: 31 },
  { category: 'After Sales',         categoryAr: 'ما بعد البيع',         score: 69, complaints: 22 },
];

// ── Delivery ───────────────────────────────────────────────────────────────────
export const deliveryData = {
  avgDays: 8.4,
  pending: 143,
  delayed: 38,
  onTime: 74.6,
};

export const deliveryDelayReasons = [
  { reason: 'Bank Approval',       reasonAr: 'موافقة البنك',        count: 42, pct: 34.4 },
  { reason: 'Vehicle Registration',reasonAr: 'تسجيل السيارة',       count: 31, pct: 25.4 },
  { reason: 'Parts Availability',  reasonAr: 'توفر القطع',          count: 24, pct: 19.7 },
  { reason: 'Customer Documents',  reasonAr: 'وثائق العميل',        count: 15, pct: 12.3 },
  { reason: 'Vehicle Preparation', reasonAr: 'تجهيز السيارة',       count: 10, pct: 8.2  },
];

export const deliveryAgingData = [
  { range: '1-5 days',  rangeAr: '1-5 أيام',    count: 62, color: '#22c55e' },
  { range: '6-10 days', rangeAr: '6-10 أيام',   count: 48, color: '#f59e0b' },
  { range: '11-15 days',rangeAr: '11-15 يوم',   count: 21, color: '#f97316' },
  { range: '16+ days',  rangeAr: '16+ يوم',      count: 12, color: '#ef4444' },
];

export const deliveryTrend = MONTHS.map((m, i) => ({
  month: m,
  avgDays: 7.5 + Math.round(Math.sin(i * 0.8) * 2 * 10) / 10,
  delayed: 25 + Math.round(Math.sin(i * 0.6 + 1) * 10),
}));

// ── Alerts ─────────────────────────────────────────────────────────────────────
export const alertsData = [
  { id: 1, type: 'critical', icon: 'AlertTriangle', titleEn: 'NPS Drop - Al Wajh Center',       titleAr: 'انخفاض NPS - مركز الوجه',         messageEn: 'NPS score dropped to 54 (-8 pts this month)', messageAr: 'انخفض مؤشر NPS إلى 54 نقطة', time: '2h ago',   center: 'wajh' },
  { id: 2, type: 'critical', icon: 'Clock',         titleEn: 'Delivery SLA Breach - Al Wajh',   titleAr: 'تجاوز معيار التسليم - الوجه',     messageEn: 'Average delivery days reached 12.4 (target: 7)', messageAr: 'وصل متوسط أيام التسليم إلى 12.4', time: '3h ago', center: 'wajh' },
  { id: 3, type: 'warning',  icon: 'TrendingDown',  titleEn: 'Target Gap - Yanbu Center',        titleAr: 'فجوة الهدف - مركز ينبع',          messageEn: 'Only 94.7% target achievement with 2 weeks remaining', messageAr: 'تحقيق 94.7% فقط', time: '5h ago',  center: 'yanbu' },
  { id: 4, type: 'warning',  icon: 'Package',       titleEn: 'Accessories Decline - Al Wajh',   titleAr: 'انخفاض الملحقات - الوجه',         messageEn: 'Accessories attachment rate at 42.8% (target: 65%)', messageAr: 'معدل ربط الملحقات 42.8%', time: '6h ago', center: 'wajh' },
  { id: 5, type: 'info',     icon: 'User',          titleEn: 'Low Activity - Saad Al-Mutairi',  titleAr: 'نشاط منخفض - سعد المطيري',        messageEn: '3 days without a new booking logged', messageAr: '3 أيام بدون حجز جديد', time: '1d ago',   center: 'wajh' },
  { id: 6, type: 'info',     icon: 'Star',          titleEn: 'Top Performer - Ahmed Al-Rashidi',titleAr: 'أفضل أداء - أحمد الراشدي',        messageEn: 'Achieved 94 sales with 74 NPS this month', messageAr: '94 مبيعة مع مؤشر NPS 74', time: '2d ago',   center: 'madinah' },
];

// ── AI Insights ────────────────────────────────────────────────────────────────
export const aiInsights = [
  {
    id: 1, priority: 'high', type: 'risk',
    titleEn: 'Al Wajh Center Needs Urgent Intervention',
    titleAr: 'مركز الوجه يحتاج تدخلاً عاجلاً',
    descEn:  'Multiple KPIs in red zone: NPS 54, delivery 12.4 days, target at 75.5%. Recommend regional manager visit within 48 hours.',
    descAr:  'مؤشرات متعددة في المنطقة الحمراء. يُوصى بزيارة المدير الإقليمي خلال 48 ساعة.',
    action: 'Schedule Management Visit',
  },
  {
    id: 2, priority: 'medium', type: 'forecast',
    titleEn: 'Forecasted Q4 Shortfall: 87 Units',
    titleAr: 'توقع عجز الربع الرابع: 87 وحدة',
    descEn:  'Based on current pipeline and conversion rates, Q4 is likely to close at ~1,313 units vs 1,400 target. Accelerate campaigns.',
    descAr:  'بناءً على معدلات التحويل الحالية، يُتوقع إغلاق الربع الرابع بـ 1,313 وحدة. يُنصح بتكثيف الحملات.',
    action: 'Launch Acceleration Campaign',
  },
  {
    id: 3, priority: 'medium', type: 'opportunity',
    titleEn: 'Accessories Upsell Opportunity: SAR 480K',
    titleAr: 'فرصة بيع إضافية للملحقات: 480 ألف ريال',
    descEn:  'If Yanbu and Al Wajh reach 65% attach rate (from current avg 51%), monthly accessories revenue increases by ~SAR 480K.',
    descAr:  'لو وصل ينبع والوجه لمعدل 65%، سترتفع إيرادات الملحقات بـ 480 ألف ريال شهرياً.',
    action: 'Coach Associates on Upsell',
  },
  {
    id: 4, priority: 'low', type: 'trend',
    titleEn: 'Corolla & RAV4 Gaining Momentum',
    titleAr: 'كورولا و RAV4 في ارتفاع',
    descEn:  'Both models show 5%+ growth over 3 consecutive months. Consider increasing allocations for next quarter.',
    descAr:  'كلا الموديلين يُظهران نمواً +5% لثلاثة أشهر متتالية. يُنصح بزيادة التخصيص.',
    action: 'Review Stock Allocation',
  },
];

// ── Radar chart data for centers ───────────────────────────────────────────────
export const centerRadarData = [
  { metric: 'Sales',       madinah: 87, salam: 95, yanbu: 75, wajh: 42 },
  { metric: 'NPS',         madinah: 91, salam: 88, yanbu: 70, wajh: 48 },
  { metric: 'Delivery',    madinah: 82, salam: 95, yanbu: 65, wajh: 30 },
  { metric: 'Accessories', madinah: 78, salam: 90, yanbu: 62, wajh: 35 },
  { metric: 'Profit',      madinah: 85, salam: 88, yanbu: 72, wajh: 45 },
];

// ── Daily sales this week ──────────────────────────────────────────────────────
export const dailySalesThisWeek = [
  { day: 'Sun', dayAr: 'الأحد',     sales: 42 },
  { day: 'Mon', dayAr: 'الاثنين',   sales: 55 },
  { day: 'Tue', dayAr: 'الثلاثاء',  sales: 48 },
  { day: 'Wed', dayAr: 'الأربعاء',  sales: 62 },
  { day: 'Thu', dayAr: 'الخميس',    sales: 71 },
  { day: 'Fri', dayAr: 'الجمعة',    sales: 38 },
  { day: 'Sat', dayAr: 'السبت',     sales: 58 },
];
