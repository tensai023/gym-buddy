import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

function SplashScreen({ navigation }) {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={styles.overlay}>
        <View style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="fitness" size={32} color={COLORS.primary} />
          </View>
          <Text style={styles.brand}>GYM BUDDIES</Text>
        </View>

        <View style={styles.bottomSection}>
          <Text style={styles.title}>Stronger</Text>
          <Text style={styles.titleAccent}>Together.</Text>
          <Text style={styles.subtitle}>
            Find your tribe. Crush your fitness goals with a community that pushes you further.
          </Text>

          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={() => navigation.navigate('HomeTabs')}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.paddingXl,
    paddingTop: 60,
    paddingBottom: 40,
  },
  topSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  logoContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(232, 115, 26, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  brand: {
    fontSize: SIZES.xl,
    color: COLORS.primary,
    fontWeight: '700',
    letterSpacing: 2,
  },
  bottomSection: {
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 48,
  },
  titleAccent: {
    fontSize: 42,
    fontWeight: '700',
    color: COLORS.primary,
    fontStyle: 'italic',
    lineHeight: 48,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: SIZES.base,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 22,
    marginBottom: 30,
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 16,
    width: '100%',
    marginBottom: 12,
    gap: 8,
  },
  getStartedText: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  loginButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 16,
    width: '100%',
    borderWidth: 1.5,
    borderColor: COLORS.text,
  },
  loginText: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
});

export default SplashScreen;
