import * as React from 'react'
import { useState } from 'react'
import { Keyboard, Text, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-transfer-funds.styles'

import { CashierTransferFundsProps } from './cashier-transfer-funds.props'
import { BetterInput, CardView, CustomTouchableOpacity, ScreenHeader } from '../../components'

export const CashierTransferFunds: React.FunctionComponent<CashierTransferFundsProps> = observer(props => {
  const {
    withDrawableAvailableBalance = '14,500',
  } = props

  const [withdrawalAmount, setWithdrawalAmount] = useState('')

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Transfer'}/>
      <View style={styles.ContentContainer}>
        <View style={styles.WithdrawalAvailableBalance}>
          <Text style={styles.WithdrawalAvailableBalanceText1}>Commission Balance</Text>
          <Text style={styles.WithdrawalAvailableBalanceText2}>
            ₹{withDrawableAvailableBalance}
          </Text>
        </View>
        <CardView style={styles.WithdrawContainer}>
          <BetterInput
            placeholder={'Commission'}
            descriptiveText={' '}
            maxLength={5}
            returnKeyType={'done'}
            keyboardType={'number-pad'}
            value={withdrawalAmount}
            onChangeText={text => {
              if (/^\d*$/.test(text)) {
                setWithdrawalAmount(text)
              }
            }}
            onSubmitEditing={() => {
              Keyboard.dismiss()
            }}
            autoFocus
          />
          <CustomTouchableOpacity onPress={() => {
          }} style={styles.WithdrawalButton}>
            <Text style={styles.WithdrawalButtonText}>TRANSFER</Text>
          </CustomTouchableOpacity>
        </CardView>
      </View>
    </View>
  )
})
