import { useThoughts } from '@/contexts/ThoughtsContext';
import { useMemo, useRef, useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

// ─── Background star ──────────────────────────────────────────────────────────

interface StarData {
  x: string;
  y: string;
  size: number;
  delay: number;
}

function BackgroundStar({ star }: { star: StarData }) {
  const opacity = useSharedValue(Math.random() * 0.5 + 0.3);

  opacity.value = withRepeat(
    withSequence(
      withTiming(0.15, { duration: 1200 + star.delay }),
      withTiming(0.9, { duration: 1200 + star.delay }),
    ),
    -1,
    true,
  );

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <View
      style={[
        styles.star,
        {
          left: star.x as `${number}%`,
          top: star.y as `${number}%`,
          width: star.size,
          height: star.size,
          borderRadius: star.size / 2,
        },
      ]}
    >
      <Animated.View style={[{ flex: 1, borderRadius: star.size / 2, backgroundColor: '#fff' }, animStyle]} />
    </View>
  );
}

function StarField() {
  const stars = useMemo<StarData[]>(
    () =>
      Array.from({ length: 120 }, () => ({
        x: `${Math.random() * 100}%`,
        y: `${Math.random() * 72}%`,
        size: Math.random() * 2.5 + 0.5,
        delay: Math.floor(Math.random() * 2000),
      })),
    [],
  );

  return (
    <>
      {stars.map((star, i) => (
        <BackgroundStar key={i} star={star} />
      ))}
    </>
  );
}

// ─── Launched star (thought-turned-star) ──────────────────────────────────────

interface LaunchedStarData {
  id: number;
  x: number;
  y: number;
}

function LaunchedStar({ x, y }: { x: number; y: number }) {
  const opacity = useSharedValue(0);

  // Fade in → twinkle ~2s → settle stationary
  opacity.value = withSequence(
    withTiming(1, { duration: 300 }),
    withTiming(0.2, { duration: 300 }),
    withTiming(1.0, { duration: 300 }),
    withTiming(0.2, { duration: 300 }),
    withTiming(1.0, { duration: 300 }),
    withTiming(0.2, { duration: 300 }),
    withTiming(1.0, { duration: 300 }),
    withTiming(0.85, { duration: 400 }),
  );

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={[styles.launchedStar, { left: x, top: y }, style]} />
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

interface ReleaseCardProps {
  item: string;
  index: number;
  isTop: boolean;
  onLaunched: (cardX: number, cardY: number) => void;
}

function ReleaseCard({ item, index, isTop, onLaunched }: ReleaseCardProps) {
  const { dismissRelease, recategorize } = useThoughts();
  const [text, setText] = useState(item);
  const [editing, setEditing] = useState(false);

  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scaleX = useSharedValue(1);

  const handleLaunch = () => {
    const { width } = Dimensions.get('window');
    const starX = Math.random() * (width - 20);
    const starY = 40 + Math.random() * 100;
    onLaunched(starX, starY);
    dismissRelease(0);
  };

  const pan = Gesture.Pan()
    .enabled(isTop)
    .onChange((e) => {
      // Only follow downward drag (positive Y = pulling back like a slingshot)
      const clamped = Math.max(0, e.translationY);
      translateY.value = clamped;
      rotate.value = (clamped / 200) * 6;
    })
    .onEnd((e) => {
      if (e.translationY > 80 || e.velocityY > 600) {
        // Compress to a thin streak as it accelerates upward
        scaleX.value = withTiming(0.06, { duration: 600, easing: Easing.in(Easing.quad) });
        opacity.value = withTiming(0, { duration: 750, easing: Easing.in(Easing.quad) });
        translateY.value = withTiming(
          -900,
          { duration: 850, easing: Easing.in(Easing.quad) },
          () => { runOnJS(handleLaunch)(); },
        );
      } else {
        translateY.value = withSpring(0);
        rotate.value = withSpring(0);
        scaleX.value = withSpring(1);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
      { scaleX: scaleX.value },
    ],
    opacity: opacity.value,
  }));

  const marginLeft = index * 10;
  const marginRight = index * 10;
  const scale = 1 - index * 0.04;
  const cardOpacity = index === 0 ? 1 : index === 1 ? 0.7 : 0.5;
  const bottomOffset = -index * 8;

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.card,
          {
            marginLeft,
            marginRight,
            transform: [{ scale }, { translateY: bottomOffset }],
            opacity: cardOpacity,
            zIndex: 10 - index,
          },
          isTop && cardStyle,
        ]}
        pointerEvents={isTop ? 'auto' : 'none'}
      >
        {editing ? (
          <TextInput
            style={styles.cardInput}
            value={text}
            onChangeText={setText}
            onBlur={() => setEditing(false)}
            autoFocus
            multiline
          />
        ) : (
          <TouchableOpacity onPress={() => isTop && setEditing(true)} activeOpacity={0.8}>
            <Text style={styles.cardText}>{text}</Text>
          </TouchableOpacity>
        )}

        {isTop && (
          <>
            <Text style={styles.dragHint}>↓ drag down to release</Text>
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={[styles.actionBtn, styles.actionBlue]}
                onPress={() => recategorize(0, 'action')}
              >
                <Text style={styles.actionBtnText}>Action</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.actionOrange]}
                onPress={() => recategorize(0, 'table')}
              >
                <Text style={styles.actionBtnText}>Table</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </Animated.View>
    </GestureDetector>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ReleaseScreen() {
  const { releaseItems } = useThoughts();
  const [launchedStars, setLaunchedStars] = useState<LaunchedStarData[]>([]);
  const nextStarId = useRef(0);

  const addLaunchedStar = (x: number, y: number) => {
    const id = nextStarId.current++;
    setLaunchedStars((prev) => [...prev, { id, x, y }]);
  };

  const visibleCards = releaseItems.slice(0, 3);
  const extraCount = releaseItems.length - 3;

  return (
    <View style={styles.screen}>
      <StarField />

      {launchedStars.map((s) => (
        <LaunchedStar key={s.id} x={s.x} y={s.y} />
      ))}

      {releaseItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Nothing left to hold onto.</Text>
          <Text style={styles.emptySubtitle}>
            Release a thought from Declutter and it will appear here.
          </Text>
        </View>
      ) : (
        <View style={styles.stackContainer}>
          <Text style={styles.screenTitle}>R E L E A S E</Text>

          {extraCount > 0 && (
            <Text style={styles.extraCount}>+{extraCount} more waiting</Text>
          )}

          <View style={styles.cardStack}>
            {[...visibleCards].reverse().map((item, reversedIndex) => {
              const index = visibleCards.length - 1 - reversedIndex;
              return (
                <ReleaseCard
                  key={`${item}-${index}`}
                  item={item}
                  index={index}
                  isTop={index === 0}
                  onLaunched={addLaunchedStar}
                />
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#07072e',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#ffffff',
  },
  launchedStar: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#ffffff',
  },
  stackContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  screenTitle: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 4,
    marginBottom: 12,
  },
  extraCount: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
  },
  cardStack: {
    position: 'relative',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
    marginBottom: 0,
  },
  cardText: {
    fontSize: 18,
    lineHeight: 26,
    color: '#1c1c1c',
    marginBottom: 4,
  },
  cardInput: {
    fontSize: 18,
    lineHeight: 26,
    color: '#1c1c1c',
    marginBottom: 4,
    padding: 0,
  },
  dragHint: {
    fontSize: 11,
    color: '#aaa',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  actionBlue: {
    backgroundColor: '#3a86ff',
  },
  actionOrange: {
    backgroundColor: '#f4a261',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 32,
    paddingBottom: 60,
  },
  emptyTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
});
