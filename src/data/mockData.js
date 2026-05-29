export const quotes = [
  {
    text: "Indeed, with hardship comes ease.",
    source: "Quran 94:6",
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
  },
  {
    text: "The best of you are those who learn the Quran and teach it.",
    source: "Sahih Bukhari",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
  },
  {
    text: "So remember Me; I will remember you.",
    source: "Quran 2:152",
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
  },
  {
    text: "Whoever treads a path in search of knowledge, Allah will make easy for them the path to Paradise.",
    source: "Sahih Muslim",
    arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
  },
  {
    text: "And whoever puts their trust in Allah, He is sufficient for them.",
    source: "Quran 65:3",
    arabic: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
  },
  {
    text: "The most beloved of deeds to Allah are those that are most consistent, even if small.",
    source: "Sahih Bukhari",
    arabic: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
  },
  {
    text: "None of you truly believes until he loves for his brother what he loves for himself.",
    source: "Sahih Bukhari",
    arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
  },
];

export const categories = [
  { id: "quran", label: "Quran", color: "emerald" },
  { id: "ibadah", label: "Ibadah", color: "cyan" },
  { id: "study", label: "Study", color: "purple" },
  { id: "productivity", label: "Productivity", color: "gold" },
];

export const initialTasks = [
  { id: 1, title: "Memorize Surah Al-Mulk 1-10", category: "quran", completed: false, priority: "high", date: new Date().toISOString().split("T")[0] },
  { id: 2, title: "Read Quran after Fajr", category: "quran", completed: true, priority: "high", date: new Date().toISOString().split("T")[0] },
  { id: 3, title: "Review 5 pages of Tafsir", category: "study", completed: false, priority: "medium", date: new Date().toISOString().split("T")[0] },
  { id: 4, title: "Dhuha Prayer 4 rakaat", category: "ibadah", completed: false, priority: "medium", date: new Date().toISOString().split("T")[0] },
  { id: 5, title: "Complete project report", category: "productivity", completed: false, priority: "high", date: new Date().toISOString().split("T")[0] },
  { id: 6, title: "Evening Dhikr (45 min)", category: "ibadah", completed: true, priority: "medium", date: new Date().toISOString().split("T")[0] },
  { id: 7, title: "Memorize 3 new verses", category: "quran", completed: false, priority: "high", date: new Date().toISOString().split("T")[0] },
  { id: 8, title: "Tahajjud prayer tonight", category: "ibadah", completed: false, priority: "low", date: new Date().toISOString().split("T")[0] },
  { id: 9, title: "Read 20 pages of Seerah", category: "study", completed: false, priority: "medium", date: new Date().toISOString().split("T")[0] },
  { id: 10, title: "Plan tomorrow's schedule", category: "productivity", completed: false, priority: "low", date: new Date().toISOString().split("T")[0] },
];

export const initialHafalan = [
  { id: 1, surah: "Al-Fatihah", ayat: "1-7", progress: 100, target: 7, totalAyat: 7 },
  { id: 2, surah: "Al-Mulk", ayat: "1-10", progress: 65, target: 30, totalAyat: 30 },
  { id: 3, surah: "Yasin", ayat: "1-20", progress: 40, target: 83, totalAyat: 83 },
  { id: 4, surah: "Ar-Rahman", ayat: "1-15", progress: 25, target: 78, totalAyat: 78 },
  { id: 5, surah: "Al-Waqi'ah", ayat: "1-15", progress: 15, target: 96, totalAyat: 96 },
  { id: 6, surah: "Al-Kahf", ayat: "1-10", progress: 8, target: 110, totalAyat: 110 },
];

export const initialActivities = [
  { id: 1, text: "Completed Memorization: Al-Mulk 1-5", type: "success", time: "2 hours ago" },
  { id: 2, text: "Finished Fajr prayer on time", type: "success", time: "5 hours ago" },
  { id: 3, text: "Added new task: Review Tafsir", type: "info", time: "6 hours ago" },
  { id: 4, text: "Completed 25 min focus session", type: "success", time: "7 hours ago" },
  { id: 5, text: "Started Surah Yasin memorization", type: "info", time: "1 day ago" },
  { id: 6, text: "Skipped Dhuha prayer", type: "warning", time: "1 day ago" },
  { id: 7, text: "Achievement unlocked: 7-Day Streak", type: "achievement", time: "2 days ago" },
  { id: 8, text: "Completed weekly Quran target", type: "success", time: "2 days ago" },
];

export const achievements = [
  { id: 1, title: "First Step", description: "Complete your first task", icon: "🌟", unlocked: true },
  { id: 2, title: "7-Day Streak", description: "Consistent for 7 days", icon: "🔥", unlocked: true },
  { id: 3, title: "Quran Lover", description: "Memorize 10 verses", icon: "📖", unlocked: true },
  { id: 4, title: "Focus Master", description: "10 focus sessions", icon: "🎯", unlocked: false },
  { id: 5, title: "Night Vigil", description: "Tahajjud 7 nights", icon: "🌙", unlocked: false },
  { id: 6, title: "30-Day Champion", description: "Consistent for 30 days", icon: "👑", unlocked: false },
];

export const weeklyData = [
  { day: "Mon", tasks: 5, hafalan: 3 },
  { day: "Tue", tasks: 7, hafalan: 2 },
  { day: "Wed", tasks: 4, hafalan: 4 },
  { day: "Thu", tasks: 8, hafalan: 3 },
  { day: "Fri", tasks: 6, hafalan: 5 },
  { day: "Sat", tasks: 3, hafalan: 2 },
  { day: "Sun", tasks: 5, hafalan: 1 },
];
