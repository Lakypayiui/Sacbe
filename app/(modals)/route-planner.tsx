import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, MapPin, Navigation, BrainCircuit, History, Star } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { Button } from '../../components/ui/Button';

export default function RoutePlannerModal() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [useACO, setUseACO] = useState(true);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <X color={COLORS.onBackground} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Planificar Sacbé</Text>
        <View style={{ width: 48 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Input Group */}
        <View style={styles.inputGroup}>
          <View style={styles.inputWrapper}>
            <View style={[styles.dot, { backgroundColor: COLORS.secondary }]} />
            <TextInput 
              style={styles.input} 
              placeholder="Origen: Mi ubicación" 
              placeholderTextColor={COLORS.outline}
            />
          </View>
          <View style={styles.inputDivider} />
          <View style={styles.inputWrapper}>
            <View style={[styles.dot, { backgroundColor: COLORS.primary }]} />
            <TextInput 
              style={styles.input} 
              placeholder="¿A dónde vas?" 
              placeholderTextColor={COLORS.outline}
              autoFocus
            />
          </View>
        </View>

        {/* Algorithm Toggle */}
        <TouchableOpacity 
          style={[styles.acoToggle, useACO && styles.acoToggleActive]}
          onPress={() => setUseACO(!useACO)}
        >
          <View style={styles.acoIconBox}>
            <BrainCircuit color={useACO ? COLORS.onPrimary : COLORS.primary} size={20} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.acoTitle, useACO &&