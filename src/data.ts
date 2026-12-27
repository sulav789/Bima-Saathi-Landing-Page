import {
  BellRing,
  Calculator,
  CalendarDays,
  DatabaseBackup,
  FileSpreadsheet,
  Globe,
  Languages,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Moon,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  WifiOff,
} from 'lucide-react';

const REPO = 'https://github.com/sulav789/BimaSaathi';
export const LINKS = {
  apk: `${REPO}/releases/latest`,
  releases: `${REPO}/releases`,
  web: 'https://bimaasathi.vercel.app/',
  repo: REPO,
  instagram: 'https://www.instagram.com/5u14v/',
  x: 'https://x.com/sulavt47_',
  email: 'mailto:sulavthakur83@gmail.com',
  github: 'https://github.com/sulav789',
};

export const SHOTS = [
  '/1.png',
  '/2.png',
  '/3.png',
  '/4.png',
];

export const TRUST_ITEMS = [
  { icon: WifiOff, label: 'Offline-First' },
  { icon: CalendarDays, label: 'BS & AD Dates' },
  { icon: MessageCircle, label: 'WhatsApp Ready' },
  { icon: FileSpreadsheet, label: 'Excel & JSON' },
  { icon: Lock, label: 'PIN Protected' },
  { icon: Languages, label: 'English / नेपाली' },
];

export const FEATURES = [
  { icon: LayoutDashboard, title: 'Dashboard', text: 'See overdue, due-today and upcoming premiums, monthly collection and target progress at a glance.' },
  { icon: BellRing, title: 'Due Tracker', text: 'Filter by Overdue, This Week, Next 30 Days and Lapsed. Mark paid, or message the client on WhatsApp.' },
  { icon: Users, title: 'Clients & Policies', text: 'Add, edit, search and sort. View payment history and print an acknowledgement.' },
  { icon: Calculator, title: 'Calculator', text: 'Estimate premiums, maturity, surrender, loan and late fee from your own rate tables.' },
  { icon: Target, title: 'Targets', text: 'Set monthly or date-range goals for policies, premium, renewals and commission.' },
  { icon: DatabaseBackup, title: 'Backup & Settings', text: 'Auto-backup, JSON import and export, Excel export, PIN lock and message templates.' },
];

export const CAPABILITIES = [
  { icon: WifiOff, title: 'Works 100% offline', text: 'No internet needed during client visits or in remote areas.' },
  { icon: CalendarDays, title: 'BS & AD calendars', text: 'View and track due dates in Bikram Sambat, AD, or both.' },
  { icon: Languages, title: 'English & Nepali UI', text: 'Switch the entire app language anytime with a single tap.' },
  { icon: Moon, title: 'Light & dark themes', text: 'Comfortable reading indoors or under bright daylight.' },
  { icon: BellRing, title: 'Local Android alerts', text: 'On-device due reminders without relying on cloud push.' },
  { icon: MessageCircle, title: 'WhatsApp templates', text: 'Pre-filled follow-up messages with client & premium details.' },
  { icon: FileSpreadsheet, title: 'Excel & JSON export', text: 'Share clean spreadsheets or move full backups to a new phone.' },
  { icon: ShieldCheck, title: 'PIN lock & privacy', text: 'Records stay on your device with optional PIN protection.' },
];

export const EXTRAS = [
  { icon: Languages, label: 'English and Nepali' },
  { icon: CalendarDays, label: 'BS, AD or both dates' },
  { icon: Moon, label: 'Light and dark themes' },
  { icon: BellRing, label: 'Local due reminders on Android' },
  { icon: Lock, label: 'PIN lock' },
  { icon: MessageCircle, label: 'WhatsApp follow-ups' },
  { icon: FileSpreadsheet, label: 'Excel export' },
  { icon: Smartphone, label: 'Android APK & Web App' },
  { icon: Globe, label: 'Zero servers required' },
];

export const STEPS = [
  { n: '1', title: 'Install or open', text: 'Download the Android APK, or open the web app in your browser.' },
  { n: '2', title: 'Add your clients', text: 'Enter clients and policies once. Everything is saved on your own device.' },
  { n: '3', title: 'Follow up on time', text: 'Check what is due, mark payments, and send a WhatsApp reminder in a tap.' },
];

export const FAQ = [
  { q: 'Do I need an internet connection?', a: 'No server and no account are needed. Your records are stored on your own device.' },
  { q: 'Where is my data kept?', a: 'On your device. BimaSaathi keeps auto-backup snapshots and lets you export a JSON file to keep elsewhere.' },
  { q: 'How do I install the Android app?', a: 'Open the latest release on your phone, download the .apk file under Assets, open it, and allow installation from your browser when Android asks.' },
  { q: 'Can I move my data to a new phone?', a: 'Yes. Export a JSON backup from Backup & Settings, then import it on the new device.' },
  { q: 'Is it available in Nepali?', a: 'Yes. The interface switches between English and Nepali, and dates can show in Bikram Sambat, AD or both.' },
];

export const STATS = [
  { to: 6, label: 'core tools in one app' },
  { to: 2, label: 'languages: English and Nepali' },
  { to: 0, label: 'servers or accounts needed' },
];
