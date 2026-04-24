import React, { useEffect } from 'react'
import { FlatList, RefreshControlBase, StyleSheet, Text, View } from 'react-native'
import { Button, Card, IconButton, TextInput } from 'react-native-paper'
import z from "zod"
import { CREATE_TODO_REQUEST } from '../types/Todo'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { RefreshControl } from 'react-native'

import { useCreateTodoMutation, useGetTodosQuery, useLazyGetTodosQuery } from './redux/todo.api'
import { env } from '../config/env'


const Home = () => {
    const [createTodo] = useCreateTodoMutation()
    const { data: todosData } = useGetTodosQuery()

    const [getTodos, { data, isLoading }] = useLazyGetTodosQuery()

    const schem = z.object({
        user_id: z.coerce.number().min(1),
        task: z.string().min(1),
        description: z.string().min(1),
        priority: z.string().min(1),
    }) satisfies z.ZodType<CREATE_TODO_REQUEST>


    // const { control, setValue, handleSubmit, reset } = useForm({ resolver: zodResolver(schem) })
    const { control, handleSubmit } = useForm({
        resolver: zodResolver(schem),
        defaultValues: {
            user_id: 1,   // or from auth/user state
            task: "",
            description: "",
            priority: ""
        }
    });


    const handleFormSubmit = async (todoData: CREATE_TODO_REQUEST) => {

        try {
            const response = await createTodo(todoData).unwrap()
            console.log(todoData, "todoDate")
            console.log(response, "response")

        } catch (error) {
            console.log(error);

        }


    }

    useEffect(() => {
        getTodos()
    }, [])


    return (<View style={{ padding: 20, margin: 20 }}>
        {/* <Text>{env.APP_URL}</Text> */}
        {/* <Card>
            <Card.Content style={{ gap: 10 }}>
                <TextInput onChangeText={val => setValue("task", val)} mode='outlined' placeholder='Enter your Task' />
                <TextInput onChangeText={val => setValue("deascription", val)} mode='outlined' placeholder='Enter your deascription' />
                <TextInput onChangeText={val => setValue("prorityt", val)} mode='outlined' placeholder='Enter your prority' />
                <Button mode='contained' onPress={() => handleSubmit(handleFormSubmit)}> Add Task </Button>
            </Card.Content>
        </Card> */}
        <Card>
            <Card.Content style={{ gap: 10 }}>

                {["task", "description", "priority"].map((item: any) => <Controller key={item} name={item} control={control}
                    render={({ field: { onChange, value } }) => <TextInput

                        onChangeText={onChange}
                        value={value}
                        mode='outlined'
                        placeholder={`Enter your ${item}`} />} />)}


                <Button mode='contained'
                    onPress={handleSubmit(handleFormSubmit)}
                >
                    Add Task
                </Button>
            </Card.Content>
        </Card>
        <FlatList
            refreshControl={<RefreshControlBase refreshing={isLoading} onRefresh={getTodos} />}
            data={data?.result}
            renderItem={({ item }) => <Card style={{ marginVertical: 10 }}>
                <Card.Content style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: item.}}>
                    <View>

                        <Text> {item.task}</Text>
                        <Text> {item.description}</Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                        <IconButton mode="contained" icon="camera"></IconButton>
                        <IconButton mode="contained" icon="camera"></IconButton>
                        <IconButton mode="contained" icon="camera"></IconButton>
                    </View>
                </Card.Content>

            </Card>

            }
            keyExtractor={item => item._id as unknown as string} />
    </View>

    )
}

export default Home

const styles = StyleSheet.create({})