import {
  BellRing,
  Calculator,
  CalendarDays,
  DatabaseBackup,
  FileSpreadsheet,
  FolderGit2,
  Globe,
  Languages,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Moon,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Users,
  WifiOff,
} from 'lucide-react';


const REPO = 'https://github.com/sulav789/BimaSathi';
export const LINKS = {
  apk: `${REPO}/releases/latest`,
  releases: `${REPO}/releases`,
  web: 'https://bswebapp.vercel.app/',
  repo: REPO,
  instagram: 'https://www.instagram.com/5u14v/',
  x: 'https://x.com/sulavt47_',
  email: 'mailto:sulavthakur83@gmail.com',
  github: 'https://github.com/sulav789',
};

export const SHOTS = [
  '/5.jpg',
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

export const WHATS_NEW = [
  {
    id: 'features',
    title: 'New features',
    icon: Sparkles,
    tone: 'jade' as const,
    span: 'wide' as const,
    items: [
      '3-step welcome screen for first-time users (language and name, targets, first client)',
      'Redone PIN lock: number keypad, shake and vibration feedback, 30-second lockout after repeated wrong tries, and "Forgot PIN" that erases all data',
      'Due Tracker calendar view',
      'Clients screen: policies/clients tabs, status and company filters, client details side panel, date of birth entry in BS or AD',
      'CSV export for clients, plus printable collection and client summary reports',
      'Notification bell with overdue and due-today alerts',
      'Offline badge',
    ],
  },
  {
    id: 'ui',
    title: 'UI changes',
    icon: Palette,
    tone: 'champagne' as const,
    span: 'wide' as const,
    items: [
      'Bottom nav now has 5 slots with a centre "Add" button, replacing the floating button',
      'The mobile side drawer is now a bottom sheet',
      'Collapsible desktop sidebar with your agent profile',
      'Dashboard has a 6-month collection trend chart and count-up numbers',
      'Settings split into Backup, Preferences, Security and Rates',
      'Loading skeletons and restyled colours and CSS',
      'Date format and language buttons removed from the top bar',
    ],
  },
  {
    id: 'android',
    title: 'Android',
    icon: Smartphone,
    tone: 'teal' as const,
    span: 'half' as const,
    items: [
      'Status and navigation bars follow light or dark theme',
      'Back button closes an open popup first',
      'New app icon, splash screens, logo and notification icon',
    ],
  },
  {
    id: 'repo',
    title: 'Repo',
    icon: FolderGit2,
    tone: 'amber' as const,
    span: 'half' as const,
    items: [
      'Added a LICENSE (MIT) and a short README addition',
    ],
  },
];
