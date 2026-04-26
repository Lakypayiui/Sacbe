import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, TriangleAlert, LightbulbOff, AlertOctagon, ShieldAlert, CarFront, Camera } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { Button } from '../../components/ui/Button';

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top + 24 }]} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Reportar{'\n'}<Text style={{ color: COLORS.primary }}>Incidente</Text></Text>
      <Text style={styles.subtitle}>Tu contribución ayuda a mantener la comunidad segura y las rutas eco-amigables protegidas.</Text>

      {/* Location Context */}
      <View style={styles.locationCard}>
        <View style={styles.locationIcon}>
          <MapPin color={COLORS.onSecondaryContainer} size={24} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.locationLabel}>Ubicación Detectada</Text>
          <Text style={styles.locationText}>Av. Central, Esq. Bosque</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>¿Qué está pasando?</Text>
      
      {/* Categories Grid */}
      <View style={styles.grid}>
        <CategoryButton icon={<TriangleAlert color={COLORS.primary} />} label="Accidente" />
        <CategoryButton icon={<LightbulbOff color={COLORS.primary} />} label="Mala Iluminación" />
        <CategoryButton icon={<AlertOctagon color={COLORS.onPrimary} />} label="Zona de Riesgo" active />
        <CategoryButton icon={<ShieldAlert color={COLORS.primary} />} label="Robo" />
      </View>

      <Text style={styles.sectionTitle}>Evidencia Visual</Text>
      <TouchableOpacity style={styles.uploadBox}>
        <Camera color={COLORS.outline} size={40} style={{ marginBottom: 12 }} />
        <Text style={styles.uploadText}>Sube una foto o video del incidente</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Detalles Adicionales</Text>
      <View style={styles.textAreaContainer}>
        <TextInput 
          style={styles.textArea} 
          multiline 
          numberOfLines={4} 
          placeholder="Describe lo que viste... (opcional)" 
          placeholderTextColor={COLORS.outline}
        />
      </View>

      <Button title="Enviar Reporte" style={{ marginTop: 24 }} />
      <Text style={styles.disclaimer}>TU ANONIMATO ESTÁ PROTEGIDO POR EL PROTOCOLO SACBÉ</Text>
      
      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const CategoryButton = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <TouchableOpacity style={[styles.categoryBtn, active && styles.categoryBtnActive]}>
    <View style={[styles.categoryIconBox, active && styles.categoryIconBoxActive]}>
      {icon}
    </View>
    <Text style={[styles.categoryLabel, active && styles.categoryLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 24, paddingBottom: 40 },
  headerTitle: { fontFamily: FONTS.headlineExtra, fontSize: 40, color: COLORS.onBackground, lineHeight: 44 },
  subtitle: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, marginTop: 16, marginBottom: 32 },
  locationCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surfaceContainerLowest, padding: 20, borderRadius: 32, marginBottom: 32, borderLeftWidth: 4, borderLeftColor: COLORS.tertiaryContainer, elevation: 4 },
  locationIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.secondaryContainer, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  locationLabel: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.outline, textTransform: 'uppercase', letterSpacing: 1 },
  locationText: { fontFamily: FONTS.headlineExtra, fontSize: 16, color: COLORS.onBackground },
  sectionTitle: { fontFamily: FONTS.headlineExtra, fontSize: 20, marginBottom: 16, marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginBottom: 32 },
  categoryBtn: { width: '47%', backgroundColor: COLORS.surfaceContainerLow, padding: 20, borderRadius: 32, alignItems: 'center' },
  categoryBtnActive: { backgroundColor: 'rgba(0, 109, 67, 0.05)', borderWidth: 2, borderColor: COLORS.primary },
  categoryIconBox: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.surfaceContainerHighest, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  categoryIconBoxActive: { backgroundColor: COLORS.primaryContainer },
  categoryLabel: { fontFamily: FONTS.bodyMedium, fontSize: 14, textAlign: 'center', color: COLORS.onBackground },
  categoryLabelActive: { fontFamily: FONTS.headlineExtra },
  uploadBox: { width: '100%', height: 180, borderRadius: 32, backgroundColor: COLORS.surfaceContainerHighest, borderWidth: 2, borderStyle: 'dashed', borderColor: COLORS.outlineVariant, alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  uploadText: { fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.outline },
  textAreaContainer: { backgroundColor: COLORS.surfaceContainerLow, borderRadius: 24, padding: 4 },
  textArea: { backgroundColor: 'transparent', padding: 20, fontFamily: FONTS.body, color: COLORS.onSurface, minHeight: 100, textAlignVertical: 'top' },
  disclaimer: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.outline, textAlign: 'center', marginTop: 16, letterSpacing: 1 },
});