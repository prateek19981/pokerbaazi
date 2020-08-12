import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { InternetError } from '../../../app/components'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { useState } from 'react'

declare const module

const styles = StyleSheet.create({
  ComponentContainer: {
    flex: 1,
  } as ViewStyle,
})

export const InternetConnection: React.FunctionComponent = () => {
  const [showInternetConnection, setTriggerInternetConnection] = useState(false)

  return (
    <>
      {
        showInternetConnection ?
          (
            <View style={styles.ComponentContainer}>
              <InternetError connectionStatus={() => setTriggerInternetConnection(!showInternetConnection)}/>
            </View>
          ) : (
            <Story>
              <UseCase text="Internet connection">
                <Button
                  title="Internet connection error"
                  onPress={() => setTriggerInternetConnection(!showInternetConnection)}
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

