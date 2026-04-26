import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, ArrowUp, Lightbulb, Shield, Wrench, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '../../constants/theme';
import { Button } from '../../components/ui/Button';

export default function RouteNavigationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Fake Map Header Area */}
      <View style={[styles.mapPlaceholder, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <X color={COLORS.onBackground} size={24} />
        </TouchableOpacity>
        <View style={styles.liveBadge}>
          <View style={styles.pulseDot} />
          <Text style={styles.liveText}>NAVEGACIÓN ACTIVA</Text>
        </View>
      </View>

      <ScrollView style={styles.sheetContent} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Next Turn Instructions */}
        <View style={styles.instructionsContainer}>
          <View style={[styles.turnCard, styles.activeTurnCard]}>
            <View style={[styles.turnIconBox, { backgroundColor: COLORS.surfaceContainerLowest }]}>
              <ArrowRight color={COLORS.primary} size={28} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.turnTitle}>Gira a la derecha en Av. Reforma</Text>
              <Text style={styles.turnDesc}>Mantente en el carril sombreado</Text>
            </View>
            <Text style={styles.distance}>400m</Text>
          </View>

          <View style={styles.turnCard}>
            <View style={styles.turnIconBox}>
              <ArrowUp color={COLORS.outline} size={24} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.turnTitleUpcoming}>Continúa recto hacia el Bosque</Text>
            </View>
            <Text style={styles.distanceUpcoming}>1.2km</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Sensores en Vivo</Text>

        {/* Live Data Grid */}
        <View style={styles.dataGrid}>
          <View style={[styles.dataCard, { borderColor: 'rgba(204, 167, 47, 0.2)', borderWidth: 1 }]}>
            <View style={styles.cardHeader}>
              <Lightbulb color={COLORS.tertiary} size={24} />
              <Text style={styles.cardStatus}>85%</Text>
            </View>
            <Text style={styles.cardLabel}>ILUMINACIÓN</Text>
            <Text style={styles.cardValue}>Óptima</Text>
          </View>
          
          <View style={styles.dataCard}>
            <View style={styles.cardHeader}>
              <Shield color={COLORS.primary} size={24} />
              <Text style={styles.cardStatus}>0</Text>
            </View>
            <Text style={styles.cardLabel}>INCIDENTES</Text>
            <Text style={styles.cardValue}>Zona Segura</Text>
          </View>

          <View style={[styles.dataCard, { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 16 }]}>
            <Wrench color={COLORS.secondary} size={24} />
            <View>
              <Text style={styles.cardLabel}>ESTADO CICLOVÍA</Text>
              <Text style={styles.cardValue}>Mantenimiento a 2km</Text>
            </View>
          </View>
        </View>
        
        <Button title="Finalizar Recorrido" variant="secondary" style={{ marginTop: 24 }} onPress={() => router.back()} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surfaceContainerLow },
  mapPlaceholder: { height: 350, backgroundColor: COLORS.surfaceContainerHighest, paddingHorizontal: 24 },
  closeBtn: { width: 48, height: 48, backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 24, alignItems: 'center', justifyContent: 'center', elevation: 4 },
  liveBadge: { alignSelf: 'center', backgroundColor: COLORS.surfaceContainerLowest, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100, flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 'auto', marginBottom: 24, elevation: 5 },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  liveText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.onBackground, letterSpacing: 1 },
  sheetContent: { flex: 1, backgroundColor: COLORS.background, borderTopLeftRadius: 40, borderTopRightRadius: 40, marginTop: -40, padding: 24 },
  instructionsContainer: { gap: 12, marginBottom: 32 },
  turnCard: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, backgroundColor: COLORS.surfaceContainerLowest, borderRadius: 24 },
  activeTurnCard: { backgroundColor: 'rgba(0, 109, 67, 0.05)', borderLeftWidth: 4, borderLeftColor: COLORS.primary },
  turnIconBox: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  turnTitle: { fontFamily: FONTS.headline, fontSize: 16, color: COLORS.onBackground },
  turnDesc: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.outline },
  distance: { fontFamily: FONTS.labelExtraBold, fontSize: 14, color: COLORS.primary },
  turnTitleUpcoming: { fontFamily: FONTS.headline, fontSize: 14, color: COLORS.outline },
  distanceUpcoming: { fontFamily: FONTS.labelExtraBold, fontSize: 12, color: COLORS.outline },
  sectionTitle: { fontFamily: FONTS.headlineExtra, fontSize: 20, marginBottom: 16 },
  dataGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  dataCard: { width: '47%', backgroundColor: COLORS.surfaceContainerLowest, padding: 20, borderRadius: 24, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  cardStatus: { fontFamily: FONTS.headlineExtra, fontSize: 16, color: COLORS.onBackground },
  cardLabel: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.outline, letterSpacing: 1, marginBottom: 4 },
  cardValue: { fontFamily: FONTS.headline, fontSize: 16, color: COLORS.onBackground },
});