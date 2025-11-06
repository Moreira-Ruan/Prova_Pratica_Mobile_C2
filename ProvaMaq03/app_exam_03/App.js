import { View } from 'react-native';
import { observer } from 'mobx-react-lite';
import Books from './screens/Books'
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
    <View>
      <Books />
    </View>
    </SafeAreaProvider>
  );
}

export default observer(App);