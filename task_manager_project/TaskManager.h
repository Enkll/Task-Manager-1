#ifndef TASKMANAGER_H
#define TASKMANAGER_H

#include "Task.h"
#include <vector>

class TaskManager {
private:
    std::vector<Task> tasks;

public:
    void addTask(std::string title, int minutesUntilDue);
    void showTasks() const;
    void checkReminders() const;
    void completeTask(int index);
    void saveToFile() const;
    void loadFromFile();
};

#endif