import { Text, View } from '@/components/Themed';
import { useThoughts } from '@/contexts/ThoughtsContext';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function DeclutterScreen() {
  const { thoughts, categorize } = useThoughts();

  const current = thoughts[0];
  const remaining = thoughts.length;

  if (remaining === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.doneTitle}>All clear!</Text>
        <Text style={styles.doneSubtitle}>
          Head to Home to add more thoughts, or check Action and Table to see what's next.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>{remaining} thought{remaining !== 1 ? 's' : ''} to sort</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>{current}</Text>
      </View>

      <Text style={styles.prompt}>Where does this belong?</Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, styles.actionButton]}
          onPress={() => categorize(0, 'action')}
        >
          <Text style={styles.buttonLabel}>Action</Text>
          <Text style={styles.buttonSub}>Do something about it</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.tableButton]}
          onPress={() => categorize(0, 'table')}
        >
          <Text style={styles.buttonLabel}>Table</Text>
          <Text style={styles.buttonSub}>Revisit later</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.releaseButton]}
          onPress={() => categorize(0, 'release')}
        >
          <Text style={styles.buttonLabel}>Release</Text>
          <Text style={styles.buttonSub}>Let it go</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  counter: {
    fontSize: 14,
    opacity: 0.5,
    marginBottom: 32,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 40,
  },
  cardText: {
    fontSize: 22,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 32,
  },
  prompt: {
    fontSize: 15,
    opacity: 0.5,
    marginBottom: 20,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  button: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
  },
  buttonLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  buttonSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
  },
  actionButton: {
    backgroundColor: '#3a86ff',
  },
  tableButton: {
    backgroundColor: '#f4a261',
  },
  releaseButton: {
    backgroundColor: '#8ecae6',
  },
  doneTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  doneSubtitle: {
    fontSize: 15,
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 22,
  },
});
