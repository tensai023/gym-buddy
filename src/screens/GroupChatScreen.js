import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SIZES } from '../constants/theme';
import { groupMessages } from '../data/staticData';

function GroupMessageItem({ item }) {
  const isUser = item.isUser;

  if (item.isChallenge) {
    return (
      <View style={styles.challengeContainer}>
        <Text style={styles.challengeLabel}>
          {item.sender.toUpperCase()} {item.role}
        </Text>
        <View style={styles.challengeCard}>
          <Text style={styles.challengeTitle}>{item.challenge.title}</Text>
          <Text style={styles.challengeDesc}>{item.challenge.description}</Text>
          <Image source={{ uri: item.challenge.image }} style={styles.challengeImage} />
          <TouchableOpacity style={styles.viewRoutineBtn}>
            <Text style={styles.viewRoutineText}>VIEW ROUTINE</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.messageRow, isUser && styles.messageRowUser]}>
      {!isUser && <Image source={{ uri: item.image }} style={styles.messageAvatar} />}
      <View style={[styles.messageContent, isUser && styles.messageContentUser]}>
        {!isUser && (
          <Text style={styles.senderLabel}>
            {item.sender.toUpperCase()}
            {item.role ? ` • ${item.role}` : ''}
          </Text>
        )}
        {isUser && <Text style={styles.senderLabelUser}>YOU</Text>}
        <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleOther]}>
          <Text style={styles.messageText}>{item.text}</Text>
        </View>
        <View style={[styles.timeRow, isUser && styles.timeRowUser]}>
          <Text style={styles.timeText}>{item.time}</Text>
          {isUser && item.read && (
            <Ionicons name="checkmark-done" size={14} color={COLORS.primary} />
          )}
        </View>
      </View>
    </View>
  );
}

function GroupChatScreen({ navigation }) {
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Morning Warriors</Text>
          <View style={styles.activeRow}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>42 ACTIVE NOW</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="videocam" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="information-circle-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        data={groupMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <GroupMessageItem item={item} />}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeText}>TODAY</Text>
          </View>
        }
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity>
          <Ionicons name="add" size={26} color={COLORS.primary} />
        </TouchableOpacity>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Message the warriors..."
            placeholderTextColor={COLORS.textMuted}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity>
            <Ionicons name="happy-outline" size={22} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send" size={20} color={COLORS.text} />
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
    paddingHorizontal: SIZES.padding,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  activeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.online,
  },
  activeText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.online,
    letterSpacing: 0.5,
  },
  headerAction: {
    padding: 6,
  },
  messagesList: {
    padding: SIZES.padding,
    paddingBottom: 10,
  },
  dateBadge: {
    alignSelf: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 16,
  },
  dateBadgeText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  messageRowUser: {
    justifyContent: 'flex-end',
  },
  messageAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
    marginTop: 18,
  },
  messageContent: {
    maxWidth: '78%',
  },
  messageContentUser: {
    alignItems: 'flex-end',
  },
  senderLabel: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  senderLabelUser: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  bubble: {
    borderRadius: SIZES.borderRadiusLg,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleOther: {
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: SIZES.md,
    color: COLORS.text,
    lineHeight: 20,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  timeRowUser: {
    justifyContent: 'flex-end',
  },
  timeText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
  },
  challengeContainer: {
    marginBottom: 16,
  },
  challengeLabel: {
    fontSize: SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  challengeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusLg,
    padding: 14,
    overflow: 'hidden',
  },
  challengeTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  challengeDesc: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  challengeImage: {
    width: '100%',
    height: 120,
    borderRadius: SIZES.borderRadius,
    marginBottom: 10,
  },
  viewRoutineBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadius,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewRoutineText: {
    fontSize: SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 10,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadiusXl,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textInput: {
    flex: 1,
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GroupChatScreen;
