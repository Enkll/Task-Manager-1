#ifndef TASK_H
#define TASK_H

#include <string>
#include <chrono>

class Task {
private:
    std::string title;
    bool completed;
    std::chrono::system_clock::time_point dueTime;

public:
    Task(std::string t, std::chrono::system_clock::time_point due);

    void complete();
    void display() const;
    bool isCompleted() const;
    std::string getTitle() const;
    int minutesRemaining() const;
    bool isUrgent() const;
    bool isOverdue() const;
    std::chrono::system_clock::time_point getDueTime() const;
};

#endif