import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MapPin as PinIcon } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';

interface MapPinProps {
  type?: 'origin' | 'destination' | 'incident' | 'waypoint';
  active?: boolean;
}

export const MapPin = ({ type = 'waypoint', active = false }: MapPinProps) => {
  const getStyles = () => {
    switch(type) {
      case 'origin': return { bg: COLORS.secondary, icon: COLORS.onSecondary };
      case 'destination': return { bg: COLORS.primary, icon: COLORS.onPrimary };
      case 'incident': return { bg: COLORS.error, icon: COLORS.onError };
      default: return { bg: COLORS.surfaceContainerHighest, icon: COLORS.primary };
    }
  };

  const current = getStyles();

  return (
    <View style={[styles.container, active && styles.activeGlow]}>
      <View style={[styles.pinBody, { backgroundColor: current.bg }]}>
        <PinIcon size={16} color={current.icon} />
      </View>
      <View style={[styles.pinTail, { borderTopColor: current.bg }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeGlow: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  pinBody: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pinTail: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -2,
    zIndex: 1,
  }
});