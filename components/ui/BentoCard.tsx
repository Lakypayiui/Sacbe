import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/theme';

interface BentoCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  highlightColor?: string;
}

export const BentoCard = ({ children, style, highlightColor }: BentoCardProps) => {
  return (
    <View style={[
      styles.card, 
      highlightColor && { borderLeftWidth: 4, borderLeftColor: highlightColor },
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: 32,
    padding: 24,
    shadowColor: '#0f1c2c',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.06,
    shadowRadius: 40,
    elevation: 4,
    marginBottom: 16,
  }
});