import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '../../constants/theme';

interface ACOTrailProps {
  width?: number;
  height?: number;
}

export const ACOTrailOverlay = ({ width = 400, height = 300 }: ACOTrailProps) => {
  return (
    <View style={[StyleSheet.absoluteFill, styles.container]} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={COLORS.primaryContainer} stopOpacity="0.6" />
            <Stop offset="100%" stopColor={COLORS.primaryContainer} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        
        {/* Rastro principal */}
        <Path 
          d={`M 50 ${height * 0.8} Q 150 ${height * 0.6} 200 ${height * 0.4} T ${width * 0.8} 50`}
          fill="none" 
          stroke={COLORS.primary} 
          strokeWidth="4" 
          strokeLinecap="round"
          strokeDasharray="1 12"
        />
        
        {/* Nodos de feromonas (Puntos de alta seguridad) */}
        <Circle cx="150" cy={height * 0.6 + 10} r="15" fill="url(#glow)" />
        <Circle cx="150" cy={height * 0.6 + 10} r="4" fill={COLORS.primaryContainer} />
        
        <Circle cx={width * 0.6} cy={height * 0.3} r="20" fill="url(#glow)" />
        <Circle cx={width * 0.6} cy={height * 0.3} r="5" fill={COLORS.primaryContainer} />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
    opacity: 0.8,
  }
});