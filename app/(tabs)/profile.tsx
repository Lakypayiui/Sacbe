import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, Shield, Heart, Settings, HelpCircle, LogOut } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { BentoCard } from '../../components/ui/BentoCard';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top + 24 }]} contentContainerStyle={styles.content}>
      
      {/* Profile Hero */}
      <View style={styles.hero}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
          <View style={styles.levelBadge}>
            <Award color={COLORS.onPrimary} size={14} />
            <Text style={styles.levelText}>NIVEL 4</Text>
          </View>
        </View>
        <Text style={styles.userName}>Valentina Maya</Text>
        <Text style={styles.userTitle}>Biciclista Guardiana desde 2023</Text>
      </View>

      {/* Main Stats */}
      <BentoCard style={styles.statsCard}>
        <Text style={styles.statLabel}>RUTAS SEGURAS</Text>
        <View style={styles.statValueRow}>
          <Text style={styles.statBigNumber}>1,248</Text>
          <Text style={styles.statUnit}>km</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: '75%' }]} />
        </View>
        <Text style={styles.progressText}>75km para el siguiente hito</Text>
      </BentoCard>

      {/* Mini Stats Grid */}
      <View style={styles.miniStatsGrid}>
        <BentoCard style={styles.miniStatCard}>
          <Text style={styles.statLabel}>APORTE COMUNITARIO</Text>
          <Text style={[styles.statBigNumber, { fontSize: 36, marginTop: 16 }]}>84</Text>
          <Text style={[styles.progressText, { color: COLORS.secondary }]}>Puntos de Impacto</Text>
        </BentoCard>
        
        <BentoCard style={styles.miniStatCard}>
          <Text style={styles.statLabel}>RACHA ACTUAL</Text>
          <Text style={[styles.statBigNumber, { fontSize: 36, marginTop: 16 }]}>12</Text>
          <Text style={styles.progressText}>Días seguidos</Text>
        </BentoCard>
      </View>

      {/* Badges */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Insignias de Seguridad</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>VER TODO</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.badgesRow}>
        <View style={[styles.badgeItem, { borderLeftWidth: 2, borderLeftColor: COLORS.tertiary }]}>
          <View style={[styles.badgeIconBox, { backgroundColor: 'rgba(115, 92, 0, 0.1)' }]}>
            <Award color={COLORS.tertiary} size={24} />
          </View>
          <Text style={styles.badgeName}>Exploradora de Oro</Text>
        </View>
        <View style={styles.badgeItem}>
          <View style={[styles.badgeIconBox, { backgroundColor: '#f1f5f9' }]}>
            <Shield color="#64748b" size={24} />
          </View>
          <Text style={styles.badgeName}>Escudo de Plata</Text>
        </View>
        <View style={styles.badgeItem}>
          <View style={[styles.badgeIconBox, { backgroundColor: '#ffedd5' }]}>
            <Heart color="#c2410c" size={24} />
          </View>
          <Text style={styles.badgeName}>Vigía Bronce</Text>
        </View>
      </View>

      {/* Settings Menu */}
      <BentoCard style={styles.menuCard}>
        <MenuButton icon={<Settings color={COLORS.primary} />} label="Configuración de Cuenta" />
        <MenuButton icon={<Shield color={COLORS.primary} />} label="Privacidad y Seguridad" />
        <MenuButton icon={<HelpCircle color={COLORS.primary} />} label="Centro de Ayuda" />
        <TouchableOpacity style={styles.logoutBtn}>
          <LogOut color={COLORS.error} size={20} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </BentoCard>

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const MenuButton = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuItemLeft}>
      <View style={styles.menuIconBox}>{icon}</View>
      <Text style={styles.menuItemText}>{label}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 24, paddingBottom: 40 },
  hero: { alignItems: 'center', marginBottom: 32 },
  avatarWrapper: { position: 'relative', marginBottom: 16 },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: COLORS.surfaceContainerLowest },
  levelBadge: { position: 'absolute', bottom: -4, right: 0, backgroundColor: COLORS.tertiary, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, gap: 4, elevation: 5 },
  levelText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.onPrimary, letterSpacing: 1 },
  userName: { fontFamily: FONTS.headlineExtra, fontSize: 28, color: COLORS.onBackground },
  userTitle: { fontFamily: FONTS.bodyMedium, fontSize: 14, color: COLORS.outline },
  statsCard: { padding: 32, marginBottom: 16 },
  statLabel: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.primary, letterSpacing: 1 },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8, marginBottom: 24 },
  statBigNumber: { fontFamily: FONTS.headlineExtra, fontSize: 48, color: COLORS.onBackground, letterSpacing: -2 },
  statUnit: { fontFamily: FONTS.headlineExtra, fontSize: 20, color: COLORS.primary, opacity: 0.6 },
  progressBarBg: { height: 8, width: '100%', backgroundColor: COLORS.surfaceContainerHighest, borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  progressText: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.outline, marginTop: 12 },
  miniStatsGrid: { flexDirection: 'row', gap: 16, marginBottom: 32 },
  miniStatCard: { flex: 1, padding: 24, alignItems: 'center', textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: FONTS.headlineExtra, fontSize: 20, color: COLORS.onBackground },
  seeAllText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.primary, letterSpacing: 1 },
  badgesRow: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  badgeItem: { flex: 1, backgroundColor: COLORS.surfaceContainerLowest, padding: 16, borderRadius: 24, alignItems: 'center', elevation: 2 },
  badgeIconBox: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  badgeName: { fontFamily: FONTS.bodyMedium, fontSize: 11, textAlign: 'center' },
  menuCard: { padding: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 24 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  menuIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.surfaceContainerLow, alignItems: 'center', justifyContent: 'center' },
  menuItemText: { fontFamily: FONTS.labelBold, fontSize: 14, color: COLORS.onBackground },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 20, marginTop: 8 },
  logoutText: { fontFamily: FONTS.labelBold, fontSize: 14, color: COLORS.error },
});