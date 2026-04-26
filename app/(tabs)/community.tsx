import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Map, ThumbsUp, MessageCircle, Leaf } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { BentoCard } from '../../components/ui/BentoCard';

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top + 24 }]} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Community Insights</Text>
      <Text style={styles.subtitle}>Alertas en tiempo real e historias de la Vía Sacbé.</Text>

      {/* Featured Post */}
      <BentoCard highlightColor={COLORS.tertiaryContainer} style={{ padding: 0, overflow: 'hidden', marginTop: 24 }}>
        <View style={{ padding: 24 }}>
          <View style={styles.postHeader}>
            <View style={styles.userRow}>
              <View style={styles.avatarPlaceholder} />
              <View>
                <Text style={styles.userName}>Mateo Ruiz</Text>
                <Text style={styles.timeAgo}>HACE 2 MIN</Text>
              </View>
            </View>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>VERIFICADO</Text>
            </View>
          </View>

          <Text style={styles.postTitle}>Nueva iluminación Sacbé activa cerca del parque</Text>
          <Text style={styles.postBody}>Los nuevos caminos LED solares están activos esta noche. Visibilidad 10/10.</Text>
        </View>

        <View style={styles.imageWrapper}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop' }} style={styles.postImage} />
          <View style={styles.locationTag}>
            <Map color={COLORS.primary} size={14} />
            <Text style={styles.locationTagText}>Zona 10, Sector G</Text>
          </View>
        </View>

        <View style={styles.postFooter}>
          <View style={styles.actionRow}>
            <ThumbsUp color={COLORS.primary} size={20} />
            <Text style={styles.actionText}>128</Text>
          </View>
          <View style={styles.actionRow}>
            <MessageCircle color={COLORS.outline} size={20} />
            <Text style={styles.actionText}>14</Text>
          </View>
        </View>
      </BentoCard>

      {/* Milestone Card */}
      <BentoCard style={{ backgroundColor: COLORS.surfaceContainerHighest }}>
        <View style={styles.milestoneHeader}>
          <Leaf color={COLORS.secondary} size={16} />
          <Text style={styles.milestoneLabel}>Hito Ecológico</Text>
        </View>
        <Text style={styles.postTitle}>¡La comunidad alcanzó 50k Km Verdes!</Text>
        <Text style={[styles.postBody, { marginTop: 8 }]}>Juntos hemos ahorrado 12 toneladas de CO2 este mes.</Text>
      </BentoCard>

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 24, paddingBottom: 40 },
  headerTitle: { fontFamily: FONTS.headlineExtra, fontSize: 36, color: COLORS.onBackground },
  subtitle: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, marginTop: 8 },
  postHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatarPlaceholder: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primaryContainer, opacity: 0.2 },
  userName: { fontFamily: FONTS.labelExtraBold, fontSize: 14, color: COLORS.onSurface },
  timeAgo: { fontFamily: FONTS.labelBold, fontSize: 10, color: COLORS.outline, marginTop: 2 },
  verifiedBadge: { backgroundColor: 'rgba(0, 106, 100, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 100 },
  verifiedText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.secondary },
  postTitle: { fontFamily: FONTS.headlineExtra, fontSize: 20, color: COLORS.onBackground, marginBottom: 8 },
  postBody: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, lineHeight: 22 },
  imageWrapper: { width: '100%', height: 200, position: 'relative' },
  postImage: { width: '100%', height: '100%' },
  locationTag: { position: 'absolute', bottom: 16, left: 16, backgroundColor: 'rgba(255, 255, 255, 0.9)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, gap: 8 },
  locationTagText: { fontFamily: FONTS.labelExtraBold, fontSize: 10 },
  postFooter: { padding: 24, flexDirection: 'row', gap: 24 },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionText: { fontFamily: FONTS.labelExtraBold, fontSize: 14, color: COLORS.primary },
  milestoneHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  milestoneLabel: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.secondary, textTransform: 'uppercase', letterSpacing: 1 },
});