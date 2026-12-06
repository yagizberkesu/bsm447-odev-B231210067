import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import DetailScreen from './src/screens/DetailScreen';
import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import { StoreProvider } from './src/store';
import { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler. Detay, bunların üstünde Stack ile açılır.
function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListScreen} />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Ana" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetailScreen} options={{ title: 'Kitap' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </StoreProvider>
  );
}
