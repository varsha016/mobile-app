import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import Feature1 from './screens/Feature1';
import Feature2 from './screens/Feature2';

import Feature3 from './screens/Feature3';
import Login from './screens/Login';
import Landing from './screens/Landing';
import Complete from './screens/Complete';
import { Provider } from 'react-redux';
import store from './screens/redux/store';


const App = () => {
  const Stack = createNativeStackNavigator()
  return (
    <Provider store={store}>

      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name='fe1' component={Feature1} />
            <Stack.Screen name='fe2' component={Feature2} />
            <Stack.Screen name='fe3' component={Feature3} />
            <Stack.Screen name='login' component={Login} />
            <Stack.Screen name='landing' component={Landing} />
            <Stack.Screen name='complete' component={Complete} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </Provider>
  );
}

export default App

const styles = StyleSheet.create({})