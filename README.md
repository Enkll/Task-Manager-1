# 📋 Task Manager - Console Application

[![C++](https://img.shields.io/badge/C%2B%2B-17-00599C?logo=cplusplus)](https://en.cppreference.com/w/cpp/17)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Stable-brightgreen)]()

Высокопроизводительное консольное приложение для управления задачами с поддержкой дедлайнов, автоматических напоминаний и цветного выделения срочных дел.

## ✨ Основные возможности

- **📅 Управление дедлайнами** — установка времени выполнения в минутах
- **⏰ Автоматические напоминания** — уведомления при 30 минут до дедлайна
- **🔴 Визуальное выделение** — срочные задачи (< 60 мин) выделяются красным ANSI-кодом
- **⚠️ Отслеживание просрочек** — оповещения о задачах, которые прошли дедлайн
- **💾 Сохранение данных** — все задачи автоматически сохраняются в `tasks.txt`
- **📊 Статистика** — отслеживание активных и выполненных задач

## 🚀 Быстрый старт

### Требования
- C++17 или выше
- clang или g++ компилятор
- macOS, Linux или Windows (WSL)

### Компиляция

```bash
cd task_manager_project
clang++ -std=c++17 main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
```

### Запуск

```bash
./tutor_tasks
```

## 📖 Использование

```
1. Add Task       — добавить новую задачу с дедлайном
2. Show Tasks     — показать все задачи с оставшимся временем
3. Complete Task  — отметить задачу как выполненную
4. Exit           — выйти из приложения
```

### Пример работы

```
1. Add Task
Choose: 1
Enter task title: Написать отчет
Enter due time in minutes from now: 45
Reminder: у вас осталось 45 минут чтобы сделать задачу "Написать отчет".

2. Show Tasks
Choose: 2
0. Написать отчет - Not Done - due in 44 min (2026-04-23 16:30)  [КРАСНОЕ ВЫДЕЛЕНИЕ]
1. Ревью кода - Done - due in 120 min (2026-04-23 17:00)
```

## 🏗️ Архитектура

### Классы

**Task** — представляет одну задачу
```cpp
- title: string          // название задачи
- completed: bool        // статус выполнения
- dueTime: time_point    // дедлайн выполнения
```

**TaskManager** — управляет коллекцией задач
```cpp
- tasks: vector<Task>
- addTask(title, minutes)
- showTasks()
- checkReminders()
- completeTask(index)
- saveToFile() / loadFromFile()
```

## 📝 Формат сохранения

Задачи сохраняются в `tasks.txt` в формате:
```
[completed]|[title]|[due_time_seconds]
1|Завершенная задача|1713897600
0|Активная задача|1713899400
```

## 🎨 Особенности реализации

- **ANSI цветовой вывод** — красный (#31m) для срочных, зеленый (#32m) для выполненных
- **std::chrono** — точная работа со временем
- **Автосохранение** — данные сохраняются при каждом выходе
- **Обработка ошибок** — валидация ввода и корректная обработка файлов

## 📦 Структура проекта

```
task_manager_project/
├── main.cpp              # Точка входа, главный цикл
├── Task.h / Task.cpp     # Класс Task с методами дедлайна
├── TaskManager.h / TaskManager.cpp  # Менеджер и напоминания
├── tasks.txt             # Сохраненные задачи (автогенерируется)
├── README.md             # Этот файл
├── .gitignore
└── LICENSE
```

## 🔧 Компиляция с отладкой

```bash
clang++ -std=c++17 -g main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
```

## 📊 Примеры кода

### Добавление задачи на 30 минут

```cpp
manager.addTask("Купить продукты", 30);
manager.checkReminders();  // выведет напоминание
```

### Получение оставшегося времени

```cpp
int minutes = task.minutesRemaining();
bool urgent = task.isUrgent();      // < 60 мин
bool overdue = task.isOverdue();    // < 0 мин
```

## 🚦 Состояние проекта

- ✅ Основной функционал
- ✅ Дедлайны и напоминания
- ✅ Цветной вывод
- ✅ Сохранение/загрузка
- ⏳ Синхронизация между устройствами (планируется)

## 📄 Лицензия

MIT License — см. [LICENSE](LICENSE)

## 👨‍💻 Автор

**Enkll** — 2026

---

**💡 Совет:** используйте `./tutor_tasks` вместе с мобильным приложением из `task_manager_mobile` для полного контроля задач.# Task-Manager-1
