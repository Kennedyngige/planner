import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function PomodoroScreen() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('Focus');

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => setTimeLeft(time => time - 1), 1000);
        } else if (timeLeft === 0 && isActive) {
            handleComplete();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const handleComplete = async () => {
        setIsActive(false);
        const newMode = mode === 'Focus' ? 'Break' : 'Focus';
        setMode(newMode);
        setTimeLeft(newMode === 'Focus' ? 25 * 60 : 5 * 60);
        
        await Notifications.scheduleNotificationAsync({
            content: {
                title: mode === 'Focus' ? "Focus Session Complete!" : "Break Over!",
                body: mode === 'Focus' ? "Time for a short break." : "Ready to focus again?",
            },
            trigger: null,
        });
    };

    const toggleTimer = async () => {
        if (!isActive) {
            const { status } = await Notifications.requestPermissionsAsync();
            if (status !== 'granted') {
                console.warn('Notification permissions not granted');
            }
        }
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'Focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pomodoro Timer</Text>
            <Text style={styles.subtitle}>Stay productive and take sensible breaks.</Text>

            <View style={[styles.circle, isActive && styles.circleActive, { borderColor: mode === 'Focus' ? '#3B82F6' : '#10B981' }]}>
                <Text style={styles.modeText}>{mode}</Text>
                <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
            </View>

            <View style={styles.controls}>
                <TouchableOpacity style={styles.playButton} onPress={toggleTimer}>
                    <Ionicons name={isActive ? "pause" : "play"} size={32} color="#fff" style={!isActive && {marginLeft: 4}} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.resetButton} onPress={resetTimer}>
                    <Ionicons name="refresh" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <View style={styles.modeSwitches}>
                <TouchableOpacity onPress={() => {setMode('Focus'); setTimeLeft(25*60); setIsActive(false);}}>
                    <Text style={[styles.switchText, mode==='Focus' && {color:'#3B82F6'}]}>Focus (25m)</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {setMode('Break'); setTimeLeft(5*60); setIsActive(false);}}>
                    <Text style={[styles.switchText, mode==='Break' && {color:'#3B82F6'}]}>Break (5m)</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0D14', alignItems: 'center', justifyContent: 'center', padding: 24 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#3B82F6', marginBottom: 8 },
    subtitle: { color: '#8B98B8', marginBottom: 48, textAlign: 'center' },
    circle: {
        width: 280, height: 280, borderRadius: 140, borderWidth: 4,
        alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(20,24,36,0.8)',
    },
    circleActive: { shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 10 },
    modeText: { color: '#8B98B8', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
    timeText: { fontSize: 72, fontWeight: 'bold', color: '#fff' },
    controls: { flexDirection: 'row', gap: 16, marginTop: 48, alignItems: 'center' },
    playButton: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#3B82F6', alignItems: 'center', justifyContent: 'center' },
    resetButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#141824', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    modeSwitches: { flexDirection: 'row', gap: 24, marginTop: 48 },
    switchText: { color: '#8B98B8', fontSize: 16, fontWeight: 'bold' }
});
