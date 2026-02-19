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
import { chatMessages } from '../data/staticData';

function MessageBubble({ item }) {
  const isUser = item.sender === 'user';

  return (
    <View style={[styles.messageRow, isUser && styles.messageRowUser]}>
      {!isUser && <Image source={{ uri: item.image }} style={styles.messageAvatar} />}
      <View style={styles.messageContent}>
        <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleTrainer]}>
          <Text style={[styles.messageText, isUser && styles.messageTextUser]}>{item.text}</Text>
        </View>
        {item.attachment && (
          <View style={styles.attachment}>
            <View style={styles.attachmentIcon}>
              <Ionicons name="fitness" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.attachmentInfo}>
              <Text style={styles.attachmentTitle}>{item.attachment.title}</Text>
              <Text style={styles.attachmentSubtitle}>{item.attachment.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
          </View>
        )}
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

function ChatScreen({ navigation }) {
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
          style={styles.headerAvatar}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Marcus Chen</Text>
          <Text style={styles.headerStatus}>Personal Trainer • Active Now</Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="videocam" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="call" size={20} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        data={chatMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble item={item} />}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeText}>TODAY</Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.typingRow}>
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
              style={styles.typingAvatar}
            />
            <View style={styles.typingBubble}>
              <Text style={styles.typingDots}>• • •</Text>
              <Text style={styles.typingText}> Marcus is typing...</Text>
            </View>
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
            placeholder="Type a message..."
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
    gap: 10,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerStatus: {
    fontSize: SIZES.xs,
    color: COLORS.primary,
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
    alignItems: 'flex-end',
  },
  messageRowUser: {
    justifyContent: 'flex-end',
  },
  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
  },
  messageContent: {
    maxWidth: '75%',
  },
  bubble: {
    borderRadius: SIZES.borderRadiusLg,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleTrainer: {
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
  messageTextUser: {
    color: COLORS.text,
  },
  attachment: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: SIZES.borderRadius,
    padding: 12,
    marginTop: 8,
    gap: 10,
  },
  attachmentIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(232, 115, 26, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachmentInfo: {
    flex: 1,
  },
  attachmentTitle: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  attachmentSubtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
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
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  typingAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDots: {
    fontSize: SIZES.base,
    color: COLORS.primary,
    fontWeight: '700',
  },
  typingText: {
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
    fontStyle: 'italic',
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

export default ChatScreen;
