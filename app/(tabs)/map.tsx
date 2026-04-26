import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import { Search, Bell, Activity, Zap, Users } from 'lucide-react-native';
import { Colors, Fonts } from '../../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MapScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerLeft}>
          <Image source={{ uri: 'https://i.pravatar.cc/100' }} style={styles.avatar} />
          <Text style={styles.headerTitle}>EcoRuta Segura</Text>
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Bell color={COLORS.primary} size={20} />
        </TouchableOpacity>
      </View>

      {/* Map Background */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude: 19.4326, // CDMX o la ubicación que prefieras
          longitude: -99.1332,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        customMapStyle={mapStyle} // Para darle el tono verde/oscuro minimalista
      />

      {/* UI Overlays */}
      <View style={[styles.overlayContainer, { top: insets.top + 80 }]}>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search color={COLORS.outline} size={20} />
          <TextInput 
            style={styles.searchInput}
            placeholder="¿A dónde vamos hoy?"
            placeholderTextColor={COLORS.outline}
          />
        </View>

        {/* Safety Score Widget */}
        <View style={styles.scoreWidget}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>85</Text>
          </View>
          <View>
            <Text style={styles.scoreLabel}>Puntaje de Seguridad</Text>
            <Text style={styles.scoreTitle}>Zona Altamente Segura</Text>
          </View>
        </View>
      </View>

      {/* Bottom Floating Stats */}
      <View style={styles.bottomOverlay}>
        <TouchableOpacity style={styles.actionButton}>
          <Activity color={COLORS.onPrimary} size={24} />
          <Text style={styles.actionButtonText}>Planificar Ruta Segura</Text>
        </TouchableOpacity>

        <View style={styles.statsPanel}>
          <View style={[styles.statItem, { backgroundColor: 'rgba(0, 109, 67, 0.1)', borderRadius: 24 }]}>
            <Leaf color={COLORS.primary} size={16} />
            <Text style={styles.statLabel}>CO2 Ahorrado</Text>
            <Text style={styles.statValue}>2.4kg</Text>
          </View>
          <View style={styles.statItem}>
            <Zap color={COLORS.secondary} size={16} />
            <Text style={styles.statLabel}>Pasos Sacbé</Text>
            <Text style={styles.statValue}>12.5k</Text>
          </View>
          <View style={styles.statItem}>
            <Users color={COLORS.tertiary} size={16} />
            <Text style={styles.statLabel}>En Ruta</Text>
            <Text style={styles.statValue}>148</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 24, paddingBottom: 16,
    backgroundColor: 'rgba(248, 249, 255, 0.8)',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(0, 109, 67, 0.2)' },
  headerTitle: { fontFamily: FONTS.headlineExtra, fontSize: 18, color: COLORS.primary },
  bellButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  overlayContainer: { position: 'absolute', left: 24, right: 24, gap: 16, zIndex: 10, pointerEvents: 'box-none' },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 24, paddingVertical: 16, borderRadius: 100,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 5,
  },
  searchInput: { flex: 1, fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.onSurface },
  scoreWidget: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 16, borderRadius: 32, alignSelf: 'flex-start',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 5,
  },
  scoreCircle: { width: 48, height: 48, borderRadius: 24, borderWidth: 4, borderColor: COLORS.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  scoreText: { fontFamily: FONTS.labelBold, fontSize: 14, color: COLORS.onSurface },
  scoreLabel: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.outline, textTransform: 'uppercase', letterSpacing: 1 },
  scoreTitle: { fontFamily: FONTS.headline, fontSize: 14, color: COLORS.primary },
  bottomOverlay: { position: 'absolute', bottom: 110, left: 24, right: 24, gap: 24, zIndex: 10, alignItems: 'center' },
  actionButton: {
    flexDirection: 'row', alignItems: 'center', gap: 12, justifyContent: 'center',
    backgroundColor: COLORS.primary, width: '100%', maxWidth: 300,
    paddingVertical: 20, borderRadius: 100,
    shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
  },
  actionButtonText: { fontFamily: FONTS.headlineExtra, fontSize: 18, color: COLORS.onPrimary },
  statsPanel: {
    flexDirection: 'row', backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 8, borderRadius: 40, width: '100%',
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 16, gap: 4 },
  statLabel: { fontFamily: FONTS.labelBold, fontSize: 10, color: COLORS.outline, textTransform: 'uppercase', letterSpacing: 0.5 },
  statValue: { fontFamily: FONTS.headlineExtra, fontSize: 14, color: COLORS.onSurface },
});

// JSON opcional para el estilo de Google Maps (Silver / Retro)
const mapStyle = [
  { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  // ... añadir resto de configuración para estilo minimalista
];