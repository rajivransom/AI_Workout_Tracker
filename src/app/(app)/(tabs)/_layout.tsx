import { AntDesign } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

const Layout = () => {
  return (
    <Tabs screenOptions={{tabBarStyle:{
    marginBottom:10,
    
    }}}>
        <Tabs.Screen name='index' options={{headerShown:false,title:"Home",tabBarIcon:({color,size})=>(
            <AntDesign name="home" color={color} size={size}/>
        )}} />
        <Tabs.Screen name='exercises' options={{title:"Exercises",headerShown:false,tabBarIcon:({color,size})=>(
            <AntDesign name="book" color={color} size={size}/>)}}/>
    
    <Tabs.Screen name='workout' options={{title:"Workout",headerShown:false,tabBarIcon:({color,size})=>(
        <AntDesign name="plus-circle" color={color} size={size}/>)}}/>
    <Tabs.Screen name='active-workout' options={{title:"Active-Workout",headerShown:false,href:null,tabBarStyle:{
        display:'none' 
    }}}/>
    <Tabs.Screen name='history' options={{title:"history",headerShown:false,tabBarIcon:({color,size})=>(
        <AntDesign name="clock-circle" color={color} size={size}/>)}}/>
    <Tabs.Screen name='profile' options={{title:"profile",headerShown:false,tabBarIcon:({color,size})=>(
        <AntDesign name="user" color={color} size={size}/>)}}/>

</Tabs>
  )
}

export default Layout

const styles = StyleSheet.create({})