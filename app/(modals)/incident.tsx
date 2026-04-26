import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Camera, MapPin, AlertTriangle } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { Button } from '../../components/ui/Button';

export default function IncidentModal() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X color={COLORS.onBackground} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nuevo Reporte</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.locationTag}>
          <MapPin size={14} color={COLORS.secondary} />
          <Text style={styles.locationText}>Detectado: Ciclovía Reforma</Text>
        </View>

        <Text style={styles.label}>TIPO DE INCIDENTE</Text>
        <View style={styles.typeGrid}>
          {['Accidente', 'Bache', 'Iluminación', 'Riesgo'].map((type) => (
            <TouchableOpacity key={type} style={styles.typeItem}>
              <Text style={styles.typeLabel}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.photoArea}>
          <Camera size={32} color={COLORS.outline} />
          <Text style={styles.photoText}>Añadir evidencia visual</Text>
        </TouchableOpacity>

        <TextInput 
          style={styles.input} 
          placeholder="Descripción adicional..." 
          multiline
        />

        <Button title="Publicar Reporte" style={{ marginTop: 'auto' }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surfaceContainerLowest },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 24, alignItems: 'center' },
  headerTitle: { fontFamily: FONTS.headline, fontSize: 18 },
  content: { flex: 1, padding: 24 },
  locationTag: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 32 },
  locationText: { fontFamily: FONTS.labelBold, fontSize: 12, color: COLORS.secondary },
  label: { fontFamily: FONTS.labelExtra, fontSize: 10, color: COLORS.outline, marginBottom: 16 },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 32 },
  typeItem: { paddingHorizontal: 20, paddingVertical: 12, backgroundColor: COLORS.surfaceContainerLow, borderRadius: 100 },
  typeLabel: { fontFamily: FONTS.headline, fontSize: 14, color: COLORS.onBackground },
  photoArea: { height: 160, backgroundColor: COLORS.surfaceContainerLow, borderRadius: 32, borderStyle: 'dashed', borderWidth: 2, borderColor: COLORS.outlineVariant, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  photoText: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, marginTop: 8 },
  input: { fontFamily: FONTS.body, fontSize: 16, minHeight: 100, textAlignVertical: 'top' }
});