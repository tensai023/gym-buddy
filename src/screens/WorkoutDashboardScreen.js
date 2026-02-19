import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
import { weekDays, upcomingSession, progressData, trainerPlans } from '../data/staticData';

function DayItem({ item }) {
  return (
    <View style={[styles.dayItem, item.active && styles.dayItemActive]}>
      <Text style={[styles.dayLabel, item.active && styles.dayLabelActive]}>{item.day}</Text>
      <Text style={[styles.dayDate, item.active && styles.dayDateActive]}>{item.date}</Text>
    </View>
  );
}

function ProgressCard({ item }) {
  return (
    <View style={styles.progressCard}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressExercise}>{item.exercise}</Text>
        <Text style={styles.progressChange}>{item.change}</Text>
      </View>
      <View style={styles.progressWeightRow}>
        <Text style={styles.progressWeight}>{item.weight}</Text>
        <Text style={styles.progressUnit}> {item.unit}</Text>
      </View>
      <Text style={styles.progressPr}>{item.pr}</Text>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${item.progress * 100}%` }]} />
      </View>
    </View>
  );
}

function PlanItem({ item }) {
  return (
    <View style={styles.planItem}>
      <View style={styles.planIcon}>
        <MaterialIcons name={item.icon} size={20} color={COLORS.primary} />
      </View>
      <View style={styles.planInfo}>
        <Text style={styles.planTitle}>{item.title}</Text>
        <Text style={styles.planSubtitle}>{item.subtitle}</Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="download-outline" size={22} color={COLORS.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

function WorkoutDashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.greeting}>Let&apos;s get it, Alex</Text>
              <Text style={styles.subGreeting}>Ready for your leg day?</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Calendar */}
        <View style={styles.calendarHeader}>
          <Text style={styles.monthTitle}>October 2023</Text>
          <View style={styles.calendarNav}>
            <TouchableOpacity>
              <Ionicons name="chevron-back" size={20} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="chevron-forward" size={20} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.weekRow}>
          {weekDays.map((item) => (
            <DayItem key={item.day} item={item} />
          ))}
        </View>

        {/* Train Accordingly */}
        <Text style={styles.sectionTitle}>Train Accordingly</Text>
        <View style={styles.sessionCard}>
          <View style={styles.sessionLabelContainer}>
            <Text style={styles.sessionLabel}>{upcomingSession.label}</Text>
          </View>
          <Text style={styles.sessionTitle}>{upcomingSession.title}</Text>
          <View style={styles.sessionDetails}>
            <Ionicons name="time-outline" size={14} color={COLORS.textSecondary} />
            <Text style={styles.sessionDetailText}>
              {upcomingSession.time} • {upcomingSession.location}
            </Text>
          </View>
          <View style={styles.sessionActions}>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Workout</Text>
              <Ionicons name="play" size={16} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.rescheduleButton}>
              <Text style={styles.rescheduleText}>Reschedule</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Tracking */}
        <View style={styles.progressSectionHeader}>
          <Text style={styles.sectionTitle}>Progress Tracking</Text>
          <TouchableOpacity>
            <Text style={styles.detailsLink}>Details ↗</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.progressRow}>
          {progressData.map((item) => (
            <ProgressCard key={item.id} item={item} />
          ))}
        </View>

        {/* Trainer Plans */}
        <Text style={styles.sectionTitle}>Trainer Plans</Text>
        <View style={styles.plansList}>
          {trainerPlans.map((item) => (
            <PlanItem key={item.id} item={item} />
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
  content: {
    padding: SIZES.padding,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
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
  greeting: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  subGreeting: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  monthTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  calendarNav: {
    flexDirection: 'row',
    gap: 16,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  dayItem: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: SIZES.borderRadius,
    backgroundColor: COLORS.surface,
  },
  dayItemActive: {
    backgroundColor: COLORS.primary,
  },
  dayLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
  },
  dayLabelActive: {
    color: COLORS.text,
  },
  dayDate: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  dayDateActive: {
    color: COLORS.text,
  },
  sectionTitle: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 14,
  },
  sessionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: SIZES.padding,
    marginBottom: 28,
  },
  sessionLabelContainer: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(232, 115, 26, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  sessionLabel: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  sessionTitle: {
    fontSize: SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  sessionDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  sessionDetailText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  sessionActions: {
    flexDirection: 'row',
    gap: 12,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 12,
    paddingHorizontal: 20,
    gap: 8,
  },
  startButtonText: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  rescheduleButton: {
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
  },
  rescheduleText: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  progressSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsLink: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  progressRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  progressCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 14,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressExercise: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  progressChange: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.success,
  },
  progressWeightRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  progressWeight: {
    fontSize: SIZES.xxxl,
    fontWeight: '700',
    color: COLORS.text,
  },
  progressUnit: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  progressPr: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    marginBottom: 10,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  plansList: {
    gap: 10,
    paddingBottom: 10,
  },
  planItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 14,
    gap: 12,
  },
  planIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(232, 115, 26, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  planInfo: {
    flex: 1,
  },
  planTitle: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  planSubtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default WorkoutDashboardScreen;
