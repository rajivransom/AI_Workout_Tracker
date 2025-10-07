import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text,TouchableOpacity,View } from "react-native";
import { useClerk } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";

export default function Page() {
  const { signOut } = useClerk()
  const router = useRouter()

  const handleSignOut = async () => {
    try {
      await signOut()
      // Redirect to your desired page
     
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }}
  return (
    <SafeAreaView className="flex flex-1">
      <Text>Profile</Text>
      <View className="px-6 mb-8">
        <TouchableOpacity className="bg-red-600 rounded-2xl p-4 shadow-sm" activeOpacity={0.8} onPress={handleSignOut}>
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={20} color={"white"} />
            <Text className="text-white font-semibold text-lg  ml-2">Sign Out</Text>
          </View>
            
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}
