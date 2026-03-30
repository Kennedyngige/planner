import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function DashboardScreen() {
    const { tasks } = useTasks();
    const { currentUser } = useAuth();
    const navigation = useNavigation();

    const today = new Date().toISOString().split('T')[0];
    const todaysTasks = tasks.filter(t => t.date === today);
    const completedTasks = todaysTasks.filter(t => t.isCompleted).length;
    const progress = todaysTasks.length > 0 ? (completedTasks / todaysTasks.length) * 100 : 0;

    const priorityMap = { 'High': 3, 'Medium': 2, 'Low': 1 };
    const topPriorities = todaysTasks
        .filter(t => !t.isCompleted)
        .sort((a, b) => priorityMap[b.priority] - priorityMap[a.priority])
        .slice(0, 3);

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 24 }}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Good morning,</Text>
                    <Text style={styles.name}>Student!</Text>
                    <Text style={styles.quote}>"Small steps every day."</Text>
                </View>
                <View style={styles.streakBadge}>
                    <Ionicons name="flame" size={20} color="#F59E0B" />
                    <View style={{ marginLeft: 8 }}>
                        <Text style={styles.streakTitle}>3 Days</Text>
                        <Text style={styles.streakSubtitle}>Study Streak</Text>
                    </View>
                </View>
            </View>

            <View style={styles.progressCard}>
                <View style={styles.progressHeader}>
                    <Text style={styles.cardTitle}>Today's Progress</Text>
                    <Text style={styles.progressText}>{Math.round(progress)}%</Text>
                </View>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.progressDesc}>{completedTasks} of {todaysTasks.length} tasks completed</Text>
            </View>

            <Text style={styles.sectionTitle}>
                <Ionicons name="checkmark-circle" size={22} color="#10B981" /> Top Priorities
            </Text>
            
            <View style={styles.taskList}>
                {topPriorities.length > 0 ? topPriorities.map(task => (
                    <View key={task.id} style={styles.taskCard}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.taskTitle}>{task.title}</Text>
                            <Text style={[styles.taskPriority, { color: task.priority === 'High' ? '#EF4444' : '#F59E0B' }]}>
                                {task.priority} Priority
                            </Text>
                        </View>
                        <View style={styles.taskTime}>
                            <Ionicons name="time-outline" size={16} color="#8B98B8" />
                            <Text style={styles.taskTimeText}>{task.time}</Text>
                        </View>
                    </View>
                )) : (
                    <View style={styles.emptyTasksCard}>
                        <Text style={styles.emptyText}>All caught up for today! 🎉</Text>
                    </View>
                )}
            </View>

            <TouchableOpacity 
                style={styles.focusCard}
                onPress={() => navigation.navigate('Focus')}
            >
                <Text style={styles.focusTitle}>Ready to focus?</Text>
                <Text style={styles.focusDesc}>Start a 25-minute Pomodoro session to crush your tasks.</Text>
                <View style={styles.focusButton}>
                    <Text style={styles.focusButtonText}>Start Timer</Text>
                </View>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0D14',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 32,
        marginTop: 40,
    },
    greeting: { fontSize: 28, color: '#fff', fontWeight: '500' },
    name: { fontSize: 28, color: '#3B82F6', fontWeight: 'bold', marginBottom: 4 },
    quote: { color: '#8B98B8', fontStyle: 'italic' },
    streakBadge: {
        flexDirection: 'row',
        backgroundColor: 'rgba(20,24,36,0.8)',
        padding: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    streakTitle: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    streakSubtitle: { color: '#8B98B8', fontSize: 12 },
    progressCard: {
        backgroundColor: 'rgba(20,24,36,0.8)',
        borderRadius: 20,
        padding: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    cardTitle: { color: '#fff', fontSize: 18, fontWeight: '600' },
    progressText: { color: '#3B82F6', fontWeight: 'bold', fontSize: 18 },
    progressBarBg: { height: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 6, overflow: 'hidden' },
    progressBarFill: { height: '100%', backgroundColor: '#3B82F6' },
    progressDesc: { color: '#8B98B8', marginTop: 12, fontSize: 14 },
    sectionTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 16, flexDirection: 'row', alignItems: 'center' },
    taskList: { marginBottom: 32 },
    taskCard: {
        backgroundColor: 'rgba(20,24,36,0.8)',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    taskTitle: { color: '#fff', fontSize: 16, fontWeight: '500', marginBottom: 4 },
    taskPriority: { fontSize: 12, fontWeight: '600' },
    taskTime: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
    taskTimeText: { color: '#8B98B8', marginLeft: 4, fontSize: 14 },
    emptyTasksCard: { padding: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(20,24,36,0.5)', borderRadius: 16 },
    emptyText: { color: '#8B98B8' },
    focusCard: {
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(139, 92, 246, 0.3)',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 32,
    },
    focusTitle: { color: '#fff', fontSize: 18, fontWeight: '600', marginBottom: 8 },
    focusDesc: { color: '#8B98B8', textAlign: 'center', marginBottom: 20 },
    focusButton: { backgroundColor: '#8B5CF6', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 12 },
    focusButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
