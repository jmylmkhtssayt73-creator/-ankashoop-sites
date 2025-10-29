import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // --- پالت رنگی جدید برای تم روشن ---
      colors: {
        'light-bg': '#F8F9FA',      // پس‌زمینه اصلی روشن
        'dark-text': '#212529',     // رنگ متن اصلی تیره
        'secondary-text': '#6C757D',// رنگ متن ثانویه
        'primary-blue': '#007BFF',   // رنگ اصلی جدید (آبی)
        'light-blue': '#E0F2FF',     // یک آبی بسیار روشن برای پس‌زمینه‌ها
      },
      // ------------------------------------
      backgroundImage: {
        'gaming-hero': "url('/images/hero-background.jpg')",
      },
    },
  },
  plugins: [],
}

export default config