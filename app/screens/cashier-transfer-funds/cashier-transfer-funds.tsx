import * as React from 'react'
import { useState } from 'react'
import { Keyboard, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-transfer-funds.styles'

import { CashierTransferFundsProps } from './cashier-transfer-funds.props'
import { BetterInput, CardView, CustomText, CustomTouchableOpacity, ScreenHeader } from '../../components'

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
          <CustomText style={styles.WithdrawalAvailableBalanceText1}>Commission Balance</CustomText>
          <CustomText style={styles.WithdrawalAvailableBalanceText2}>₹{withDrawableAvailableBalance}</CustomText>
        </View>
        <CardView style={styles.WithdrawContainer}>
          <BetterInput
            placeholder={'Commission'}
            descriptiveText={' '}
            maxLength={5}
            returnKeyType={'done'}
            keyboardType={'number-pad'}
            value={withdrawalAmount}
            onChangeText={text => (/^\d*$/.test(text)) && setWithdrawalAmount(text)}
            onSubmitEditing={() => Keyboard.dismiss()}
            autoFocus
          />
          <CustomTouchableOpacity onPress={() => {
          }} style={styles.WithdrawalButton}>
            <CustomText style={styles.WithdrawalButtonText}>TRANSFER</CustomText>
          </CustomTouchableOpacity>
        </CardView>
      </View>
    </View>
  )
})
