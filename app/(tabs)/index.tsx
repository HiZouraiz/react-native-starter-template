import { View, Text, ScrollView } from 'react-native';
import { useAuthStore } from '@/stores/useAuthStore';

export default function HomeScreen() {
  const { user } = useAuthStore();

  return (
    <ScrollView className="flex-1 bg-slate-950">
      <View className="flex-1 items-center justify-center p-6 pt-16">
        <Text className="text-4xl font-bold text-white mb-2">
          React Native Starter
        </Text>
        <Text className="text-slate-400 text-center text-base mb-8">
          Production-ready. Ship faster.
        </Text>

        {user && (
          <View className="bg-slate-800 rounded-2xl p-4 w-full mb-6">
            <Text className="text-slate-400 text-sm mb-1">Signed in as</Text>
            <Text className="text-white font-medium">{user.email}</Text>
          </View>
        )}

        <View className="w-full gap-4">
          <FeatureCard title="Expo Router" description="File-based navigation with typed routes" />
          <FeatureCard title="NativeWind" description="TailwindCSS utility classes in React Native" />
          <FeatureCard title="Zustand" description="Simple, fast global state management" />
          <FeatureCard title="Supabase" description="Auth, database, and real-time subscriptions" />
          <FeatureCard title="React Query" description="Powerful async state and data fetching" />
        </View>
      </View>
    </ScrollView>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <View className="bg-slate-800 rounded-xl p-4 border border-slate-700">
      <Text className="text-indigo-400 font-semibold text-base mb-1">{title}</Text>
      <Text className="text-slate-400 text-sm">{description}</Text>
    </View>
  );
}
