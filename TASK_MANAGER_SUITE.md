# Task Manager - Complete Project Suite

Professional task management solution with desktop and mobile components.

## 📦 Projects

### 1. Task Manager Console (C++17)
**Location:** `/task_manager_project`

Enterprise-grade console application for local task management with deadline tracking.

```
Features:
✓ Deadline management with minute precision
✓ Automatic reminders at 30 minutes before deadline
✓ ANSI color highlighting (red for urgent < 60 min)
✓ File persistence (tasks.txt)
✓ Real-time overdue detection

Build: clang++ -std=c++17 main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
Run: ./tutor_tasks

Perfect for: Power users, terminal workflows, automation
```

### 2. Task Manager Mobile (React Native + Expo)
**Location:** `/task_manager_mobile`

Cross-platform mobile application for on-the-go task management.

```
Features:
✓ Deadline selection (15m, 30m, 1h, 2h, 4h, 8h)
✓ Intelligent auto-sorting (urgent → active → completed)
✓ Red highlighting for urgent tasks (< 60 min)
✓ Real-time deadline countdown
✓ Fully offline - no server required

Install: npm install && npm start
Scan QR code in Expo Go app

Perfect for: Mobile users, quick task entry, on-the-go management
```

---

## 🚀 Quick Start

### Console (macOS/Linux/WSL)
```bash
cd task_manager_project
clang++ -std=c++17 main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
./tutor_tasks
```

### Mobile (iOS/Android)
```bash
cd task_manager_mobile
npm install
npm start
# Scan QR code with Expo Go
```

---

## 📋 Project Files

### Console Project Structure
```
task_manager_project/
├── main.cpp              # 54 lines - event loop & user input
├── Task.h/Task.cpp       # 65 lines - deadline & urgency logic
├── TaskManager.h/.cpp    # 108 lines - CRUD + reminders + persistence
├── tasks.txt             # auto-generated storage
├── README.md             # detailed documentation
├── LICENSE              # MIT license
├── CONTRIBUTING.md      # contribution guidelines
├── PROJECT.md           # technical specifications
├── .gitignore          # git configuration
└── .github/workflows/   # CI/CD pipeline
```

### Mobile Project Structure
```
task_manager_mobile/
├── App.js               # 482 lines - complete app
├── app.json             # Expo configuration
├── package.json         # dependencies & metadata
├── README.md            # installation & usage guide
├── LICENSE              # MIT license
├── CONTRIBUTING.md      # code style guidelines
├── .gitignore          # git configuration
└── PUBLICATION_GUIDE.md # App Store deployment guide
```

---

## 💡 Key Algorithms

### Smart Sorting (Mobile)
```
Priority 1: Urgent & Active (dueTime < 60 min, !completed)
Priority 2: Active Tasks (dueTime > 60 min, !completed)
Priority 3: Completed Tasks (!active)

Within each group: sorted by dueTime (nearest first)
```

### Reminder Logic (Console & Mobile)
```
If minutesRemaining <= 30 && minutesRemaining >= 0:
  → Display: "У вас осталось X минут чтобы сделать задачу"

If minutesRemaining < 0:
  → Display: "Задача просрочена на X минут"
  → Highlight: RED (ANSI #31m)
```

---

## 🎯 Resume Highlights

✅ **Architecture:** Proper separation of concerns (Task, TaskManager, UI)  
✅ **Languages:** C++17 & React Native expertise demonstrated  
✅ **Data Structures:** std::vector, std::chrono, std::map  
✅ **File I/O:** Robust file parsing with error handling  
✅ **UI/UX:** ANSI colors, responsive React Native components  
✅ **Time Handling:** Precision deadline calculation and formatting  
✅ **Documentation:** Professional README, LICENSE, CONTRIBUTING  
✅ **DevOps:** CI/CD workflow, .gitignore, multiple platforms  

---

## 📊 Statistics

| Metric | Value |
|--------|-------|
| Total Lines of Code | ~700 |
| C++ Files | 5 (headers + implementation) |
| React Components | 1 (monolithic, can be split) |
| Functions/Methods | 25+ |
| Supported Platforms | macOS, Linux, Windows (WSL), iOS, Android |
| External Dependencies | std library only (C++) / React Native (mobile) |

---

## 🔗 GitHub Instructions

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit: Task Manager suite with console and mobile apps"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git push -u origin main
```

---

## 📝 License

MIT © 2026 Enkll

Both projects are open source and ready for portfolio presentation.

---

**Ready for GitHub? All files are prepared! 🚀**
