import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { TouchableOpacity } from 'react-native'
import { FlatList } from 'react-native-reanimated/lib/typescript/Animated'
import { useRouter } from 'expo-router';
import { client } from '@/src/lib/sanity/client';
import ExerciseCard from '../../components/ExerciseCard';
import defineQuery from "groq";
import { Exercise } from '@/sanity/sanity.types'
export const exercisesQuery = defineQuery`*[_type == "exercise"] {
  ...
}`;

const exercises = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [exercises, setExercises] = React.useState<Exercise[]>([]);
  const [filteredExercises, setFilteredExercises] = React.useState([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const fetchExercises = async () => {
    const exercises = await client.fetch(exercisesQuery);
    setExercises(exercises);
    setFilteredExercises(exercises);

  }
  const router = useRouter();
  const onRefresh = () => {
    setRefreshing(true);
    await fetchExercises();
    setRefreshing(false);
  }

  return (
    <SafeAreaView className='flex-1 bg-gray-50'>

      <View className='flex-1 px-6 py-4 bg-white border-b border-gray-200'>
        <Text className='text-2xl font-bold text-gray-900'>Exercise Library</Text>
        <Text className='text-gray-600 mt-1'>Discover and master new exercises</Text>
        {/** Search Bar */}
        <View className='flex-row items-center bg-gray-100 roudned-xl px-4 py-3 mt-4' >
          <Ionicons name='search-outline' size={20} color={'#6B7280'} />
          <TextInput placeholder='Search exercises' className='flex-1 ml-3 text-gray-800' placeholderTextColor={"#9CA3AF"} value={searchQuery} onChangeText={setSearchQuery} />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name='close-circle' size={20} color={'#6B7280'} />
            </TouchableOpacity>
          )}

        </View>
        {/**Exercise List */}
        <FlatList keyExtractor={(item) => item._id} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24 }} data={[]} renderItem={({ item }) => (
          <ExerciseCard exercise={item} onPress={() => router.push(`/exercise-details?id=${item._id}`)} />
        )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3B82F6']} tintColor={'#3B82F6'} title='Pull to Refresh..' />}
          ListEmptyComponent={
            <View className='big-white rounded-2xl p-8 items-center '>
              <Ionicons name="fitness-outline" size={64} color={'#9CA3AF'} />
              <Text className='text-xl font-semibold text-gray-900 mt-4'>
                {searchQuery ? 'try adjusting your search' : 'your exercises will appear here'}
              </Text>

            </View>
          }

        />

      </View>
    </SafeAreaView>
  )
}

export default exercises

const styles = StyleSheet.create({})