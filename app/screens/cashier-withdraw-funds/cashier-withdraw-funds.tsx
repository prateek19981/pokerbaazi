import * as React from 'react'
import { useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-withdraw-funds.styles'
import InfoIcon from './assets/tool-tip-icon.svg'
import SummaryIcon from './assets/summary-icon.svg'
import AccountIcon from './assets/account-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { CardView, BetterInput } from '../../components'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer(props => {
  const {
    totalCashBalance = '14,500',
    withDrawableAvailableBalance = '14,500',
    lockedBalance = '5,000',
    kycStatus = 'Approved',
    bankAccountDetails = 'ICICI Bank - 1650393220293',
  } = props

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const amountRef = useRef(null)
  const navigation = useNavigation()

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        amountRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  const withdrawalCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigation.navigate('CashierTransactions')}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <SummaryIcon style={styles.ButtonIconPosition}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>My Transactions</Text>
              <Text style={styles.OtherGreySubText}>Deposits, Withdrawls, Tax Summaries</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  const accountCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AccountIcon style={styles.ButtonIconPosition}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>{bankAccountDetails}</Text>
              <Text style={styles.OtherGreySubText}>Change Bank Account</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  const tdsCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TDSIcon style={styles.ButtonIconPosition}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>TDS Policy</Text>
              <Text style={styles.OtherGreySubText}>Set your deposit limits</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  const balanceMechanicsCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <BalanceMechanics style={styles.ButtonIconPosition}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Balance Mechanics</Text>
              <Text style={styles.OtherGreySubText}>Click to check how your balance is used</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  return (
    <View style={styles.Wrapper}>
      <ScreenHeader title={'Withdraw'}/>
      <ScrollView style={styles.Wrapper} keyboardShouldPersistTaps={'handled'}>
        <View style={styles.Container}>
          <View style={styles.WithdrawalAvailableBalance}>
            <Text style={styles.WithdrawalAvailableBalanceText1}>Withdrawable Balance</Text>
            <Text style={styles.WithdrawalAvailableBalanceText2}>₹{withDrawableAvailableBalance}</Text>
          </View>
          <View style={styles.WithdrawContainer}>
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
              <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.WithdrawContainer, { marginBottom: 16 }]}>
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
            <View style={[styles.BalanceDetails, { paddingBottom: 0 }]}>
              <View style={styles.TotalCashTextContainer}>
                <Text style={styles.TotalCashText}>KYC Status</Text>
              </View>
              <Text style={[styles.TotalCashBalanceText, styles.KYCTextColor]}>{kycStatus}</Text>
            </View>
          </View>
          {withdrawalCardView()}
        </View>
      </ScrollView>
    </View>
  )
})
