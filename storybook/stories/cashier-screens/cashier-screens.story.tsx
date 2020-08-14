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
      <UseCase>
        <Button title="Main" onPress={() => navigation.navigate('CashierMain')} containerStyle={{ margin: 10 }}/>
        <Button title="Add Cash" onPress={() => navigation.navigate('CashierAddCash')} containerStyle={{ margin: 10 }}/>
        <Button title="Transactions"
          onPress={() => navigation.navigate('CashierTransactions')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Transfer Funds"
          onPress={() => navigation.navigate('CashierTransferFunds')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Verify Account"
          onPress={() => navigation.navigate('CashierVerifyAccount')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Withdraw Funds"
          onPress={() => navigation.navigate('CashierWithdrawFunds')}
          containerStyle={{ margin: 10 }}/>
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Cashier Screens', () => (<CashierScreen/>))
