import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { InternetError, LobbyReconnectingLoader, InternetSlow } from '../../../app/components'
import { StyleSheet, View, ViewStyle, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import { colors } from '../../../app/theme'
import { useNavigation } from '@react-navigation/native'
import { HeaderBackButton } from '@react-navigation/stack'

declare const module

const styles = StyleSheet.create({
  WhiteContainer: {
    flex: 1,
  } as ViewStyle,

  DarkContainer: {
    flex: 1,
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,
})

export const InternetConnection: React.FunctionComponent = () => {
  const [indexComponent, setIndexComponent] = useState(-1)

  const navigation = useNavigation()
  navigation.setOptions({
    headerLeft: () => (
      <HeaderBackButton
        tintColor={colors.palette.white}
        onPress={() => {
          if (indexComponent !== -1) {
            setIndexComponent(-1)
          } else {
            navigation.goBack()
          }
        }}
      />
    ),
  })

  const renderComponent = (index) => {
    switch (index) {
      case 0:
        return (
          <View style={styles.WhiteContainer}>
            <InternetError connectionStatus={() => setIndexComponent(-1)}/>
          </View>
        )
      case 1:
        return (
          <TouchableOpacity onPress={() => setIndexComponent(-1)} style={styles.DarkContainer}>
            <LobbyReconnectingLoader visible={true}/>
          </TouchableOpacity>
        )
      case 2:
        return (
          <View style={styles.WhiteContainer}>
            <InternetSlow onClose={() => setIndexComponent(-1)}/>
          </View>
        )
      default:
        return (
          <View style={styles.WhiteContainer}>
            <InternetError connectionStatus={() => setIndexComponent(-1)}/>
          </View>
        )
    }
  }

  return (
    <>
      {
        indexComponent !== -1 ? (
          renderComponent(indexComponent)
        ) : (
          <Story>
            <UseCase text="Internet connection">
              <Button
                title="Internet connection error"
                onPress={() => setIndexComponent(0)}
                containerStyle={{ margin: 10 }}
              />
              <Button
                title="Internet reconnecting"
                onPress={() => setIndexComponent(1)}
                containerStyle={{ margin: 10 }}
              />
              <Button
                title="Internet slow"
                onPress={() => setIndexComponent(2)}
                containerStyle={{ margin: 10 }}
              />
            </UseCase>
          </Story>
        )
      }
    </>
  )
}

storiesOf('Poker Story', module)
  .add('Internet Connection', () => (<InternetConnection/>))
