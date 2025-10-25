import React from 'react';
import { View } from 'react-native';
import ChatAndComment from './ChatAndComment';
import ColorChangerApp from './ColorChangerApp'

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <ChatAndComment/>
     {/* <ColorChangerApp />*/}
    </View>
  );
};

export default App;