import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MonthCard } from '../../components/calendar/MonthCard';
import { IRISH_CALENDAR } from '../../data/irishCalendar';

export default function CalendarScreen() {
  const currentMonth = new Date().getMonth() + 1; // 1-12
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);

  const monthData = IRISH_CALENDAR.find(m => m.month === selectedMonth)!;

  function prevMonth() {
    setSelectedMonth(m => (m === 1 ? 12 : m - 1));
  }

  function nextMonth() {
    setSelectedMonth(m => (m === 12 ? 1 : m + 1));
  }

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={['top']}>
      {/* Header */}
      <View className="px-5 pt-3 pb-2 border-b border-mint bg-cream">
        <Text className="text-forest font-bold text-xl">Growing Calendar</Text>
        <Text className="text-muted text-xs">Tuned for Irish conditions</Text>
      </View>

      {/* Month navigator */}
      <View className="flex-row items-center justify-between px-5 py-4 bg-white border-b border-mint">
        <TouchableOpacity onPress={prevMonth} className="w-9 h-9 rounded-full bg-sky items-center justify-center" activeOpacity={0.7}>
          <Text className="text-forest font-bold text-lg">‹</Text>
        </TouchableOpacity>

        <View className="items-center">
          <Text className="text-forest font-bold text-xl">{monthData.name}</Text>
          {selectedMonth === currentMonth && (
            <View className="bg-forest rounded-full px-3 py-0.5 mt-1">
              <Text className="text-white text-xs font-medium">This month</Text>
            </View>
          )}
        </View>

        <TouchableOpacity onPress={nextMonth} className="w-9 h-9 rounded-full bg-sky items-center justify-center" activeOpacity={0.7}>
          <Text className="text-forest font-bold text-lg">›</Text>
        </TouchableOpacity>
      </View>

      {/* Month selector dots */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="bg-white border-b border-mint py-2 px-2">
        {IRISH_CALENDAR.map(m => (
          <TouchableOpacity
            key={m.month}
            onPress={() => setSelectedMonth(m.month)}
            className={`mx-1 px-3 py-1.5 rounded-full ${selectedMonth === m.month ? 'bg-forest' : 'bg-sky'}`}
            activeOpacity={0.7}
          >
            <Text className={`text-xs font-medium ${selectedMonth === m.month ? 'text-white' : 'text-forest'}`}>
              {m.shortName}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        {/* Weather note */}
        <View className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mb-4">
          <Text className="text-amber-800 text-sm leading-5">
            ☁️ {monthData.weatherNote}
          </Text>
        </View>

        {/* Tasks */}
        {monthData.tasks.map((task, i) => (
          <MonthCard key={i} task={task} />
        ))}

        {/* Tip */}
        <View className="bg-forest rounded-2xl px-4 py-4 mb-8">
          <Text className="text-mint font-semibold text-xs uppercase tracking-wider mb-2">
            💡 Sow Tip
          </Text>
          <Text className="text-white text-sm leading-5">{monthData.tip}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
