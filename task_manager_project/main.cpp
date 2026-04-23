#include "TaskManager.h"
#include <iostream>

int main() {
    TaskManager manager;
    manager.loadFromFile();
    manager.checkReminders();
    int choice;
    std::string title;
    int index;
    int minutes;

    while (true) {
        std::cout << "\n1. Add Task\n";
        std::cout << "2. Show Tasks\n";
        std::cout << "3. Complete Task\n";
        std::cout << "4. Exit\n";
        std::cout << "Choose: ";
        std::cin >> choice;

        if (choice == 1) {
            std::cout << "Enter task title: ";
            std::cin.ignore();
            std::getline(std::cin, title);
            std::cout << "Enter due time in minutes from now: ";
            std::cin >> minutes;
            if (minutes <= 0) {
                minutes = 60;
            }
            manager.addTask(title, minutes);
            manager.checkReminders();
        }
        else if (choice == 2) {
            manager.showTasks();
            manager.checkReminders();
        }
        else if (choice == 3) {
            std::cout << "Enter task index: ";
            std::cin >> index;
            manager.completeTask(index);
            manager.checkReminders();
        }
        else if (choice == 4) {
            break;
        }
        else {
            std::cout << "Invalid choice\n";
        }
    }

    manager.saveToFile();
    return 0;
}
