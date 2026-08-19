import { PropsWithChildren, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export function ErrorBoundary({ children }: PropsWithChildren) {
  const [error, setError] = useState<Error | null>(null);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
          Something went wrong
        </Text>
        <Text style={{ color: '#666', marginBottom: 20 }}>{error.message}</Text>
        <TouchableOpacity
          onPress={() => setError(null)}
          style={{ backgroundColor: '#208AEF', padding: 10, borderRadius: 8 }}
        >
          <Text style={{ color: '#fff', textAlign: 'center' }}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{children}</>;
}
