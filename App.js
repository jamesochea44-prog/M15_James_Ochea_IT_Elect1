// App.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
/*import CounterApp from './CounterApp';*/
import ColorChangerApp from './ColorChangerApp';

const App = () => {
  return (
    <View style={styles.appContainer}>
     { /*<CounterApp />*/}
     <ColorChangerApp />
    </View>
  );
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default App;
