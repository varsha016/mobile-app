import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature1 = () => {
    const { navigate } = useNavigation<AppNavigation>()
    return (
        <View style={{ alignItems: "flex-end", height: "100%", justifyContent: "space-between", padding: 50 }}>
            <View style={{ alignItems: "center", gap: 20 }}>

                <Avatar.Image
                    size={200}
                    source={{ uri: "https://images.unsplash.com/photo-1770177327825-a3f3e1a9e35a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }} />
                <Text style={{ alignItems: "center", }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed doloremque, cupiditate aliquam id ut debitis eligendi quibusdam quis maiores unde.</Text>
            </View>
            <View style={{
                flexDirection: "row", width: "100%",
                justifyContent: "space-between"
            }}>
                <Button mode='contained' onPress={() => navigate("fe2")}>Next</Button>
                <Button mode='contained' onPress={() => navigate("landing")}>Landing</Button>
            </View>
        </View>
    )
}

export default Feature1

const styles = StyleSheet.create({})