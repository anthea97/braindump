import { Text, View } from '@/components/Themed';
import { useThoughts } from '@/contexts/ThoughtsContext';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export default function DumpScreen() {
  const { thoughts, addThought } = useThoughts();
  const [currentThought, setCurrentThought] = useState('');
  const [flyText, setFlyText] = useState('');
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const flyX = useSharedValue(0);
  const flyY = useSharedValue(0);
  const flyOpacity = useSharedValue(0);
  const flyScale = useSharedValue(1);

  const flyStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: flyX.value },
      { translateY: flyY.value },
      { scale: flyScale.value },
    ],
    opacity: flyOpacity.value,
  }));

  const triggerFly = (text: string) => {
    setFlyText(text);
    flyX.value = 0;
    flyY.value = 0;
    flyScale.value = 1;
    flyOpacity.value = 1;

    // Fly toward the Declutter tab (2nd of 5, left of center, bottom of screen)
    flyX.value = withTiming(-(screenWidth * 0.2), { duration: 700, easing: Easing.in(Easing.cubic) });
    flyY.value = withTiming(screenHeight - 350, { duration: 700, easing: Easing.in(Easing.cubic) });
    flyScale.value = withTiming(0.1, { duration: 700, easing: Easing.in(Easing.cubic) });
    flyOpacity.value = withSequence(
      withTiming(1, { duration: 50 }),
      withTiming(0, { duration: 600, easing: Easing.in(Easing.cubic) }),
    );
  };

  const handleAdd = () => {
    if (currentThought.trim() === '') return;
    const text = currentThought.trim();
    addThought(text);
    setCurrentThought('');
    triggerFly(text);
  };

  const pendingCount = thoughts.length;

  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>Welcome back, Anthea</Text>
            <Text style={styles.welcomeSubtitle}>
              This is your space. No judgment, no pressure — just let it out.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>What's on your mind?</Text>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Type a thought..."
              placeholderTextColor="#888"
              value={currentThought}
              onChangeText={setCurrentThought}
              onSubmitEditing={handleAdd}
              returnKeyType="done"
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {pendingCount > 0 && (
            <Text style={styles.pendingText}>
              {pendingCount} thought{pendingCount !== 1 ? 's' : ''} waiting in Declutter
            </Text>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Fly animation overlay */}
      <Animated.View style={[styles.flyPill, flyStyle]} pointerEvents="none">
        <Text style={styles.flyPillText} numberOfLines={1}>{flyText}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  welcomeCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 15,
    opacity: 0.6,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#1c1c1c',
  },
  addButton: {
    backgroundColor: '#3a86ff',
    borderRadius: 12,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
  },
  pendingText: {
    opacity: 0.4,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  flyPill: {
    position: 'absolute',
    top: 290,
    alignSelf: 'center',
    backgroundColor: '#3a86ff',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    maxWidth: '70%',
  },
  flyPillText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
});
