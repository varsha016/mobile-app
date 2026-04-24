import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature2 = () => {
    const { navigate } = useNavigation<AppNavigation>()

    return (
        <View style={{ alignItems: "flex-end", height: "100%", justifyContent: "space-between", padding: 50 }}>
            <View style={{ alignItems: "center", gap: 20 }}>

                <Avatar.Image
                    size={200}
                    source={{ uri: "https://images.unsplash.com/photo-1763998861274-50ad8e2a182c?q=80&w=449&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }} />
                <Text style={{ alignItems: "center", }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed doloremque, cupiditate aliquam id ut debitis eligendi quibusdam quis maiores unde.</Text>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%" }}>

                <Button mode='contained' onPress={() => navigate("fe1")}>Priv</Button>
                <Button mode='contained' onPress={() => navigate("fe3")}>Next</Button>
            </View>
        </View>
    )
}

export default Feature2

const styles = StyleSheet.create({})