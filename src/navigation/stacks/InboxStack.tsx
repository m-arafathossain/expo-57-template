import { createNativeStackNavigator } from '@react-navigation/native-stack';

import InboxScreen from '@/features/inbox/screens/InboxScreen';
import type { InboxStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<InboxStackParamList>();

export default function InboxStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="InboxScreen" component={InboxScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
