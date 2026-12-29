# Android: the system back button closes the whole route from `UserProfileView`'s inner pages

A minimal reproduction for `@clerk/expo-native-components` 1.2.0. The routes are in `src/app`, and the rest is Expo's blank template.

## Run it

```sh
npm install
npx expo run:android
```

1. Tap "Sign in" and use `repro+clerk_test@example.com` with the code `424242`, or make an account of your own.
2. Tap "Open profile", then "Manage account" or "Security".
3. Press the system back button, or use the back gesture.

**Expected:** one page back, to the first page of the profile, like the arrow in the header.

**Actual:** the whole route closes, and "Home route" shows.

`AuthView` does the same: tap "Sign in", continue to the code page, and press back.
