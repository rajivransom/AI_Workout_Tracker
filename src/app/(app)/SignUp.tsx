import * as React from 'react'
import {
  KeyboardAvoidingView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Platform,
} from 'react-native'
import { useSignUp } from '@clerk/clerk-expo'
import { Link, useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [pendingVerification, setPendingVerification] = React.useState(false)
  const [code, setCode] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return
    setIsLoading(true)

    try {
      await signUp.create({
        emailAddress,
        password,
      })

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
      setPendingVerification(true)
    } catch (err) {
      console.error(JSON.stringify(err, null, 2))
    } finally {
      setIsLoading(false)
    }
  }

  // Handle verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return
    setIsLoading(true)

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      })

      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId })
        router.replace('/')
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2))
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2))
      alert(err);
    } finally {
      setIsLoading(false)
    }
  }

  if (pendingVerification) {
    return (
      <View className="flex-1 bg-white px-6 justify-center">
        <View className="items-center mb-8">
          <Image
            resizeMethod="resize"
            resizeMode="contain"
            style={{ height: 200, width: 200 }}
            source={require("../../../assets/rr.png")}
          />
        </View>
        <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Verify your Email
          </Text>
          <TextInput
            value={code}
            placeholder="Enter verification code"
            onChangeText={setCode}
            className="bg-gray-50 rounded-xl px-4 py-4 border border-gray-200 text-gray-900 mb-4"
          />
          <TouchableOpacity
            onPress={onVerifyPress}
            className={`rounded-xl py-4 shadow-sm mb-4 ${
              isLoading ? 'bg-gray-400' : 'bg-blue-600'
            }`}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center">
              {isLoading ? (
                <Ionicons name="refresh" size={20} color="white" />
              ) : (
                <Ionicons name="checkmark-circle-outline" size={20} color="white" />
              )}
              <Text className="text-white font-semibold text-lg ml-2">
                {isLoading ? 'Verifying...' : 'Verify'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View className="flex-1">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="flex-1 px-6">
          <View className="flex-1 justify-center">
            {/** Logo */}
            <View className="items-center mb-8">
              <Image
                resizeMethod="resize"
                resizeMode="contain"
                style={{ height: 300, width: 300, top: 60 }}
                source={require("../../../assets/rr.png")}
              />
            </View>
          </View>

          {/** Sign up form */}
          <View className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Create Account
            </Text>

            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Email</Text>
              <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border border-gray-200">
                <Ionicons name="mail-outline" size={20} color={"#6B7280"} />
                <TextInput
                  autoCapitalize="none"
                  value={emailAddress}
                  placeholder="Enter your Email"
                  onChangeText={setEmailAddress}
                  className="flex-1 ml-3 text-gray-900"
                  editable={!isLoading}
                />
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Password</Text>
              <View className="flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border border-gray-200">
                <Ionicons name="lock-closed-outline" size={20} color={"#6B7280"} />
                <TextInput
                  value={password}
                  placeholder="Enter your Password"
                  secureTextEntry={true}
                  onChangeText={setPassword}
                  className="flex-1 ml-3 text-gray-900"
                  editable={!isLoading}
                />
              </View>
            </View>
          </View>

          {/** Sign up button */}
          <TouchableOpacity
            onPress={onSignUpPress}
            className={`rounded-xl py-4 shadow-sm mb-4 ${
              isLoading ? 'bg-gray-400' : 'bg-blue-600'
            }`}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center">
              {isLoading ? (
                <Ionicons name="refresh" size={20} color="white" />
              ) : (
                <Ionicons name="person-add-outline" size={20} color="white" />
              )}
              <Text className="text-white font-semibold text-lg ml-2">
                {isLoading ? 'Creating...' : 'Sign Up'}
              </Text>
            </View>
          </TouchableOpacity>

          {/** Redirect to sign in */}
          <View className="flex-row justify-center items-center mb-6">
            <Text className="text-green-600">Already have an account?</Text>
            <Link href="/SignIn" asChild>
              <TouchableOpacity>
                <Text className="text-blue-600 font-semibold mx-2 my-4">
                  Sign In
                </Text>
              </TouchableOpacity>
            </Link>
          </View>

          <View className="pb-6">
            <Text className="text-center text-gray-500 text-sm">
              Join us and start your fitness journey today
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}
