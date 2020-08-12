import React, { FunctionComponent, useEffect } from 'react'
import { configure, getStorybook, getStorybookUI } from '@storybook/react-native'
import { createStackNavigator, HeaderBackButton } from '@react-navigation/stack'
import { Welcome } from './views'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../app/theme'
import { StyleSheet, StatusBar } from 'react-native'

declare let module

configure(() => require('./storybook-registry'), module)

getStorybookUI({
  port: 9001,
  host: 'localhost',
  onDeviceUI: false,
  asyncStorage: require('react-native').AsyncStorage,
})

const Stack = createStackNavigator()
const storyBook = getStorybook()

export const StorybookRoot: FunctionComponent = props => {
  const navigation = useNavigation()

  const headerLeft = () => (
    <HeaderBackButton
      tintColor={colors.palette.white}
      style={{ labelStyle: { color: colors.palette.white } }}
      onPress={() => navigation.goBack()}
    />
  )

  // const backToStart = <HeaderBackButton
  //   tintColor={colors.palette.white}
  //   style={{ labelStyle: { color: colors.palette.white } }}
  //   onPress={() => navigation.goBack()}
  // />

  const headerProps = {
    // headerTitleAlign: 'center',
    headerBackTitle: 'Back',
    headerTintColor: colors.palette.white,
    headerStyle: { backgroundColor: colors.palette.blue04 },
    // headerLeft: (a, b, c) => console.log(a, b, c),
  }

  useEffect(() => {
    ;(async () => {
      // @ts-ignore
      if (typeof __TEST__ === 'undefined' || !__TEST__) {
        const Reactotron = require('../app/services/reactotron')
        const reactotron = new Reactotron.Reactotron()
        await reactotron.setup()
      }
    })()
  }, [])

  return (
    <>
      <StatusBar animated={true} barStyle={'light-content'} translucent={true} />
      <Stack.Navigator>
        <Stack.Screen name={'Storybook'} component={Welcome} options={{ ...headerProps, headerLeft }} />
        {storyBook &&
          storyBook.map(storyItem =>
            storyItem.stories.map(story => (
              <Stack.Screen key={story.name} name={story.name} component={story.render} options={headerProps} />
            )),
          )}
      </Stack.Navigator>
    </>
  )
}
