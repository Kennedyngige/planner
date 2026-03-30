import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTasks } from '../context/TaskContext';
import { Ionicons } from '@expo/vector-icons';

export default function AnalyticsScreen() {
    const { tasks } = useTasks();

    const completedTasks = tasks.filter(t => t.isCompleted);
    const totalTasks = tasks.length;
    const studyHours = completedTasks.length * 1.5; 

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: 24, paddingTop: 60 }}>
            <Text style={styles.title}>Productivity Analytics</Text>

            <View style={styles.grid}>
                <View style={styles.statCard}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                        <Ionicons name="bar-chart" size={28} color="#3B82F6" />
                    </View>
                    <Text style={styles.statValue}>{completedTasks.length} / {totalTasks}</Text>
                    <Text style={styles.statLabel}>Tasks Completed</Text>
                </View>

                <View style={styles.statCard}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.2)' }]}>
                        <Ionicons name="time" size={28} color="#F59E0B" />
                    </View>
                    <Text style={styles.statValue}>{studyHours.toFixed(1)} hrs</Text>
                    <Text style={styles.statLabel}>Focused Time</Text>
                </View>

                <View style={styles.statCard}>
                    <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
                        <Ionicons name="flame" size={28} color="#10B981" />
                    </View>
                    <Text style={styles.statValue}>3 Days</Text>
                    <Text style={styles.statLabel}>Active Streak</Text>
                </View>
            </View>

            <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>Weekly Activity</Text>
                <View style={styles.chartArea}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                        <View key={day} style={styles.barColumn}>
                            <View style={[
                                styles.barStyle, 
                                { height: Math.max(20, Math.random() * 150), backgroundColor: i === 4 ? '#3B82F6' : '#1A2030' }
                            ]} />
                            <Text style={styles.dayLabel}>{day}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0D14' },
    title: { fontSize: 32, fontWeight: 'bold', color: '#3B82F6', marginBottom: 24 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 },
    statCard: {
        width: '47%', backgroundColor: 'rgba(20,24,36,0.8)', padding: 20, borderRadius: 16,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginBottom: 16
    },
    iconBox: { padding: 12, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 16 },
    statValue: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
    statLabel: { fontSize: 13, color: '#8B98B8' },
    chartCard: { backgroundColor: 'rgba(20,24,36,0.8)', padding: 24, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginTop: 8 },
    chartTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 24 },
    chartArea: { height: 180, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
    barColumn: { alignItems: 'center', flex: 1 },
    barStyle: { width: 24, borderRadius: 6 },
    dayLabel: { color: '#8B98B8', fontSize: 12, marginTop: 12 }
});
