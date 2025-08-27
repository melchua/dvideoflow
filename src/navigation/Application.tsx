import type { RootStackParamList } from '@/navigation/types';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Paths } from '@/navigation/paths';
import { useTheme } from '@/theme';

import { Startup, Home, SessionDetail, VideoPlayer, ImportVideo, Example } from '@/screens';

const Stack = createStackNavigator<RootStackParamList>();

function ApplicationNavigator() {
  const { navigationTheme, variant } = useTheme();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator key={variant} screenOptions={{ headerShown: false }} initialRouteName={Paths.Startup}>
          <Stack.Screen component={Startup} name={Paths.Startup} />
          <Stack.Screen component={Home} name={Paths.Home} />
          <Stack.Screen component={SessionDetail} name={Paths.SessionDetail} />
          <Stack.Screen component={VideoPlayer} name={Paths.VideoPlayer} />
          <Stack.Screen component={ImportVideo} name={Paths.ImportVideo} />
          <Stack.Screen component={Example} name={Paths.Example} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default ApplicationNavigator;
