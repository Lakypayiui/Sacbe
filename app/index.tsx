import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS } from '../constants/theme';
import { Leaf, Bike } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Decorative Glows */}
      <View style={[styles.glow, { top: -100, left: -100, backgroundColor: COLORS.primaryContainer }]} />
      <View style={[styles.glow, { top: height / 2, right: -200, backgroundColor: COLORS.secondary }]} />

      <View style={styles.content}>
        {/* Top Section: Brand */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.iconCircle}>
              <Bike size={48} color={COLORS.primary} strokeWidth={1.5} />
            </View>
            <View style={styles.leafBadge}>
              <Leaf size={24} color={COLORS.onPrimary} fill={COLORS.onPrimary} />
            </View>
          </View>
          <Text style={styles.title}>Sacbé</Text>
          <Text style={styles.subtitle}>ECORUTA SEGURA</Text>
        </View>

        {/* Middle Section: Image Anchor */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=1000&auto=format&fit=crop' }} 
            style={styles.image}
          />
          <View style={styles.imageOverlay}>
            <View style={styles.indicator} />
            <Text style={styles.imageText}>Tu ruta segura en bicicleta.</Text>
          </View>
        </View>

        {/* Bottom Section: Actions */}
        <View style={styles.footer}>
          <Text style={styles.description}>
            Inspirado en los antiguos caminos mayas, iluminamos tu trayecto urbano con seguridad y sostenibilidad.
          </Text>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => router.replace('/(tabs)/map')}
          >
            <Text style={styles.primaryButtonText}>Iniciar Recorrido</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Descubrir Rutas</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
    opacity: 0.1,
    // Blur effect varies by platform, this is a simplified approach
  },
  content: {
    flex: 1,
    padding: 32,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 80,
  },
  header: {
    alignItems: 'center',
    gap: 16,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  iconCircle: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: COLORS.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primaryContainer,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  leafBadge: {
    position: 'absolute',
    bottom: -8,
    right: -8,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontFamily: FONTS.headlineExtra,
    fontSize: 48,
    color: COLORS.primary,
    letterSpacing: -1,
  },
  subtitle: {
    fontFamily: FONTS.labelBold,
    fontSize: 14,
    color: COLORS.outline,
    letterSpacing: 4,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 0.8,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceContainerLow,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 30,
    elevation: 15,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 32,
    paddingTop: 64,
    backgroundColor: 'rgba(15, 28, 44, 0.4)', // Simplified gradient
  },
  indicator: {
    height: 4,
    width: 48,
    backgroundColor: COLORS.tertiaryContainer,
    borderRadius: 2,
    marginBottom: 16,
  },
  imageText: {
    fontFamily: FONTS.headlineExtra,
    fontSize: 32,
    color: COLORS.onPrimary,
    lineHeight: 38,
  },
  footer: {
    width: '100%',
    gap: 16,
  },
  description: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.outline,
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 20,
    borderRadius: 100,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  primaryButtonText: {
    fontFamily: FONTS.headlineExtra,
    color: COLORS.onPrimary,
    fontSize: 18,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 20,
    borderRadius: 100,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 109, 67, 0.1)',
  },
  secondaryButtonText: {
    fontFamily: FONTS.headlineExtra,
    color: COLORS.primary,
    fontSize: 18,
  },
});