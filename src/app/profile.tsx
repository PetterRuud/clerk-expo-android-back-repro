import { UserProfileView } from '@clerk/expo/native-components';
import { router } from 'expo-router';

export default function Profile() {
  return <UserProfileView onDismiss={() => router.back()} style={{ flex: 1 }} />;
}
