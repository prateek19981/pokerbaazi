import React, { FunctionComponent, useEffect } from 'react'
import { configure, getStorybook, getStorybookUI } from '@storybook/react-native'
import { createStackNavigator } from '@react-navigation/stack'
import { Welcome } from './views'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../app/theme'
import { StatusBar } from 'react-native'
import { IconHeader } from '@components'
declare let module

configure(() => require('./storybook-registry'), module)

getStorybookUI({
  port: 9001,
  host: 'localhost',
  onDeviceUI: false,
  asyncStorage: require('@react-native-async-storage/async-storage').default || require('react-native').AsyncStorage || null
})

const Stack = createStackNavigator()
const storyBook = getStorybook()

export const Storybook: FunctionComponent = props => {
  const navigation = useNavigation()

  const headerLeft = () => (
    <IconHeader
      onPress={() => navigation.goBack()}
      icon="header-back"
      size={41}
      color={colors.palette.white}
      style={{
        height: 41,
        width: 41,
        justifyContent: 'center',
      }}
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

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true}/>
      <Stack.Navigator>
        <Stack.Screen name={'Welcome'} component={Welcome} options={{ ...headerProps, headerLeft }}/>
        {storyBook &&
        storyBook.map(storyItem =>
          storyItem.stories.map(story => (
            <Stack.Screen key={story.name} name={story.name} component={story.render} options={headerProps}/>
          )),
        )}
      </Stack.Navigator>
    </>
  )
}
