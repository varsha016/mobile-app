import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import Home from './Home'
import Profile from './Profile'
import Complete from './Complete'
import { AntDesign } from '@expo/vector-icons'

const Landing = () => {
    const Tab = createBottomTabNavigator()
    return (
        <Tab.Navigator >
            <Tab.Screen options={{
                tabBarIcon: () => <AntDesign name="align-right" size={24} color="black" />
            }} name='home' component={Home}></Tab.Screen>
            <Tab.Screen options={{
                tabBarIcon: () => <AntDesign name="barcode" size={24} color="black" />
            }} name='complete' component={Complete}></Tab.Screen>
            <Tab.Screen
                options={{
                    tabBarIcon: () => <MaterialCommunityIcons name="face-woman-profile" size={24} color="black" />
                }} name='profile' component={Profile}></Tab.Screen>

        </Tab.Navigator>
    )
}

export default Landing

const styles = StyleSheet.create({})