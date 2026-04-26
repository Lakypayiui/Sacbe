import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import { COLORS, FONTS } from '../../constants/theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button = ({ title, variant = 'primary', icon, style, textStyle, ...props }: ButtonProps) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          button: [styles.secondaryButton, style],
          text: [styles.secondaryText, textStyle],
        };
      case 'outline':
        return {
          button: [styles.outlineButton, style],
          text: [styles.outlineText, textStyle],
        };
      case 'primary':
      default:
        return {
          button: [styles.primaryButton, style],
          text: [styles.primaryText, textStyle],
        };
    }
  };

  const currentStyles = getVariantStyles();

  return (
    <TouchableOpacity 
      style={[styles.baseButton, currentStyles.button]} 
      activeOpacity={0.8}
      {...props}
    >
      {icon}
      <Text style={[styles.baseText, currentStyles.text]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 100,
    gap: 12,
  },
  baseText: {
    fontFamily: FONTS.headlineExtra,
    fontSize: 18,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  primaryText: {
    color: COLORS.onPrimary,
  },
  secondaryButton: {
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  secondaryText: {
    color: COLORS.primary,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(0, 109, 67, 0.1)',
  },
  outlineText: {
    color: COLORS.primary,
  },
});