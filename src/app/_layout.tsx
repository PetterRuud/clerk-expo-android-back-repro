import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Stack } from 'expo-router';

// A development instance made for this example.
const publishableKey = 'pk_test_d29uZHJvdXMtYm9iY2F0LTE1MzYuY2xlcmsuYWNjb3VudHMuZGV2JA';

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Screens />
    </ClerkProvider>
  );
}

function Screens() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="profile" />
      </Stack.Protected>
    </Stack>
  );
}
