import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuScreen from '@/features/menu/screens/MenuScreen';
import type { MenuStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<MenuStackParamList>();

export default function MenuStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MenuScreen" component={MenuScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
