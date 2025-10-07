import { View, Text } from 'react-native'
import React from 'react';
import exercise from '@/sanity/schemaTypes/exercise';
import { Exercise } from '@/sanity/sanity.types';
interface ExerciseCardProps{
    item :Exercise;
    onPress: ()=>void;
    showChevron?:boolean;
}

const ExerciseCard = ({item,onPress ,showChevron=false,}:ExerciseCardProps )=> {
  return (
    <View>
      <Text>ExerciseCard</Text>
    </View>
  )
}

export default ExerciseCard