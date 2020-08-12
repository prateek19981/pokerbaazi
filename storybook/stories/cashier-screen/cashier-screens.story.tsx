import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'

declare const module

export const CashierScreen: React.FunctionComponent = () => {
  const navigation = useNavigation()

  return (
    <Story>
      <UseCase text="Cashier Screen">
        <Button title="Add Cash" onPress={() => navigation.navigate('CashierAddCash')} containerStyle={{ margin: 10 }} />
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Cashier', () => (<CashierScreen/>))

