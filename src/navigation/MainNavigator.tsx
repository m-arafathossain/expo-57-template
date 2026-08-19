import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Octicons from '@expo/vector-icons/Octicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack from '@/navigation/stacks/HomeStack';
import InboxStack from '@/navigation/stacks/InboxStack';
import MenuStack from '@/navigation/stacks/MenuStack';
import type { MainTabParamList } from '@/navigation/types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: '#D3D3D3',
        tabBarStyle: {},
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color }) => <Feather name="home" color={color} size={20} />,
          tabBarLabel: 'Home',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={InboxStack}
        options={{
          tabBarIcon: ({ color }) => <Octicons name="mail" size={20} color={color} />,
          tabBarLabel: 'Inbox',
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Menu"
        component={MenuStack}
        options={{
          tabBarIcon: ({ color }) => <MaterialIcons name="menu" size={20} color={color} />,
          tabBarLabel: 'Menu',
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}
