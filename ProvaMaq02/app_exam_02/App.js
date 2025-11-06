import { View } from 'react-native';
import { observer } from 'mobx-react-lite';
import Menu from './screens/Menu'
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
    <View>
      <Menu />
    </View>
    </SafeAreaProvider>
  );
}

export default observer(App);