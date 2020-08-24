import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { Text, View } from 'react-native'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'

declare const module

export const CashierScreen: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const authButtonHandler = async () => {
    if (store.isLoggedIn) {
      await store.logout()
    } else navigation.navigate('Authentication')
  }

  if (store.isLoggedIn) {
    return (
      <Story>
        <UseCase>
          <Button title="Main" onPress={() => navigation.navigate('CashierMain')} containerStyle={{ margin: 10 }} />
          <Button
            title="Add Cash"
            onPress={() => navigation.navigate('CashierAddCash')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Transactions"
            onPress={() => navigation.navigate('CashierTransactions')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Transfer Funds"
            onPress={() => navigation.navigate('CashierTransferFunds')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Verify Account"
            onPress={() => navigation.navigate('CashierVerifyAccount')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Withdraw Funds"
            onPress={() => navigation.navigate('CashierWithdrawFunds')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Logout"
            onPress={authButtonHandler}
            containerStyle={{ margin: 10 }}
            buttonStyle={{ backgroundColor: colors.error }}
          />
        </UseCase>
      </Story>
    )
  } else {
    return (
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text>Please login to continue!</Text>
        <Button title="Login" onPress={authButtonHandler} containerStyle={{ margin: 10 }} />
      </View>
    )
  }
})

storiesOf('Poker Story', module).add('Cashier Screens', () => <CashierScreen />)
