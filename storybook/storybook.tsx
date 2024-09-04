import React, { FunctionComponent, JSX, useEffect } from 'react'
import { StatusBar, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import RNBootSplash from 'react-native-bootsplash'

import { IconHeader } from '@components'
import { colors } from '@theme'

import { Welcome } from './views'
import { Stories } from './storybook-registry'

const Stack = createNativeStackNavigator()

const styles = StyleSheet.create({
  HeaderLeft: {
    height: 41,
    width: 41,
    justifyContent: 'center'
  }
})

const headerProps = {
  headerBackTitle: 'Back',
  headerTintColor: colors.palette.white,
  headerStyle: { backgroundColor: colors.palette.blue04 }
}

export const Storybook: FunctionComponent = () => {
  const navigation = useNavigation()

  useEffect(() => {
    RNBootSplash.hide()
  }, [])

  const headerLeft = (): JSX.Element => (
    <IconHeader onPress={navigation.goBack} icon="header-back" size={41} color={colors.palette.white} style={styles.HeaderLeft} />
  )

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} />
      <Stack.Navigator>
        <Stack.Screen name={'Welcome'} component={Welcome} options={{ ...headerProps, headerLeft }} />
        {Stories.map((story) => (
          <Stack.Screen key={story.name} name={story.name} component={story.component} options={headerProps} />
        ))}
      </Stack.Navigator>
    </>
  )
}
