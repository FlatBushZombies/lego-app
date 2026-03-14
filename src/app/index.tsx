import React, { useState, useEffect } from 'react';
import { StatusBar, View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Screens
import SplashScreen from './(root)/SplashScreen';
import { HomeScreen } from './(root)/HomeScreen';
import { DiscoverScreen } from './(root)/DiscoverScreen';
import { ProfileScreen } from './(root)/ProfileScreen';
import { TrendDetailScreen } from './(root)/TrendDetailScreen';

// Utils
import { PRIMARY_ORANGE, BRICK_COLORS } from '../../utils/colors';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Custom Tab Bar Icon (LEGO brick style)
const TabBarIcon = ({
  focused,
  icon,
  label,
}: {
  focused: boolean;
  icon: string;
  label: string;
}) => (
  <View style={styles.tabIconContainer}>
    {/* Stud on top when focused */}
    {focused && (
      <View style={styles.tabStud}>
        <View style={styles.tabStudInner} />
      </View>
    )}
    <View
      style={[
        styles.tabIconBody,
        { backgroundColor: focused ? PRIMARY_ORANGE : '#E5E7EB' },
      ]}
    >
      <Text style={styles.tabIcon}>{icon}</Text>
    </View>
    <Text
      style={[
        styles.tabLabel,
        { color: focused ? PRIMARY_ORANGE : '#9CA3AF' },
      ]}
    >
      {label}
    </Text>
  </View>
);

// Home Stack Navigator
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMain" component={HomeScreen} />
    <Stack.Screen 
      name="TrendDetail" 
      component={TrendDetailScreen}
      options={{
        presentation: 'card',
        gestureEnabled: true,
      }}
    />
  </Stack.Navigator>
);

// Discover Stack Navigator
const DiscoverStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="DiscoverMain" component={DiscoverScreen} />
    <Stack.Screen 
      name="TrendDetail" 
      component={TrendDetailScreen}
      options={{
        presentation: 'card',
        gestureEnabled: true,
      }}
    />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: styles.tabBar,
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeStack}
      options={{
        tabBarIcon: ({ focused }) => (
          <TabBarIcon focused={focused} icon="🏠" label="Home" />
        ),
      }}
    />
    <Tab.Screen
      name="Discover"
      component={DiscoverStack}
      options={{
        tabBarIcon: ({ focused }) => (
          <TabBarIcon focused={focused} icon="🔍" label="Discover" />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarIcon: ({ focused }) => (
          <TabBarIcon focused={focused} icon="👤" label="Profile" />
        ),
      }}
    />
  </Tab.Navigator>
);

// Main App Component
const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  // Handle splash screen completion
  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={PRIMARY_ORANGE} />
        
        {showSplash ? (
          <SplashScreen onFinish={handleSplashFinish} />
        ) : (
          <MainTabs />
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    height: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderTopWidth: 0,
    paddingTop: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
  tabStud: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: PRIMARY_ORANGE,
    position: 'absolute',
    top: -4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  tabStudInner: {
    width: 8,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    position: 'absolute',
    top: 2,
  },
  tabIconBody: {
    width: 44,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
});

export default App;
