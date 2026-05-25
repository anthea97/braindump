import { useThoughts } from '@/contexts/ThoughtsContext';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useEffect } from 'react';
import { StyleSheet, View, type ColorValue } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

function DeclutterTabIcon({ color }: { color: ColorValue }) {
  const { thoughts } = useThoughts();
  const greenOpacity = useSharedValue(0);

  useEffect(() => {
    if (thoughts.length > 0) {
      greenOpacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
    } else {
      cancelAnimation(greenOpacity);
      greenOpacity.value = withTiming(0, { duration: 300 });
    }
  }, [thoughts.length > 0]);

  const greenStyle = useAnimatedStyle(() => ({ opacity: greenOpacity.value }));
  const baseStyle = useAnimatedStyle(() => ({ opacity: 1 - greenOpacity.value }));

  return (
    <View style={styles.iconContainer}>
      <Animated.View style={[StyleSheet.absoluteFill, baseStyle]}>
        <SymbolView
          name={{ ios: 'wand.and.rays', android: 'upload', web: 'upload' }}
          tintColor={color}
          size={28}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, greenStyle]}>
        <SymbolView
          name={{ ios: 'wand.and.rays', android: 'upload', web: 'upload' }}
          tintColor="#34C759"
          size={28}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 28,
    height: 28,
  },
});

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'house.fill', android: 'edit', web: 'edit' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="declutter"
        options={{
          title: 'Declutter',
          tabBarIcon: ({ color }) => <DeclutterTabIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="action"
        options={{
          title: 'Action',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'bolt.fill', android: 'bolt', web: 'bolt' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="table"
        options={{
          title: 'Tabled',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'tray', android: 'inbox', web: 'inbox' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="release"
        options={{
          title: 'Release',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'arrow.up.circle', android: 'upload', web: 'upload' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
    </Tabs>
  );
}
