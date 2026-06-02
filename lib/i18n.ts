export type Locale = 'vi' | 'en';

const dictionaries: Record<Locale, Record<string, string | string[]>> = {
  vi: {
    // Nav
    'nav.features': 'Tính năng',
    'nav.howItWorks': 'Cách hoạt động',
    'nav.reports': 'Báo cáo',
    'nav.cta': 'Dùng thử miễn phí',

    // Hero
    'hero.headline': 'Chi tiêu thông minh,',
    'hero.headlineHighlight': 'AI lo phần còn lại',
    'hero.subtext':
      'Chat với AI, chi tiêu tự động được ghi nhận. Không form, không bảng tính, không rắc rối. Quản lý tài chính cá nhân chưa bao giờ dễ dàng đến thế.',
    'hero.primaryCta': 'Dùng thử miễn phí',
    'hero.secondaryCta': 'Tải App Mobile',
    'hero.typing': ['Trà sữa 35k', 'Lương tháng 15tr', 'Đổ xăng 200k', 'Ăn trưa 45k'],

    // Features
    'features.headline': 'Công nghệ dẫn đầu',
    'features.subtext': 'Được thiết kế cho hiệu suất và sự tinh tế.',
    'features.chat.title': 'Chat tự nhiên',
    'features.chat.desc':
      'Nhắn như chat bạn bè. AI tự hiểu nội dung, phân tích số tiền và phân loại danh mục chi tiêu tự động.',
    'features.speed.title': 'Nhanh 3 giây',
    'features.speed.desc':
      'Mô tả một câu, xong. Tiết kiệm thời gian hơn 10 lần so với việc nhập liệu thủ công truyền thống.',
    'features.tone.title': '5 Tone AI',
    'features.tone.desc':
      'Từ "Friendly" nhẹ nhàng đến "Heavy Roast" mỉa mai cực gắt. Chọn vibe phù hợp để có động lực tiết kiệm.',
    'features.dashboard.title': 'Dashboard trực quan',
    'features.dashboard.desc':
      'Phân tích thu nhập - chi tiêu rõ ràng. Biểu đồ thông minh giúp bạn nhận diện thói quen dùng tiền.',
    'features.i18n.title': 'Song ngữ Việt — Anh',
    'features.i18n.desc':
      'Giao diện và trợ lý AI đều hỗ trợ hoàn hảo cả tiếng Việt và tiếng Anh, phù hợp mọi nhu cầu.',
    'features.login.title': 'Google Login',
    'features.login.desc':
      'Đăng nhập một chạm an toàn qua Google. Không cần nhớ mật khẩu, dữ liệu luôn được đồng bộ hóa.',

    // How It Works
    'steps.headline': 'Đơn giản đến kinh ngạc',
    'steps.subtext': 'Quy trình ghi chép tinh gọn chỉ trong vài giây.',
    'steps.step1.title': 'Bước 1: Chat',
    'steps.step1.example': '"Trà sữa kem trứng 35k"',
    'steps.step1.desc': 'Đăng nhập Google, tạo chatbox, bắt đầu chat.',
    'steps.step2.title': 'Bước 2: AI xử lý',
    'steps.step2.desc': 'Tự phân loại danh mục, ghi số tiền và phản hồi theo tone đã chọn.',
    'steps.step3.title': 'Bước 3: Báo cáo',
    'steps.step3.desc':
      'Dữ liệu được đẩy về Dashboard. Xem số dư và biểu đồ phân tích ngay lập tức.',

    // AI Tones
    'tones.headline': 'Cá nhân hóa trải nghiệm',
    'tones.subtext': 'Chọn "vibe" cho trợ lý tài chính của bạn.',
    'tones.transaction': 'Trà sữa 35k',

    // Dashboard
    'dashboard.headline': 'Làm chủ dòng tiền với Dashboard tinh gọn',
    'dashboard.balance': 'Tổng số dư',
    'dashboard.balanceAmount': '15.450.000',
    'dashboard.food': 'Ăn uống',
    'dashboard.transport': 'Di chuyển',
    'dashboard.check1': 'Tự động cộng dồn theo tuần, tháng và năm.',
    'dashboard.check2':
      'Phân tích % tỷ trọng các nhóm chi tiêu (Ăn uống, Di chuyển, Shopping...).',
    'dashboard.check3': 'Dữ liệu được bảo mật tối đa và luôn sẵn sàng 24/7.',

    // CTA Bottom
    'cta.headline': 'Bắt đầu trong 30 giây',
    'cta.step1': 'Đăng nhập Google',
    'cta.step2': 'Tạo Chatbox',
    'cta.step3': 'Chat với AI',
    'cta.button': 'Dùng thử miễn phí ngay',

    // Footer
    'footer.builtBy': 'Phát triển bởi',
    'footer.help': 'Trợ giúp',
    'footer.terms': 'Điều khoản',
    'footer.contact': 'Liên hệ',
    'footer.openSource': 'Mã nguồn mở',

    // Open Source
    'opensource.eyebrow': 'Open Source',
    'opensource.headline': 'Mã nguồn công khai',
    'opensource.subtext': 'Toàn bộ hệ sinh thái SpendSense đều là mã nguồn mở. Tự do sử dụng, đóng góp và xây dựng tiếp.',
    'opensource.viewCode': 'Xem mã nguồn',

    // SEO
    'seo.title': 'SpendSense — Chi tiêu thông minh, AI lo phần còn lại',
    'seo.description':
      'Ứng dụng theo dõi chi tiêu bằng AI. Chat tự nhiên, AI tự động ghi nhận thu chi. Dashboard trực quan, 5 tone AI cá tính. Hoàn toàn miễn phí.',
    'seo.keywords':
      'quản lý chi tiêu, AI, theo dõi thu nhập, tài chính cá nhân, app quản lý tiền, spend tracker',
    'seo.ogTitle': 'SpendSense — Quản lý chi tiêu bằng AI',
    'seo.ogDescription':
      'Chat với AI để ghi nhận thu chi. Nhanh gọn, chính xác, hoàn toàn miễn phí.',

    // Structured Data
    'structuredData.name': 'SpendSense',
    'structuredData.description':
      'Ứng dụng theo dõi chi tiêu cá nhân sử dụng trí tuệ nhân tạo. Hỗ trợ tiếng Việt và tiếng Anh.',
  },

  en: {
    'nav.features': 'Features',
    'nav.howItWorks': 'How It Works',
    'nav.reports': 'Reports',
    'nav.cta': 'Try for Free',

    'hero.headline': 'Smart spending,',
    'hero.headlineHighlight': 'AI does the rest',
    'hero.subtext':
      'Chat with AI, expenses logged automatically. No forms, no spreadsheets, no hassle. Personal finance has never been this easy.',
    'hero.primaryCta': 'Try for Free',
    'hero.secondaryCta': 'Get Mobile App',
    'hero.typing': [
      'Bubble tea $1.50',
      'Monthly salary $600',
      'Gas $20',
      'Lunch $5',
    ],

    'features.headline': 'Industry-Leading Technology',
    'features.subtext': 'Designed for performance and precision.',
    'features.chat.title': 'Natural Chat',
    'features.chat.desc':
      'Message like chatting with a friend. AI understands content, extracts amounts, and categorizes expenses automatically.',
    'features.speed.title': 'Done in 3 Seconds',
    'features.speed.desc':
      'One sentence, done. Save 10x time compared to manual data entry in traditional apps.',
    'features.tone.title': '5 AI Tones',
    'features.tone.desc':
      'From gentle "Friendly" to brutally honest "Heavy Roast". Pick the vibe that motivates your saving habits.',
    'features.dashboard.title': 'Visual Dashboard',
    'features.dashboard.desc':
      'Clear income — expense breakdown. Smart charts help you understand your spending patterns at a glance.',
    'features.i18n.title': 'Bilingual VI — EN',
    'features.i18n.desc':
      'Both the interface and AI assistant fully support Vietnamese and English, fitting all needs.',
    'features.login.title': 'Google Login',
    'features.login.desc':
      'One-tap secure sign-in via Google. No password to remember, data always synced across devices.',

    'steps.headline': 'Amazingly Simple',
    'steps.subtext': 'Streamlined logging workflow in just seconds.',
    'steps.step1.title': 'Step 1: Chat',
    'steps.step1.example': '"Bubble tea 35k"',
    'steps.step1.desc': 'Sign in with Google, create a chatbox, start chatting.',
    'steps.step2.title': 'Step 2: AI Processes',
    'steps.step2.desc':
      'Auto-categorizes, records the amount, and replies in your selected tone.',
    'steps.step3.title': 'Step 3: Reports',
    'steps.step3.desc':
      'Data appears on your Dashboard. View balance and analytics charts instantly.',

    'tones.headline': 'Personalize the Experience',
    'tones.subtext': 'Choose the vibe for your financial assistant.',
    'tones.transaction': 'Bubble tea 35k',

    'dashboard.headline': 'Master Your Cash Flow with a Clean Dashboard',
    'dashboard.balance': 'Total Balance',
    'dashboard.balanceAmount': '15,450,000',
    'dashboard.food': 'Food & Drinks',
    'dashboard.transport': 'Transportation',
    'dashboard.check1': 'Auto-aggregated by week, month, and year.',
    'dashboard.check2': 'Percentage breakdown by spend category (Food, Transport, Shopping...).',
    'dashboard.check3': 'Fully secured data available 24/7.',

    'cta.headline': 'Start in 30 Seconds',
    'cta.step1': 'Google Sign-in',
    'cta.step2': 'Create Chatbox',
    'cta.step3': 'Chat with AI',
    'cta.button': 'Start Free Now',

    'footer.builtBy': 'Built by',
    'footer.help': 'Help',
    'footer.terms': 'Terms',
    'footer.contact': 'Contact',
    'footer.openSource': 'Open Source',

    // Open Source
    'opensource.eyebrow': 'Open Source',
    'opensource.headline': 'Fully Open Source',
    'opensource.subtext': 'The entire SpendSense ecosystem is open source. Free to use, contribute, and build upon.',
    'opensource.viewCode': 'View source',

    'seo.title': 'SpendSense — Smart Spending, AI Handles the Rest',
    'seo.description':
      'AI-powered expense tracking app. Chat naturally, expenses auto-logged. Visual dashboard, 5 AI tones. Completely free.',
    'seo.keywords':
      'expense tracker, AI, income tracking, personal finance, money management app, spend tracker',
    'seo.ogTitle': 'SpendSense — AI Expense Tracking',
    'seo.ogDescription':
      'Chat with AI to log income & expenses. Fast, accurate, completely free.',

    'structuredData.name': 'SpendSense',
    'structuredData.description':
      'AI-powered personal expense tracking application. Supports Vietnamese and English.',
  },
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries['vi'];
}

export function getDefaultLocale(): Locale {
  return 'vi';
}

export const locales: Locale[] = ['vi', 'en'];
