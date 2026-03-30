import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useTasks } from '../context/TaskContext';
import { Ionicons } from '@expo/vector-icons';

export default function CoursesScreen() {
    const { courses, addCourse } = useTasks();
    const [isAdding, setIsAdding] = useState(false);
    const [courseName, setCourseName] = useState('');

    const handleAddCourse = () => {
        if (!courseName) return;
        addCourse({ name: courseName, color: '#3B82F6' });
        setIsAdding(false);
        setCourseName('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>My Courses</Text>
                <TouchableOpacity style={styles.addButton} onPress={() => setIsAdding(true)}>
                    <Ionicons name="add" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {courses.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="book-outline" size={48} color="#8B98B8" style={{opacity: 0.5}} />
                        <Text style={styles.emptyText}>No courses added yet.</Text>
                    </View>
                ) : null}

                <View style={styles.grid}>
                    {courses.map(course => (
                        <View key={course.id} style={styles.courseCard}>
                            <View style={[styles.cardAccent, { backgroundColor: course.color }]} />
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconBox, { backgroundColor: `${course.color}20` }]}>
                                    <Ionicons name="book" size={24} color={course.color} />
                                </View>
                                <Ionicons name="ellipsis-vertical" size={20} color="#8B98B8" />
                            </View>
                            <Text style={styles.courseName}>{course.name}</Text>
                            <Text style={styles.courseDetails}>0 upcoming tasks</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

            <Modal visible={isAdding} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Add Course</Text>
                        <TextInput 
                            style={styles.input} 
                            value={courseName} 
                            onChangeText={setCourseName} 
                            placeholder="e.g. Calculus II" 
                            placeholderTextColor="#8B98B8"
                            autoFocus
                        />
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 24, gap: 12 }}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsAdding(false)}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveBtn} onPress={handleAddCourse}>
                                <Text style={styles.saveText}>Save Course</Text>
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
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    courseCard: {
        width: '48%', backgroundColor: 'rgba(20,24,36,0.8)', padding: 16, borderRadius: 16,
        marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', overflow: 'hidden'
    },
    cardAccent: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 4 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
    iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    courseName: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
    courseDetails: { fontSize: 12, color: '#8B98B8' },
    
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: '#141824', padding: 24, paddingBottom: 40, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
    modalTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginBottom: 20 },
    input: { backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    cancelBtn: { padding: 14, paddingHorizontal: 24 },
    cancelText: { color: '#8B98B8', fontWeight: 'bold' },
    saveBtn: { padding: 14, paddingHorizontal: 24, backgroundColor: '#3B82F6', borderRadius: 12 },
    saveText: { color: '#fff', fontWeight: 'bold' }
});
