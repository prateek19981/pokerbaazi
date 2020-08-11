import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-transfer-funds.styles'
import { colors } from '../../../app/theme'
import SummaryIcon from './assets/summary-icon.svg'

import { CashierTransferFundsProps } from './cashier-transfer-funds.props'
import { CardView, BetterInput } from '../../components'

const withdrawalCardView = () => {
  return (
    <CardView
      style={styles.SmallCardView}
      isTouchable={true}
      onPress={() => {
      }}
    >
      <SummaryIcon style={styles.ButtonIconPosition}/>
      <View style={styles.ButtonTextContainer}>
        <Text style={styles.OtherGreyStaticText}>Commission Summary</Text>
        <Text style={styles.OtherGreySubText}>View your commission transactions</Text>
      </View>
      <View style={styles.ArrowContainer}>
        <View style={styles.Arrow}/>
      </View>
    </CardView>
  )
}

export const CashierTransferFunds: React.FunctionComponent<CashierTransferFundsProps> = observer(props => {
  const amountRef = useRef(null)

  const {
    withDrawableAvailableBalance = '14,500',
  } = props

  const [withdrawalAmount, setWithdrawalAmount] = useState('')

  return (
    <View style={styles.Wrapper}>

      <View style={styles.Container}>
        <View style={styles.WithdrawalAvailableBalance}>
          <Text style={styles.WithdrawalAvailableBalanceText1}>Commission Balance</Text>
          <Text style={styles.WithdrawalAvailableBalanceText2}>
                ₹{withDrawableAvailableBalance}
          </Text>
        </View>
        <CardView style={styles.WithdrawContainer}>
          <BetterInput
            placeholder={'Amount'}
            descriptiveText={' '}
            maxLength={5}
            returnKeyType={'done'}
            keyboardType={'number-pad'}
            value={withdrawalAmount}
            iconVisible={false}
            onChangeText={text => {
              if (/^\d*$/.test(text)) {
                setWithdrawalAmount(text)
              }
            }}
            onSubmitEditing={() => {
              Keyboard.dismiss()
            }}
            reference={amountRef}
          />
          <TouchableOpacity onPress={() => {
          }} style={styles.WithdrawalButton}>
            <Text style={styles.WithdrawalButtonText}>TRANSFER</Text>
          </TouchableOpacity>
        </CardView>
        {withdrawalCardView()}
      </View>
    </View>
  )
})
