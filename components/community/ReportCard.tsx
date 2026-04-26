import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Map, ThumbsUp, MessageCircle, BadgeCheck } from 'lucide-react-native';
import { COLORS, FONTS } from '../../constants/theme';
import { BentoCard } from '../ui/BentoCard';

interface ReportCardProps {
  userName: string;
  timeAgo: string;
  title: string;
  description: string;
  imageUrl?: string;
  location: string;
  likes: number;
  comments: number;
  isVerified?: boolean;
}

export const ReportCard = ({ userName, timeAgo, title, description, imageUrl, location, likes, comments, isVerified }: ReportCardProps) => {
  return (
    <BentoCard highlightColor={isVerified ? COLORS.tertiaryContainer : 'transparent'} style={styles.cardOverrides}>
      <View style={styles.padding}>
        <View style={styles.header}>
          <View style={styles.userRow}>
            <View style={styles.avatar} />
            <View>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.timeAgo}>{timeAgo}</Text>
            </View>
          </View>
          {isVerified && (
            <View style={styles.verifiedBadge}>
              <BadgeCheck size={12} color={COLORS.secondary} style={{ marginRight: 4 }} />
              <Text style={styles.verifiedText}>VERIFICADO</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {imageUrl && (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <View style={styles.locationTag}>
            <Map color={COLORS.primary} size={14} />
            <Text style={styles.locationText}>{location}</Text>
          </View>
        </View>
      )}

      <View style={styles.footer}>
        <TouchableOpacity style={styles.actionRow}>
          <ThumbsUp color={COLORS.primary} size={20} />
          <Text style={styles.actionText}>{likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionRow}>
          <MessageCircle color={COLORS.outline} size={20} />
          <Text style={[styles.actionText, { color: COLORS.outline }]}>{comments}</Text>
        </TouchableOpacity>
      </View>
    </BentoCard>
  );
};

const styles = StyleSheet.create({
  cardOverrides: { padding: 0, overflow: 'hidden' },
  padding: { padding: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.surfaceContainerHighest },
  userName: { fontFamily: FONTS.labelExtraBold, fontSize: 14, color: COLORS.onSurface },
  timeAgo: { fontFamily: FONTS.labelBold, fontSize: 10, color: COLORS.outline, marginTop: 2, textTransform: 'uppercase' },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0, 106, 100, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 100 },
  verifiedText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.secondary },
  title: { fontFamily: FONTS.headlineExtra, fontSize: 18, color: COLORS.onBackground, marginBottom: 8 },
  description: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.outline, lineHeight: 22 },
  imageWrapper: { width: '100%', height: 200, position: 'relative' },
  image: { width: '100%', height: '100%' },
  locationTag: { position: 'absolute', bottom: 16, left: 16, backgroundColor: 'rgba(255, 255, 255, 0.9)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, gap: 8 },
  locationText: { fontFamily: FONTS.labelExtraBold, fontSize: 10, color: COLORS.onBackground },
  footer: { padding: 24, flexDirection: 'row', gap: 24, backgroundColor: COLORS.surfaceContainerLowest },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionText: { fontFamily: FONTS.labelExtraBold, fontSize: 14, color: COLORS.primary },
});