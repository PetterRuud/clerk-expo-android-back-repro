import { useAuth } from '@clerk/expo';
import { router } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Home() {
  const { isSignedIn } = useAuth();
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Home route</Text>
      {isSignedIn ? (
        <Button title="Open profile" onPress={() => router.push('/profile')} />
      ) : (
        <Button title="Sign in" onPress={() => router.push('/sign-in')} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', gap: 16, padding: 24, backgroundColor: 'white' },
  title: { fontSize: 24, textAlign: 'center' },
});
