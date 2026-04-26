import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, Navigation, BrainCircuit, CheckCircle2, Clock, Route as RouteIcon } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { BentoCard } from '../../components/ui/BentoCard';
import { Button } from '../../components/ui/Button';

export default function RoutesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top + 24 }]} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Planifica tu Viaje</Text>

      {/* Search Inputs */}
      <View style={styles.searchBox}>
        <View style={styles.inputRow}>
          <View style={[styles.dot, { backgroundColor: COLORS.secondary }]} />
          <TextInput style={styles.input} placeholder="Origen: Mi ubicación" placeholderTextColor={COLORS.outline} />
        </View>
        <View style={styles.divider} />
        <View style={styles.inputRow}>
          <View style={[styles.dot, { backgroundColor: COLORS.primary }]} />
          <TextInput style={styles.input} placeholder="Destino: ¿A dónde vas?" placeholderTextColor={COLORS.outline} />
        </View>
      </View>

      {/* ACO Algorithm Banner */}
      <View style={styles.acoBanner}>
        <View style={styles.acoLeft}>
          <BrainCircuit color={COLORS.tertiaryContainer} size={20} />
          <Text style={styles.acoText}>Algoritmo ACO Activo</Text>
        </View>
        <View style={styles.acoRight}>
          <Text style={styles.acoRightText}>Ruta Más Segura</Text>
          <CheckCircle2 color={COLORS.primary} size={16} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Rutas Recomendadas</Text>

      {/* Recommended Route Card */}
      <BentoCard highlightColor={COLORS.tertiaryContainer} style={styles.recommendedCard}>
        <View style={styles.cardHeader}>
          <View>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>RECOMENDADA</Text>
            </View>
            <Text style={styles.routeName}>Ruta Blanca</Text>
            <Text style={styles.routeDesc}>Vía Sacbé • Iluminación constante</Text>
          </View>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreValue}>98<Text style={styles.scoreMax}>/100</Text></Text>
            <Text style={styles.scoreLabel}>Seguridad Alta</Text>
          </View>
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Clock color={COLORS.outline} size={16} />
            <Text style={styles.metricText}>12 min</Text>
          </View>
          <View style={styles.metric}>
            <RouteIcon color={COLORS.outline} size={16} />
            <Text style={styles.metricText}>2.4 km</Text>
          </View>
        </View>

        <Button title="Ir" style={styles.goButton} textStyle={{ fontSize: 14 }} />
      </BentoCard>
      
      {/* Other options would go here */}
      <View style={{ height: 100 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 24, paddingBottom: 120 },
  headerTitle: { fontFamily: FONTS.headlineExtra, fontSize: 32, color: COLORS.onBackground, marginBottom: 24 },
  searchBox: { backgroundColor: COLORS.surfaceContainerLow, borderRadius: 32, padding: 20, marginBottom: 24 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 16, paddingHorizontal: 16, height: 56 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
  input: { flex: 1, fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.onSurface },
  divider: { height: 12 },
  acoBanner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  acoLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  acoText: { fontFamily: FONTS.labelBold, fontSize: 12, color: COLORS.outline, textTransform: 'uppercase', letterSpacing: 1 },
  acoRight: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(0, 109, 67, 0.1)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100, borderWidth: 1, borderColor: 'rgba(0, 109, 67, 0.2)' },
  acoRightText: { fontFamily: FONTS.headlineExtra, fontSize: 14, color: COLORS.primary },
  sectionTitle: { fontFamily: FONTS.headlineExtra, fontSize: 20, marginBottom: 16 },
  recommendedCard: { padding: 24 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  badgeContainer: { backgroundColor: COLORS.primaryContainer, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
  badgeText: { color: COLORS.onPrimary, fontFamily: FONTS.labelExtraBold, fontSize: 10, letterSpacing: 1 },
  routeName: { fontFamily: FONTS.headlineExtra, fontSize: 24, color: COLORS.onBackground },
  routeDesc: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.outline },
  scoreContainer: { alignItems: 'flex-end' },
  scoreValue: { fontFamily: FONTS.headlineExtra, fontSize: 32, color: COLORS.primary },
  scoreMax: { fontSize: 14, color: COLORS.outline, fontWeight: '400' },
  scoreLabel: { fontFamily: FONTS.labelBold, fontSize: 10, color: COLORS.primary, textTransform: 'uppercase' },
  metricsRow: { flexDirection: 'row', gap: 24, marginBottom: 24, borderTopWidth: 1, borderTopColor: COLORS.surfaceContainerLow, paddingTop: 16 },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metricText: { fontFamily: FONTS.headline, fontSize: 14 },
  goButton: { paddingVertical: 12, width: '100%' },
});