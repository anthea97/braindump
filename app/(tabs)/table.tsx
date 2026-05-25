import { Text, View } from '@/components/Themed';
import { useThoughts } from '@/contexts/ThoughtsContext';
import { ScrollView, StyleSheet } from 'react-native';

export default function TableScreen() {
  const { tableItems } = useThoughts();

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Tabled</Text>
      <Text style={styles.subtitle}>Items to revisit later.</Text>

      {tableItems.length === 0 ? (
        <Text style={styles.emptyText}>Nothing tabled yet. Go to Declutter to sort your thoughts.</Text>
      ) : (
        tableItems.map((item, index) => (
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
    borderLeftColor: '#f4a261',
  },
  itemText: {
    fontSize: 15,
    lineHeight: 22,
  },
});
