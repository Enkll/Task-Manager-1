# Task Manager - Console Application

**Version:** 1.0.0  
**Author:** Enkll  
**License:** MIT  
**Language:** C++17  
**Repository:** https://github.com/Enkll/Task-Manager-1

## Description

High-performance console application for task management with deadline tracking, automatic reminders, and ANSI color highlighting for urgent tasks.

## Features

- 📅 Deadline management with minute-precision timing
- ⏰ Automatic reminders at 30 minutes before deadline
- 🔴 ANSI color highlighting for urgent tasks (< 60 min)
- ⚠️ Overdue task notifications
- 💾 Automatic data persistence to tasks.txt
- 📊 Task statistics and progress tracking

## Requirements

- C++17 or later
- clang or g++ compiler
- Standard library (chrono, fstream, iostream, vector)

## Compilation

```bash
clang++ -std=c++17 main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
```

With debugging symbols:
```bash
clang++ -std=c++17 -g main.cpp TaskManager.cpp Task.cpp -o tutor_tasks
```

## Usage

```bash
./tutor_tasks
```

## Project Structure

- **main.cpp** — Entry point and main event loop
- **Task.h / Task.cpp** — Task class with deadline management
- **TaskManager.h / TaskManager.cpp** — Manager class with persistence and reminders
- **tasks.txt** — Auto-generated file with saved tasks

## Data Format

Tasks are stored in `tasks.txt` with format:
```
[completed]|[title]|[due_time_unix]
```

Example:
```
1|Completed task|1713897600
0|Active task|1713899400
```

## Technical Highlights

- **std::chrono::system_clock** for precise time operations
- **ANSI escape codes** for terminal colors
- **std::vector** for dynamic task storage
- **Automatic file I/O** for data persistence
- **Error handling** for invalid input

## Status

✅ Stable - Ready for production use

## Integration

Works seamlessly with the React Native mobile app (task_manager_mobile) for cross-platform task management.
