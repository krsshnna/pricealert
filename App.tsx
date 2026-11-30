import 'react-native-screens';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import {
  DarkTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_700Bold,
} from '@expo-google-fonts/jetbrains-mono';
import {
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { StatusBar } from 'expo-status-bar';
import { BellRing, LayoutDashboard, LineChart, Sliders } from 'lucide-react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import type { MainTabParamList, RootStackParamList } from './src/navigation/types';
import { ActiveAlertsScreen } from './src/screens/ActiveAlertsScreen';
import { AlertHistoryScreen } from './src/screens/AlertHistoryScreen';
import { AssetDetailsScreen } from './src/screens/AssetDetailsScreen';
import { CreateAlertScreen } from './src/screens/CreateAlertScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { WatchlistScreen } from './src/screens/WatchlistScreen';
import { configureForegroundNotificationHandler } from './src/services/notifications';
import { useMarketStore } from './src/store/useMarketStore';
import { COLORS, FONTS } from './src/theme/tokens';

// Ensure background task + HeadlessJS task are registered at module load
import './src/services/backgroundMonitor';

configureForegroundNotificationHandler();

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TerminalTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.bg,
    card: COLORS.bgElevated,
    text: COLORS.textPrimary,
    border: COLORS.border,
    primary: COLORS.amber,
    notification: COLORS.amber,
  },
};

const MainTabs: React.FC = () => {
  const activeCount = useMarketStore(
    (s) => s.alerts.filter((a) => a.enabled).length
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.bgElevated,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.amber,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontFamily: FONTS.sansSemi,
          fontSize: 11,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Terminal',
          tabBarIcon: ({ color, size }) => (
            <LayoutDashboard size={size - 2} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Watchlist"
        component={WatchlistScreen}
        options={{
          title: 'Markets',
          tabBarIcon: ({ color, size }) => (
            <LineChart size={size - 2} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ActiveAlerts"
        component={ActiveAlertsScreen}
        options={{
          title: 'Alerts',
          tabBarBadge: activeCount > 0 ? activeCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.amber,
            color: COLORS.bg,
            fontFamily: FONTS.monoBold,
            fontSize: 10,
          },
          tabBarIcon: ({ color, size }) => (
            <BellRing size={size - 2} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Sliders size={size - 2} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_700Bold,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });

  const hydrated = useMarketStore((s) => s.hydrated);
  const initialize = useMarketStore((s) => s.initialize);
  const cleanup = useMarketStore((s) => s.cleanup);

  useEffect(() => {
    initialize().catch(() => {});
    return () => cleanup();
  }, [initialize, cleanup]);

  if (!fontsLoaded || !hydrated) {
    return (
      <View style={styles.splash}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color={COLORS.amber} />
        <Text style={styles.splashTitle}>PULSEBYBIT</Text>
        <Text style={styles.splashSub}>Initializing Bybit V5 Market Feed...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={TerminalTheme}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="AssetDetails" component={AssetDetailsScreen} />
          <Stack.Screen name="CreateAlert" component={CreateAlertScreen} />
          <Stack.Screen name="AlertHistory" component={AlertHistoryScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  splashTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 2,
    marginTop: 8,
  },
  splashSub: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },
});
