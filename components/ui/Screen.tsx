import React from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Screen({ children, className = '' }: Props) {
  return (
    <SafeAreaView className={`flex-1 bg-cream ${className}`} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFDF7" />
      {children}
    </SafeAreaView>
  );
}
