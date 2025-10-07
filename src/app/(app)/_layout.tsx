import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'

const Layout = () => {
    const {isSignedIn,isLoaded,userId,sessionId,getToken}=useAuth();
    if(!isLoaded){
        return (
            <View className='flex-1 items-center justify-center'>
                <ActivityIndicator size={"large"} color={"#0000ff"} />
            </View>
        )
    }



  return (
    <Stack>
        <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name='(tabs)' options={{headerShown:false}}/>
        </Stack.Protected>
   
    <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen options={{headerShown:false}} name='SignIn'/>
        <Stack.Screen name='SignUp'/>


    </Stack.Protected> </Stack>
  )
    
}

export default Layout