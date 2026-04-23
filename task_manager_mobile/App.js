import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ScrollView, Modal, Pressable } from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [selectedMinutes, setSelectedMinutes] = useState(60);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Добавить новую задачу
  const addTask = () => {
    if (inputValue.trim() === '') {
      Alert.alert('Ошибка', 'Пожалуйста, введите название задачи');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: inputValue,
      completed: false,
      dueTime: Date.now() + selectedMinutes * 60 * 1000,
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
    setSelectedMinutes(60);
    setShowTimePicker(false);
  };

  // Отметить задачу как выполненную/невыполненную
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Удалить задачу
  const deleteTask = (id) => {
    Alert.alert('Удалить?', 'Вы уверены?', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: () => {
          setTasks(tasks.filter((task) => task.id !== id));
        },
      },
    ]);
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  // Расчет оставшегося времени для задачи
  const getTimeRemaining = (dueTime) => {
    const now = Date.now();
    const diff = dueTime - now;
    const minutes = Math.floor(diff / (60 * 1000));
    return minutes;
  };

  // Проверка, срочная ли задача (< 60 минут)
  const isUrgent = (dueTime) => {
    const minutes = getTimeRemaining(dueTime);
    return minutes > 0 && minutes < 60 && !tasks.find(t => t.dueTime === dueTime)?.completed;
  };

  // Проверка, просрочена ли задача
  const isOverdue = (dueTime) => {
    return getTimeRemaining(dueTime) < 0;
  };

  // Форматирование времени до дедлайна
  const formatTimeRemaining = (minutes) => {
    if (minutes < 0) {
      return `Просрочена на ${-minutes}м`;
    }
    if (minutes < 60) {
      return `${minutes}м осталось`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}ч ${mins}м`;
  };

  // Сортировка задач (срочные в начале)
  const getSortedTasks = () => {
    return [...tasks].sort((a, b) => {
      const aUrgent = isUrgent(a.dueTime) || isOverdue(a.dueTime);
      const bUrgent = isUrgent(b.dueTime) || isOverdue(b.dueTime);
      const aCompleted = a.completed;
      const bCompleted = b.completed;

      // Срочные некомплитные в начало
      if (aUrgent && !aCompleted && (!bUrgent || bCompleted)) return -1;
      if (bUrgent && !bCompleted && (!aUrgent || aCompleted)) return 1;

      // Некомплитные обычные задачи
      if (!aCompleted && bCompleted) return -1;
      if (aCompleted && !bCompleted) return 1;

      // Сортировка по времени (ближайшие дедлайны в начало)
      return a.dueTime - b.dueTime;
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📋 Task Manager</Text>
        <Text style={styles.headerSubtitle}>
          {completedCount}/{totalCount} выполнено
        </Text>
      </View>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Введите новую задачу..."
          placeholderTextColor="#999"
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity 
          style={styles.timeButton} 
          onPress={() => setShowTimePicker(true)}
        >
          <Text style={styles.timeButtonText}>⏱ {selectedMinutes}м</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Time Picker Modal */}
      <Modal
        transparent={true}
        visible={showTimePicker}
        onRequestClose={() => setShowTimePicker(false)}
        animationType="fade"
      >
        <Pressable 
          style={styles.modalOverlay}
          onPress={() => setShowTimePicker(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Выберите время</Text>
            <View style={styles.timeOptions}>
              {[15, 30, 60, 120, 240, 480].map((mins) => (
                <TouchableOpacity
                  key={mins}
                  style={[
                    styles.timeOption,
                    selectedMinutes === mins && styles.timeOptionSelected,
                  ]}
                  onPress={() => setSelectedMinutes(mins)}
                >
                  <Text
                    style={[
                      styles.timeOptionText,
                      selectedMinutes === mins && styles.timeOptionTextSelected,
                    ]}
                  >
                    {mins < 60 ? `${mins}м` : `${Math.floor(mins / 60)}ч`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setShowTimePicker(false)}
            >
              <Text style={styles.modalButtonText}>✓ Готово</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      {/* Tasks List */}
      <ScrollView style={styles.list}>
        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Нет задач</Text>
            <Text style={styles.emptySubtext}>Добавьте первую задачу выше</Text>
          </View>
        ) : (
          getSortedTasks().map((task) => {
            const minutesLeft = getTimeRemaining(task.dueTime);
            const urgent = isUrgent(task.dueTime);
            const overdue = isOverdue(task.dueTime);

            return (
              <View
                key={task.id}
                style={[
                  styles.taskCard,
                  (urgent || overdue) && styles.taskCardUrgent,
                ]}
              >
                <TouchableOpacity
                  style={styles.taskContent}
                  onPress={() => toggleTask(task.id)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      task.completed && styles.checkboxCompleted,
                    ]}
                  >
                    {task.completed && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        styles.taskTitle,
                        task.completed && styles.taskTitleCompleted,
                      ]}
                    >
                      {task.title}
                    </Text>
                    <Text
                      style={[
                        styles.taskTime,
                        (urgent || overdue) && styles.taskTimeUrgent,
                      ]}
                    >
                      {formatTimeRemaining(minutesLeft)}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteTask(task.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Stats */}
      {tasks.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.statsText}>
            Активных: {tasks.filter((t) => !t.completed).length} | Готово: {completedCount}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e8f5e9',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  timeButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeButtonText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  timeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  timeOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  timeOptionSelected: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  timeOptionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  timeOptionTextSelected: {
    color: '#fff',
  },
  modalButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
    padding: 10,
  },
  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  taskCardUrgent: {
    backgroundColor: '#ffebee',
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  taskContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#4CAF50',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  taskTitle: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  taskTitleCompleted: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
  taskTime: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  taskTimeUrgent: {
    color: '#f44336',
    fontWeight: '600',
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 20,
    color: '#f44336',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#999',

    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#bbb',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
});