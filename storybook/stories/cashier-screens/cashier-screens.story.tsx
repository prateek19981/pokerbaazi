import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { Text, View } from 'react-native'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-screens.styles'
import { NavigationActions } from "react-navigation"

declare const module

export const CashierScreen: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthDetails

  const authButtonHandler = async () => {
    if (authDetails.isLoggedIn) {
      await authDetails.logout()
    } else navigation.navigate('Authentication')
  }

  if (authDetails.isLoggedIn) {
    return (
      <Story>
        <UseCase>
          <Button
            title="Main"
            onPress={() => navigation.navigate('LobbyNavigator', { screen: 'lobby-drawer', params: { screen: 'Cashier' } })}
            containerStyle={styles.CashierScreenNavigator}
          />
          <Button
            title="Add Cash"
            onPress={() => navigation.navigate('CashierAddCash')}
            containerStyle={styles.CashierScreenNavigator}
          />
          <Button
            title="Transactions"
            onPress={() => navigation.navigate('CashierTransactions')}
            containerStyle={styles.CashierScreenNavigator}
          />
          <Button
            title="Transfer Funds"
            onPress={() => navigation.navigate('CashierTransferFunds')}
            containerStyle={styles.CashierScreenNavigator}
          />
          <Button
            title="Verify Account"
            onPress={() => navigation.navigate('CashierVerifyAccount')}
            containerStyle={styles.CashierScreenNavigator}
          />
          <Button
            title="Withdraw Funds"
            onPress={() => navigation.navigate('CashierWithdrawFunds')}
            containerStyle={styles.CashierScreenNavigator}
          />
        </UseCase>
      </Story>
    )
  } else {
    return (
      <Story>
        <UseCase style={styles.Container}>
          <Text style={styles.StoryDescription}>
            This story will help you view/debug cashier screens. Please login to start.
          </Text>
          <Button
            title="Login"
            onPress={authButtonHandler}
            titleStyle={styles.LoginTitle}
            buttonStyle={styles.LoginButton}
            containerStyle={styles.LoginButtonContainer}
          />
        </UseCase>
      </Story>
    )
  }
})

storiesOf('Poker Story', module).add('Cashier Screens', () => <CashierScreen />)
