import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../config/firebase';
import { localDB } from '../services/db';
import { useAuth } from './AuthContext';
import { collection, doc, setDoc, deleteDoc, query, onSnapshot } from 'firebase/firestore';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        loadLocalData();
        if (currentUser) {
            setupRealtimeSync();
        }
    }, [currentUser]);

    const loadLocalData = async () => {
        const localTasks = await localDB.getAll('tasks');
        const localCourses = await localDB.getAll('courses');
        setTasks(localTasks);
        setCourses(localCourses);
    };

    const setupRealtimeSync = () => {
        if (!currentUser) return;
        const q = query(collection(db, 'users', currentUser.uid, 'tasks'));
        onSnapshot(q, (snapshot) => {
            const remoteTasks = [];
            snapshot.forEach(doc => {
                const data = { id: doc.id, ...doc.data() };
                remoteTasks.push(data);
                localDB.put('tasks', data);
            });
            setTasks(remoteTasks);
        });
    };

    const generateId = () => Math.random().toString(36).substring(2, 9);

    const addTask = async (taskData) => {
        const newTask = { ...taskData, id: generateId(), createdAt: Date.now() };
        setTasks(prev => [...prev, newTask]);
        await localDB.put('tasks', newTask);

        // Sync optimism
        if (currentUser) {
            try {
                const docRef = doc(db, 'users', currentUser.uid, 'tasks', newTask.id);
                await setDoc(docRef, newTask);
            } catch (e) {
                await localDB.addSyncAction('CREATE', 'tasks', newTask);
            }
        }
    };

    const updateTask = async (taskId, updates) => {
        const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, ...updates } : t);
        setTasks(updatedTasks);
        const updatedTask = updatedTasks.find(t => t.id === taskId);
        await localDB.put('tasks', updatedTask);

        if (currentUser) {
            try {
                const docRef = doc(db, 'users', currentUser.uid, 'tasks', taskId);
                await setDoc(docRef, updatedTask);
            } catch (e) {
                await localDB.addSyncAction('UPDATE', 'tasks', updatedTask);
            }
        }
    };

    const deleteTask = async (taskId) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
        await localDB.delete('tasks', taskId);

        if (currentUser) {
            try {
                const docRef = doc(db, 'users', currentUser.uid, 'tasks', taskId);
                await deleteDoc(docRef);
            } catch(e) {
                await localDB.addSyncAction('DELETE', 'tasks', { id: taskId });
            }
        }
    };

    const addCourse = async (courseData) => {
        const newCourse = { ...courseData, id: generateId() };
        setCourses(prev => [...prev, newCourse]);
        await localDB.put('courses', newCourse);
    }

    return (
        <TaskContext.Provider value={{ tasks, courses, addTask, updateTask, deleteTask, addCourse }}>
            {children}
        </TaskContext.Provider>
    );
};
