import { View } from 'react-native';
import { observer } from 'mobx-react-lite';
import Courses from './screens/Courses'
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
    <View>
      <Courses />
    </View>
    </SafeAreaProvider>
  );
}

export default observer(App);