import React, { useState } from 'react';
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
import { bookingData, calendarDays } from '../data/staticData';

const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function BookingScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [selectedPayment, setSelectedPayment] = useState('apple');
  const { trainer } = bookingData;
  const totalAmount = bookingData.sessionPrice + bookingData.serviceFee;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Session</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Trainer Info */}
        <View style={styles.trainerCard}>
          <Image source={{ uri: trainer.image }} style={styles.trainerImage} />
          <Text style={styles.trainerName}>{trainer.name}</Text>
          <Text style={styles.trainerTitle}>{trainer.title}</Text>
          <View style={styles.trainerMeta}>
            <Ionicons name="star" size={14} color={COLORS.star} />
            <Text style={styles.trainerRating}>
              {trainer.rating} ({trainer.reviews} reviews)
            </Text>
            <Text style={styles.trainerDot}> • </Text>
            <Text style={styles.trainerPrice}>${trainer.price}/hr</Text>
          </View>
        </View>

        {/* Date Picker */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <Text style={styles.monthLabel}>OCTOBER 2023</Text>
        </View>
        <View style={styles.calendarContainer}>
          <View style={styles.calendarHeaderRow}>
            {DAYS_OF_WEEK.map((day) => (
              <Text key={day} style={styles.calendarDayLabel}>
                {day}
              </Text>
            ))}
          </View>
          <View style={styles.calendarGrid}>
            {calendarDays.map((item, index) => {
              const isSelected = item.date === selectedDate && !item.disabled;
              return (
                <TouchableOpacity
                  key={`day-${index}`}
                  style={[
                    styles.calendarDate,
                    isSelected && styles.calendarDateSelected,
                    item.disabled && styles.calendarDateDisabled,
                  ]}
                  onPress={() => !item.disabled && setSelectedDate(item.date)}
                  disabled={item.disabled}
                >
                  <Text
                    style={[
                      styles.calendarDateText,
                      isSelected && styles.calendarDateTextSelected,
                      item.disabled && styles.calendarDateTextDisabled,
                    ]}
                  >
                    {item.date}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Time Slots */}
        <Text style={styles.sectionTitle}>Available Times</Text>
        <View style={styles.timeSlotsGrid}>
          {bookingData.availableTimes.map((time) => {
            const isSelected = time === selectedTime;
            const isDisabled = time === '06:00 PM';
            return (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  isSelected && styles.timeSlotSelected,
                  isDisabled && styles.timeSlotDisabled,
                ]}
                onPress={() => !isDisabled && setSelectedTime(time)}
                disabled={isDisabled}
              >
                <Text
                  style={[
                    styles.timeSlotText,
                    isSelected && styles.timeSlotTextSelected,
                    isDisabled && styles.timeSlotTextDisabled,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Summary */}
        <Text style={styles.sectionTitle}>Summary</Text>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              {bookingData.sessionDuration} Hours Session
            </Text>
            <Text style={styles.summaryValue}>
              ${bookingData.sessionPrice.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Service Fee</Text>
            <Text style={styles.summaryValue}>
              ${bookingData.serviceFee.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Payment Method */}
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity
          style={[styles.paymentOption, selectedPayment === 'apple' && styles.paymentOptionActive]}
          onPress={() => setSelectedPayment('apple')}
        >
          <Ionicons name="logo-apple" size={22} color={COLORS.text} />
          <Text style={styles.paymentText}>Apple Pay</Text>
          <View style={styles.paymentRadioOuter}>
            {selectedPayment === 'apple' && <View style={styles.paymentRadioInner} />}
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.paymentOption, selectedPayment === 'visa' && styles.paymentOptionActive]}
          onPress={() => setSelectedPayment('visa')}
        >
          <View style={styles.visaIcon}>
            <Text style={styles.visaText}>VISA</Text>
          </View>
          <Text style={styles.paymentText}>•••• 4242</Text>
          <View style={styles.paymentRadioOuter}>
            {selectedPayment === 'visa' && <View style={styles.paymentRadioInner} />}
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm Booking</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.text} />
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerSpacer: {
    width: 24,
  },
  content: {
    padding: SIZES.padding,
    paddingBottom: 100,
  },
  trainerCard: {
    alignItems: 'center',
    marginBottom: 28,
  },
  trainerImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: COLORS.primary,
    marginBottom: 10,
  },
  trainerName: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  trainerTitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: 6,
  },
  trainerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trainerRating: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  trainerDot: {
    color: COLORS.textMuted,
  },
  trainerPrice: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  monthLabel: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  calendarContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 12,
    marginBottom: 24,
  },
  calendarHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  calendarDayLabel: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.textMuted,
    width: 36,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  calendarDate: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  calendarDateSelected: {
    backgroundColor: COLORS.primary,
  },
  calendarDateDisabled: {},
  calendarDateText: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  calendarDateTextSelected: {
    color: COLORS.text,
    fontWeight: '700',
  },
  calendarDateTextDisabled: {
    color: COLORS.textMuted,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  timeSlot: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.borderRadiusXl,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  timeSlotSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  timeSlotDisabled: {
    opacity: 0.4,
  },
  timeSlotText: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  timeSlotTextSelected: {
    color: COLORS.text,
  },
  timeSlotTextDisabled: {
    color: COLORS.textMuted,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 16,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: SIZES.md,
    color: COLORS.text,
    fontWeight: '500',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 16,
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  paymentOptionActive: {
    borderColor: COLORS.primary,
  },
  paymentText: {
    flex: 1,
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  visaIcon: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  visaText: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.text,
  },
  paymentRadioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SIZES.padding,
    paddingBottom: 30,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadiusXl,
    paddingVertical: 16,
    gap: 8,
  },
  confirmButtonText: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
});

export default BookingScreen;
