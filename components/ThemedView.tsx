import { useColorScheme } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

const ThemedView = ({style, ...props}: any) => {

    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme || 'light'];

  return (
    <SafeAreaView style={{ backgroundColor: theme.background, ...style }} {...props} />
  )
}

export default ThemedView