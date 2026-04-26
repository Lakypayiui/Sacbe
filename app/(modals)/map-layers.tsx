import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Car, AlertTriangle, Lightbulb, Users } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';

export default function MapLayersModal() {
  const [layers, setLayers] = useState({ traffic: true, incidents: false, lighting: true, community: true });

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.handle} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Map Explorer</Text>
          <Text style={styles.subtitle}>Personaliza tus capas de seguridad</Text>
        </View>
        <View style={styles.syncBadge}>
          <Text style={styles.syncText}>LIVE SYNC</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <LayerOption 
          icon={<Car color={COLORS.primary} size={24} />} 
          title="Tráfico" 
          desc="Congestión en la vía" 
          active={layers.traffic} 
          onToggle={() => toggleLayer('traffic')} 
        />
        <LayerOption 
          icon={<AlertTriangle color={COLORS.error} size={24} />} 
          title="Incidentes" 
          desc="Alertas activas" 
          active={layers.incidents} 
          onToggle={() => toggleLayer('incidents')} 
        />
        <LayerOption 
          icon={<Lightbulb color={COLORS.tertiary} size={24} />} 
          title="Iluminación" 
          desc="Estado de farolas" 
          active={layers.lighting} 
          onToggle={() => toggleLayer('lighting')} 
        />
        <LayerOption 
          icon={<Users color={COLORS.secondary} size={24} />} 
          title="Comunidad" 
          desc="Reportes en vivo" 
          active={layers.community} 
          onToggle={() => toggleLayer('community')} 
        />
      </View>
    </View>
  );
}

interface LayerOptionProps { icon: React.ReactNode; title: string; desc: string; active: boolean; onToggle: () => void; }

const LayerOption = ({ icon, title, desc, active, onToggle }: LayerOptionProps) => (
  <TouchableOpacity style={[styles.layerCard, active && styles.layerCardActive]} onPress={onToggle} activeOpacity={0.8}>
    <View style={styles.cardHeader}>
      <View style={styles.iconBox}>{icon}</View>
      <Switch 
        value={active} 
        onValueChange={onToggle} 
        trackColor={{ false: COLORS.outlineVariant, true: COLORS.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
    <View>
      <Text style={styles.layerTitle}>{title}</Text>
      <Text style={styles.layerDesc}>{desc}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surfaceContainerLowest, padding: 32, borderTopLeftRadius: 40, borderTopRightRadius: 40 },
  handle: { width: 48, height: 6, backgroundColor: COLORS.outlineVariant, opacity: 0.3, borderRadius: 4, alignSelf: 'center', marginBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  title: { fontFamily: FONTS.headlineExtra, fontSize: 28, color: COLORS.onBackground },
  subtitle: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, marginTop: 4 },
  syncBadge: { backgroundColor: 'rgba(97, 246, 234, 0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100 },
  syncText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.secondary, letterSpacing: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  layerCard: { width: '47%', backgroundColor: COLORS.surfaceContainerLow, borderRadius: 32, padding: 20, minHeight: 160, justifyContent: 'space-between', borderWidth: 1, borderColor: 'transparent' },
  layerCardActive: { backgroundColor: COLORS.surfaceContainerLowest, borderColor: 'rgba(0, 109, 67, 0.1)', elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  iconBox: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', elevation: 2 },
  layerTitle: { fontFamily: FONTS.headlineExtra, fontSize: 16, color: COLORS.onBackground },
  layerDesc: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.outline, marginTop: 4 },
});