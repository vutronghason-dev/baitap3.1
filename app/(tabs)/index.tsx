import React from 'react';
import { Text, View } from 'react-native';

const App = () => {
  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>

      {}
      <View style={{ 
        width: 100, 
        height: 100, 
        backgroundColor: 'skyblue',
        justifyContent: 'center',
        alignItems: 'center' 
      }}>
        <Text>Hello, world</Text>
      </View>

    </View>
  );
};

export default App;