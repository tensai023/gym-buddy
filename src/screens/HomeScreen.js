import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
import { categories, topTrainers, featuredTrainers } from '../data/staticData';

function CategoryChip({ item, isActive, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.categoryChip, isActive && styles.categoryChipActive]}
      onPress={onPress}
    >
      <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{item.name}</Text>
    </TouchableOpacity>
  );
}

function TopTrainerCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.topTrainerCard} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.topTrainerImage} />
      <View style={styles.topTrainerOverlay}>
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color={COLORS.star} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <Text style={styles.topTrainerName}>{item.name}</Text>
        <Text style={styles.topTrainerSpecialty}>{item.specialty}</Text>
      </View>
    </TouchableOpacity>
  );
}

function FeaturedTrainerRow({ item, onPress }) {
  return (
    <View style={styles.featuredRow}>
      <Image source={{ uri: item.image }} style={styles.featuredImage} />
      <View style={styles.featuredInfo}>
        <View style={styles.featuredNameRow}>
          <Text style={styles.featuredName}>{item.name}</Text>
          <View style={styles.featuredRating}>
            <Ionicons name="star" size={12} color={COLORS.star} />
            <Text style={styles.featuredRatingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.featuredSpecialty}>{item.specialty}</Text>
        <View style={styles.featuredBottom}>
          <Text style={styles.featuredPrice}>${item.price}/hr</Text>
          <TouchableOpacity style={styles.viewProfileBtn} onPress={onPress}>
            <Text style={styles.viewProfileText}>View Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('1');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>Find your buddy, Alex</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search trainers, gyms, or workouts"
            placeholderTextColor={COLORS.textMuted}
          />
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <CategoryChip
              item={item}
              isActive={item.id === activeCategory}
              onPress={() => setActiveCategory(item.id)}
            />
          )}
        />

        {/* Top Trainers */}
        <Text style={styles.sectionTitle}>Top Trainers</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={topTrainers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.topTrainersList}
          renderItem={({ item }) => (
            <TopTrainerCard
              item={item}
              onPress={() => navigation.navigate('TrainerProfile')}
            />
          )}
        />

        {/* Featured Trainers */}
        <Text style={styles.sectionTitle}>Featured Trainers</Text>
        <View style={styles.featuredList}>
          {featuredTrainers.map((item) => (
            <FeaturedTrainerRow
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('TrainerProfile')}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingTop: 10,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  welcomeText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  userName: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    marginHorizontal: SIZES.padding,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    paddingHorizontal: SIZES.padding,
    marginBottom: 12,
  },
  seeAll: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  categoriesList: {
    paddingHorizontal: SIZES.padding,
    gap: 10,
    marginBottom: 24,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: COLORS.text,
    fontWeight: '600',
  },
  topTrainersList: {
    paddingHorizontal: SIZES.padding,
    gap: 14,
    marginBottom: 24,
  },
  topTrainerCard: {
    width: 200,
    height: 240,
    borderRadius: SIZES.borderRadiusLg,
    overflow: 'hidden',
  },
  topTrainerImage: {
    width: '100%',
    height: '100%',
  },
  topTrainerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: -30,
    right: 14,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  ratingText: {
    fontSize: SIZES.sm,
    color: COLORS.text,
    fontWeight: '600',
  },
  topTrainerName: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.text,
  },
  topTrainerSpecialty: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
  },
  featuredList: {
    paddingHorizontal: SIZES.padding,
    gap: 12,
    paddingBottom: 20,
  },
  featuredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 12,
    gap: 12,
  },
  featuredImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredName: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.text,
  },
  featuredRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featuredRatingText: {
    fontSize: SIZES.sm,
    color: COLORS.text,
    fontWeight: '600',
  },
  featuredSpecialty: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginVertical: 2,
  },
  featuredBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  featuredPrice: {
    fontSize: SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
  },
  viewProfileBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  viewProfileText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.text,
  },
});

export default HomeScreen;
