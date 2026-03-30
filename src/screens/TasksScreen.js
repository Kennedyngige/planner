import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useTasks } from '../context/TaskContext';
import { Ionicons } from '@expo/vector-icons';

export default function TasksScreen() {
    const { tasks, addTask, updateTask, deleteTask } = useTasks();
    const [isAdding, setIsAdding] = useState(false);
    
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [time, setTime] = useState('09:00');
    const [priority, setPriority] = useState('Medium');

    const handleAddTask = () => {
        if (!title) return;
        addTask({ title, date, time, priority, isCompleted: false });
        setIsAdding(false);
        setTitle('');
    };

    const toggleComplete = (task) => updateTask(task.id, { isCompleted: !task.isCompleted });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>My Tasks</Text>
                <TouchableOpacity style={styles.addButton} onPress={() => setIsAdding(true)}>
                    <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {tasks.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="checkbox-outline" size={48} color="#8B98B8" style={{opacity: 0.5}} />
                        <Text style={styles.emptyText}>No tasks yet. Create one to get started!</Text>
                    </View>
                ) : null}

                {tasks.map(task => (
                    <View key={task.id} style={[styles.taskCard, { opacity: task.isCompleted ? 0.6 : 1 }]}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                            <TouchableOpacity 
                                style={[styles.checkbox, task.isCompleted && styles.checkboxActive]} 
                                onPress={() => toggleComplete(task)}
                            >
                                {task.isCompleted && <Ionicons name="checkmark" size={16} color="#fff" />}
                            </TouchableOpacity>
                            <View style={{ marginLeft: 16 }}>
                                <Text style={[styles.taskTitle, task.isCompleted && { textDecorationLine: 'line-through' }]}>
                                    {task.title}
                                </Text>
                                <View style={styles.metaData}>
                                    <Ionicons name="calendar-outline" size={14} color="#8B98B8" />
                                    <Text style={styles.metaText}>{task.date}</Text>
                                    <Ionicons name="time-outline" size={14} color="#8B98B8" style={{marginLeft: 8}} />
                                    <Text style={styles.metaText}>{task.time}</Text>
                                    <Text style={[styles.priorityBadge, { color: task.priority === 'High' ? '#EF4444' : '#F59E0B' }]}>
                                        {task.priority}
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <TouchableOpacity onPress={() => deleteTask(task.id)} style={{ padding: 8 }}>
                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <Modal visible={isAdding} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Create New Task</Text>
                        
                        <Text style={styles.label}>Title</Text>
                        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Read Chapter 4" placeholderTextColor="#8B98B8" />
                        
                        <View style={{ flexDirection: 'row', gap: 12 }}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>Date</Text>
                                <TextInput style={styles.input} value={date} onChangeText={setDate} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>Time</Text>
                                <TextInput style={styles.input} value={time} onChangeText={setTime} />
                            </View>
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 24, gap: 12 }}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsAdding(false)}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveBtn} onPress={handleAddTask}>
                                <Text style={styles.saveText}>Save Task</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0D14' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: 60 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#3B82F6' },
    addButton: { backgroundColor: '#3B82F6', width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    list: { padding: 24, paddingTop: 0 },
    emptyState: { alignItems: 'center', marginTop: 60 },
    emptyText: { color: '#8B98B8', marginTop: 16 },
    taskCard: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: 'rgba(20,24,36,0.8)', padding: 16, borderRadius: 16, marginBottom: 16,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)'
    },
    checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#8B98B8', alignItems: 'center', justifyContent: 'center' },
    checkboxActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
    taskTitle: { fontSize: 16, color: '#fff', fontWeight: '500', marginBottom: 6 },
    metaData: { flexDirection: 'row', alignItems: 'center' },
    metaText: { color: '#8B98B8', fontSize: 12, marginLeft: 4 },
    priorityBadge: { marginLeft: 8, fontSize: 12, fontWeight: '600' },
    
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: '#141824', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
    modalTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginBottom: 20 },
    label: { color: '#8B98B8', marginBottom: 8, marginTop: 16 },
    input: { backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    cancelBtn: { padding: 14, paddingHorizontal: 24 },
    cancelText: { color: '#8B98B8', fontWeight: 'bold' },
    saveBtn: { padding: 14, paddingHorizontal: 24, backgroundColor: '#3B82F6', borderRadius: 12 },
    saveText: { color: '#fff', fontWeight: 'bold' }
});
