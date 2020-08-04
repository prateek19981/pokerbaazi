import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'

import styles from './withdrawal-screen.styles'
import { colors } from '../../../app/theme'
import InfoIcon from './assets/tool-tip-icon.svg'
import SummaryIcon from './assets/summary-icon.svg'
import AccountIcon from './assets/account-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'


import { WithdrawalScreenProps } from './withdrawal-screen.props'
import { CardView, InputComponent } from '../../components'


export const WithdrawalScreen: React.FunctionComponent<WithdrawalScreenProps> = observer(props => {
  const {
    totalCashBalance = '14,500',
    withDrawableAvailableBalance = '14,500',
    lockedBalance = '5,000',
    kycStatus = 'Approved',
    bankAccountDetails = 'ICICI Bank - 1650393220293',
  } = props

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const amountRef = useRef(null)

  const withdrawalCardView = () => {
    return (
      <CardView
        style={styles.SmallCardView}
        onPress={() => {
        }}
      >
        <SummaryIcon style={styles.ButtonIconPosition}/>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>Withdrawal Summary</Text>
          <Text style={styles.OtherGreySubText}>View your withdrawal transactions</Text>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow}/>
        </View>
      </CardView>
    )
  }

  const accountCardView = () => {
    return (
      <CardView
        style={styles.SmallCardView}
        onPress={() => {
        }}
      >
        <AccountIcon style={styles.ButtonIconPosition}/>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>{bankAccountDetails}</Text>
          <Text style={styles.OtherGreySubText}>Change Bank Account</Text>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow}/>
        </View>
      </CardView>
    )
  }

  const tdsCardView = () => {
    return (
      <CardView
        style={styles.SmallCardView}
        onPress={() => {
        }}
      >
        <TDSIcon style={styles.ButtonIconPosition}/>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>TDS Policy</Text>
          <Text style={styles.OtherGreySubText}>Set your deposit limits</Text>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow}/>
        </View>
      </CardView>
    )
  }

  const balanceMechanicsCardView = () => {
    return (
      <CardView
        style={styles.SmallCardView}
        onPress={() => {
        }}
      >
        <BalanceMechanics style={styles.ButtonIconPosition}/>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>Balance Mechanics</Text>
          <Text style={styles.OtherGreySubText}>Click to check how your balance is used</Text>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow}/>
        </View>
      </CardView>
    )
  }

  return (
    <View style={styles.Wrapper}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.transparent}/>
      <KeyboardAvoidingView
        behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        style={styles.Flex}
      >
        <ScrollView style={styles.Wrapper} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.Container}>
            <View style={styles.WithdrawalAvailableBalance}>
              <Text style={styles.WithdrawalAvailableBalanceText1}>Withdrawable Balance</Text>
              <Text style={styles.WithdrawalAvailableBalanceText2}>
                ₹{withDrawableAvailableBalance}
              </Text>
            </View>
            <CardView style={styles.WithdrawContainer}>
              <InputComponent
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
                <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
              </TouchableOpacity>
            </CardView>
            <CardView style={styles.BalanceDetailsContainer}>
              <View style={styles.BalanceDetails}>
                <View style={styles.TotalCashTextContainer}>
                  <Text style={styles.TotalCashText}>Total Cash Balance</Text>
                  <InfoIcon/>
                </View>
                <Text style={styles.TotalCashBalanceText}>₹{totalCashBalance}</Text>
              </View>
              <View style={styles.BalanceDetails}>
                <View style={styles.TotalCashTextContainer}>
                  <Text style={styles.TotalCashText}>Withdrawable Balance</Text>
                  <InfoIcon style={styles.InfoIcon}/>
                </View>
                <Text style={styles.TotalCashBalanceText}>₹{withDrawableAvailableBalance}</Text>
              </View>
              <View style={styles.BalanceDetails}>
                <View style={styles.TotalCashTextContainer}>
                  <Text style={styles.TotalCashText}>Locked Balance</Text>
                  <InfoIcon style={styles.InfoIcon}/>
                </View>
                <Text style={styles.TotalCashBalanceText}>₹{lockedBalance}</Text>
              </View>
              <View style={[styles.BalanceDetails, styles.BalanceDetailsPosition]}>
                <View style={styles.TotalCashTextContainer}>
                  <Text style={styles.TotalCashText}>KYC Status</Text>
                </View>
                <Text style={[styles.TotalCashBalanceText, styles.KYCTextColor]}>{kycStatus}</Text>
              </View>
            </CardView>
            {withdrawalCardView()}
            {accountCardView()}
            {tdsCardView()}
            {balanceMechanicsCardView()}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
