import { Text, View } from '@/components/Themed';
import { useThoughts } from '@/contexts/ThoughtsContext';
import { ScrollView, StyleSheet } from 'react-native';

export default function ActionScreen() {
  const { actionItems } = useThoughts();

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Action</Text>
      <Text style={styles.subtitle}>Items that need your attention.</Text>

      {actionItems.length === 0 ? (
        <Text style={styles.emptyText}>No action items yet. Go to Declutter to sort your thoughts.</Text>
      ) : (
        actionItems.map((item, index) => (
          <View key={index} style={styles.itemCard}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.5,
    marginBottom: 28,
  },
  emptyText: {
    opacity: 0.4,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 40,
    lineHeight: 22,
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3a86ff',
  },
  itemText: {
    fontSize: 15,
    lineHeight: 22,
  },
});
