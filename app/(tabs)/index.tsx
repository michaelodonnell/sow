import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Text,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChatBubble } from '../../components/chat/ChatBubble';
import { QuickPrompts } from '../../components/chat/QuickPrompts';
import { sendChatMessage } from '../../lib/claude';
import { ChatMessage } from '../../types';
import { Colors } from '../../constants/colors';

let messageCounter = 0;
function nextId() {
  return `msg_${++messageCounter}_${Date.now()}`;
}

export default function AskScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    Keyboard.dismiss();
    setInput('');

    const userMsg: ChatMessage = {
      id: nextId(),
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const allMessages = [...messages, userMsg];
      const reply = await sendChatMessage(
        allMessages.map(m => ({ role: m.role, content: m.content }))
      );

      const assistantMsg: ChatMessage = {
        id: nextId(),
        role: 'assistant',
        content: reply,
        createdAt: Date.now(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      const errMsg: ChatMessage = {
        id: nextId(),
        role: 'assistant',
        content: err instanceof Error && err.message.includes('not set')
          ? "No API key found. Add EXPO_PUBLIC_ANTHROPIC_API_KEY to your .env file and restart Expo."
          : "Sorry, I couldn't connect right now. Check your internet connection and try again.",
        createdAt: Date.now(),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  const isEmpty = messages.length === 0;

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={['top']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        {/* Header */}
        <View className="px-5 pt-3 pb-2 border-b border-mint bg-cream">
          <Text className="text-forest font-bold text-xl">Ask Sow</Text>
          <Text className="text-muted text-xs">Irish garden assistant</Text>
        </View>

        {/* Messages */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={m => m.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={{ padding: 16, flexGrow: 1 }}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          ListEmptyComponent={<QuickPrompts onSelect={sendMessage} />}
          ListFooterComponent={
            loading ? (
              <View className="flex-row items-center mb-3">
                <View className="w-8 h-8 rounded-full bg-forest items-center justify-center mr-2">
                  <Text className="text-white text-xs font-bold">S</Text>
                </View>
                <View className="bg-white border border-mint rounded-2xl rounded-tl-sm px-4 py-3">
                  <ActivityIndicator size="small" color={Colors.sage} />
                </View>
              </View>
            ) : null
          }
        />

        {/* Input bar */}
        <View className="px-4 py-3 bg-white border-t border-mint flex-row items-end gap-3">
          <TextInput
            className="flex-1 bg-sky border border-mint rounded-2xl px-4 py-3 text-base text-gray-800 max-h-32"
            placeholder="Ask about your garden…"
            placeholderTextColor={Colors.muted}
            value={input}
            onChangeText={setInput}
            multiline
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(input)}
            editable={!loading}
          />
          <TouchableOpacity
            onPress={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className={`w-11 h-11 rounded-full items-center justify-center ${
              input.trim() && !loading ? 'bg-forest' : 'bg-mint'
            }`}
            activeOpacity={0.8}
          >
            <Text className="text-white text-lg">↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
