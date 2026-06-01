import React from 'react';
import { View, Text } from 'react-native';
import { ChatMessage } from '../../types';

type Props = {
  message: ChatMessage;
};

export function ChatBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <View className={`mb-3 flex-row ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <View className="w-8 h-8 rounded-full bg-forest items-center justify-center mr-2 mt-1">
          <Text className="text-white text-xs font-bold">S</Text>
        </View>
      )}
      <View
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-forest rounded-tr-sm'
            : 'bg-white rounded-tl-sm border border-mint'
        }`}
        style={{ elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } }}
      >
        <Text
          className={`text-base leading-6 ${isUser ? 'text-white' : 'text-gray-800'}`}
          selectable
        >
          {message.content}
        </Text>
      </View>
    </View>
  );
}
