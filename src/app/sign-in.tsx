import { AuthView } from '@clerk/expo/native-components';
import { router } from 'expo-router';

export default function SignIn() {
  return <AuthView onDismiss={() => router.back()} />;
}
