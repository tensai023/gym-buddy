import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
import { trainerProfile } from '../data/staticData';

function StatBox({ value, label }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function ReviewItem({ item }) {
  return (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <Image source={{ uri: item.image }} style={styles.reviewAvatar} />
        <View style={styles.reviewInfo}>
          <Text style={styles.reviewName}>{item.name}</Text>
          <View style={styles.reviewStars}>
            {Array.from({ length: item.rating }).map((_, i) => (
              <Ionicons key={`star-${item.id}-${i}`} name="star" size={12} color={COLORS.star} />
            ))}
          </View>
        </View>
        <Text style={styles.reviewDate}>{item.date}</Text>
      </View>
      <Text style={styles.reviewText}>{item.text}</Text>
    </View>
  );
}

function TrainerProfileScreen({ navigation }) {
  const trainer = trainerProfile;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: trainer.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay}>
            <SafeAreaView style={styles.heroNav}>
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="chevron-back" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.navButton}>
                <Ionicons name="heart-outline" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </SafeAreaView>
          </View>
        </View>

        <View style={styles.content}>
          {/* Tags */}
          <View style={styles.tagsRow}>
            {trainer.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag.toUpperCase()}</Text>
              </View>
            ))}
          </View>

          {/* Name & Location */}
          <Text style={styles.trainerName}>{trainer.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={14} color={COLORS.textSecondary} />
            <Text style={styles.locationText}>{trainer.location}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <StatBox value={`${trainer.yearsExp}+`} label="Years Exp." />
            <StatBox value={`${trainer.clients}+`} label="Clients" />
            <StatBox value={trainer.rating.toString()} label="Rating" />
          </View>

          {/* About Me */}
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>{trainer.about}</Text>

          {/* Transformations */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Transformations</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.transformRow}>
            {trainer.transformations.map((t) => (
              <Image key={t.id} source={{ uri: t.image }} style={styles.transformImage} />
            ))}
          </ScrollView>

          {/* Hire Button */}
          <View style={styles.hireRow}>
            <View>
              <Text style={styles.startingFrom}>Starting from</Text>
              <Text style={styles.priceText}>${trainer.price}/hr</Text>
            </View>
            <TouchableOpacity
              style={styles.hireButton}
              onPress={() => navigation.navigate('Booking')}
            >
              <Text style={styles.hireButtonText}>Hire Now</Text>
              <Ionicons name="arrow-forward" size={18} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          {/* Reviews */}
          <Text style={styles.sectionTitle}>Recent Reviews</Text>
          {trainer.reviews.map((review) => (
            <ReviewItem key={review.id} item={review} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroContainer: {
    height: 360,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
    paddingTop: 8,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: SIZES.padding,
    paddingBottom: 40,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  tag: {
    backgroundColor: 'rgba(232, 115, 26, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  trainerName: {
    fontSize: SIZES.xxxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 20,
  },
  locationText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 16,
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 10,
  },
  aboutText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewAll: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  transformRow: {
    marginBottom: 24,
  },
  transformImage: {
    width: 100,
    height: 120,
    borderRadius: SIZES.borderRadius,
    marginRight: 10,
  },
  hireRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 16,
    marginBottom: 24,
  },
  startingFrom: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
  },
  priceText: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  hireButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 12,
    paddingHorizontal: 24,
    gap: 8,
  },
  hireButtonText: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewItem: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 14,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  reviewInfo: {
    flex: 1,
  },
  reviewName: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
  },
  reviewDate: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  reviewText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});

export default TrainerProfileScreen;
