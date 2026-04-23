#include "Task.h"
#include <iostream>
#include <iomanip>
#include <ctime>

Task::Task(std::string t, std::chrono::system_clock::time_point due)
    : title(std::move(t)), completed(false), dueTime(due) {}

void Task::complete() {
    completed = true;
}

void Task::display() const {
    int minutes = minutesRemaining();
    bool urgent = isUrgent();
    bool overdue = isOverdue();

    const char* red = "\033[31m";
    const char* green = "\033[32m";
    const char* reset = "\033[0m";

    if (overdue || urgent) {
        std::cout << red;
    } else if (completed) {
        std::cout << green;
    }

    std::cout << title << " - "
              << (completed ? "Done" : "Not Done")
              << " - ";

    if (overdue) {
        std::cout << "OVERDUE by " << -minutes << " min";
    } else {
        std::cout << "due in " << minutes << " min";
    }

    std::time_t dueTimeT = std::chrono::system_clock::to_time_t(dueTime);
    std::tm* dueTm = std::localtime(&dueTimeT);
    char buffer[64];
    if (dueTm) {
        std::strftime(buffer, sizeof(buffer), "%F %R", dueTm);
        std::cout << " (" << buffer << ")";
    }

    std::cout << reset << std::endl;
}

bool Task::isCompleted() const {
    return completed;
}

std::string Task::getTitle() const {
    return title;
}

int Task::minutesRemaining() const {
    using namespace std::chrono;
    auto now = system_clock::now();
    auto diff = duration_cast<minutes>(dueTime - now).count();
    return static_cast<int>(diff);
}

bool Task::isUrgent() const {
    return !completed && !isOverdue() && minutesRemaining() < 60;
}

bool Task::isOverdue() const {
    return !completed && minutesRemaining() < 0;
}

std::chrono::system_clock::time_point Task::getDueTime() const {
    return dueTime;
}
