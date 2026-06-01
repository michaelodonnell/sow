import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserProfile, GardenType, ExperienceLevel } from '../../types';
import { getProfile, saveProfile } from '../../lib/storage';

const IRISH_COUNTIES = [
  'Antrim', 'Armagh', 'Carlow', 'Cavan', 'Clare', 'Cork', 'Derry', 'Donegal',
  'Down', 'Dublin', 'Fermanagh', 'Galway', 'Kerry', 'Kildare', 'Kilkenny',
  'Laois', 'Leitrim', 'Limerick', 'Longford', 'Louth', 'Mayo', 'Meath',
  'Monaghan', 'Offaly', 'Roscommon', 'Sligo', 'Tipperary', 'Tyrone',
  'Waterford', 'Westmeath', 'Wexford', 'Wicklow',
];

const GARDEN_TYPES: { value: GardenType; label: string; emoji: string }[] = [
  { value: 'raised_beds',  label: 'Raised Beds',    emoji: '🪵' },
  { value: 'back_garden',  label: 'Back Garden',    emoji: '🏡' },
  { value: 'allotment',    label: 'Allotment',      emoji: '🌾' },
  { value: 'tunnel_house', label: 'Poly Tunnel',    emoji: '🏗️' },
  { value: 'pots',         label: 'Pots & Containers', emoji: '🪴' },
];

const EXPERIENCE_LEVELS: { value: ExperienceLevel; label: string; desc: string }[] = [
  { value: 'beginner',     label: 'Beginner',     desc: 'Just starting out' },
  { value: 'intermediate', label: 'Intermediate', desc: '2–5 years growing' },
  { value: 'experienced',  label: 'Experienced',  desc: '5+ years, know my patch' },
];

const DEFAULT_PROFILE: UserProfile = {
  county: 'Dublin',
  gardenType: 'back_garden',
  experience: 'beginner',
};

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getProfile().then(p => { if (p) setProfile(p); });
  }, []);

  async function handleSave() {
    await saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function update(patch: Partial<UserProfile>) {
    setProfile(p => ({ ...p, ...patch }));
    setSaved(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-cream" edges={['top']}>
      <View className="px-5 pt-3 pb-2 border-b border-mint bg-cream">
        <Text className="text-forest font-bold text-xl">My Profile</Text>
        <Text className="text-muted text-xs">Helps Sow give you better advice</Text>
      </View>

      <ScrollView className="flex-1 px-5 pt-5" showsVerticalScrollIndicator={false}>
        {/* County */}
        <Section title="Your county">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
            {IRISH_COUNTIES.map(county => (
              <TouchableOpacity
                key={county}
                onPress={() => update({ county })}
                className={`mx-1 px-3 py-2 rounded-full border mb-2 ${
                  profile.county === county
                    ? 'bg-forest border-forest'
                    : 'bg-white border-mint'
                }`}
                activeOpacity={0.7}
              >
                <Text className={`text-sm ${profile.county === county ? 'text-white font-medium' : 'text-forest'}`}>
                  {county}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Section>

        {/* Garden type */}
        <Section title="Garden type">
          <View className="flex-row flex-wrap gap-2">
            {GARDEN_TYPES.map(g => (
              <TouchableOpacity
                key={g.value}
                onPress={() => update({ gardenType: g.value })}
                className={`flex-row items-center px-4 py-2.5 rounded-xl border ${
                  profile.gardenType === g.value
                    ? 'bg-forest border-forest'
                    : 'bg-white border-mint'
                }`}
                activeOpacity={0.7}
              >
                <Text className="mr-2">{g.emoji}</Text>
                <Text className={`text-sm ${profile.gardenType === g.value ? 'text-white font-medium' : 'text-gray-700'}`}>
                  {g.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        {/* Experience */}
        <Section title="Experience level">
          <View className="gap-2">
            {EXPERIENCE_LEVELS.map(e => (
              <TouchableOpacity
                key={e.value}
                onPress={() => update({ experience: e.value })}
                className={`flex-row items-center justify-between px-4 py-3 rounded-xl border ${
                  profile.experience === e.value
                    ? 'bg-forest border-forest'
                    : 'bg-white border-mint'
                }`}
                activeOpacity={0.7}
              >
                <View>
                  <Text className={`font-medium ${profile.experience === e.value ? 'text-white' : 'text-gray-800'}`}>
                    {e.label}
                  </Text>
                  <Text className={`text-xs ${profile.experience === e.value ? 'text-mint' : 'text-muted'}`}>
                    {e.desc}
                  </Text>
                </View>
                {profile.experience === e.value && (
                  <Text className="text-white text-lg">✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        {/* Save */}
        <TouchableOpacity
          onPress={handleSave}
          className={`rounded-2xl py-4 items-center mb-4 ${saved ? 'bg-sage' : 'bg-forest'}`}
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold text-base">
            {saved ? '✓ Saved!' : 'Save Profile'}
          </Text>
        </TouchableOpacity>

        {/* About */}
        <View className="bg-sky border border-mint rounded-2xl p-4 mb-10">
          <Text className="text-forest font-semibold text-sm mb-1">About Sow</Text>
          <Text className="text-muted text-xs leading-5">
            Sow is an AI gardening companion tuned for Irish and UK growing conditions.
            All advice is calibrated to Ireland's temperate oceanic climate, local pests,
            and the Irish growing calendar. Built by a Dublin gardener, for Dublin (and beyond) gardeners.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mb-6">
      <Text className="text-gray-700 font-semibold text-sm uppercase tracking-wider mb-3">
        {title}
      </Text>
      {children}
    </View>
  );
}
