#include "TaskManager.h"
#include <iostream>
#include <fstream>
#include <chrono>

void TaskManager::addTask(std::string title, int minutesUntilDue) {
    auto due = std::chrono::system_clock::now() + std::chrono::minutes(minutesUntilDue);
    tasks.emplace_back(std::move(title), due);
}

void TaskManager::showTasks() const {
    if (tasks.empty()) {
        std::cout << "No tasks available." << std::endl;
        return;
    }

    for (int i = 0; i < static_cast<int>(tasks.size()); i++) {
        std::cout << i << ". ";
        tasks[i].display();
    }
}

void TaskManager::checkReminders() const {
    bool shown = false;
    for (const auto& task : tasks) {
        if (task.isCompleted()) {
            continue;
        }

        int minutes = task.minutesRemaining();
        if (minutes <= 30 && minutes >= 0) {
            std::cout << "Reminder: у вас осталось " << minutes << " минут чтобы сделать задачу \""
                      << task.getTitle() << "\"." << std::endl;
            shown = true;
        } else if (minutes < 0) {
            std::cout << "Reminder: задача \"" << task.getTitle()
                      << "\" просрочена на " << -minutes << " минут." << std::endl;
            shown = true;
        }
    }
    if (shown) {
        std::cout << std::endl;
    }
}

void TaskManager::completeTask(int index) {
    if (index >= 0 && index < static_cast<int>(tasks.size())) {
        tasks[index].complete();
    } else {
        std::cout << "Invalid index" << std::endl;
    }
}

void TaskManager::saveToFile() const {
    std::ofstream file("tasks.txt");
    if (!file) {
        return;
    }

    for (const auto& task : tasks) {
        auto dueSeconds = std::chrono::duration_cast<std::chrono::seconds>(task.getDueTime().time_since_epoch()).count();
        file << (task.isCompleted() ? "1" : "0") << "|" << task.getTitle() << "|" << dueSeconds << "\n";
    }
}

void TaskManager::loadFromFile() {
    tasks.clear();

    std::ifstream file("tasks.txt");
    if (!file) {
        return;
    }

    std::string line;
    while (std::getline(file, line)) {
        auto firstSep = line.find('|');
        if (firstSep == std::string::npos) {
            continue;
        }

        auto secondSep = line.find('|', firstSep + 1);
        bool completed = (line.substr(0, firstSep) == "1");
        std::string title;
        std::chrono::system_clock::time_point due;

        if (secondSep == std::string::npos) {
            title = line.substr(firstSep + 1);
            due = std::chrono::system_clock::now() + std::chrono::hours(24);
        } else {
            title = line.substr(firstSep + 1, secondSep - firstSep - 1);
            std::string dueStr = line.substr(secondSep + 1);
            try {
                std::time_t dueSeconds = static_cast<std::time_t>(std::stoll(dueStr));
                due = std::chrono::system_clock::from_time_t(dueSeconds);
            } catch (...) {
                due = std::chrono::system_clock::now() + std::chrono::hours(24);
            }
        }

        Task t(std::move(title), due);
        if (completed) {
            t.complete();
        }

        tasks.push_back(std::move(t));
    }
}
