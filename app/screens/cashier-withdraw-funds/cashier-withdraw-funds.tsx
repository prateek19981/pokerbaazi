import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-withdraw-funds.styles'
import SummaryIcon from './assets/summary-icon.svg'
import AccountIcon from './assets/account-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { CardView, BetterInput, OtpModal, InfoButton, useToaster } from '../../components'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Icon, colors } from '@theme'
import { useStores } from '@models'
import { convertNumberToCommasKLC, validate } from '@utils'

const withDrawableConstraints = {
  withdrawalAmount: {
    presence: true,
    length: {
      minimum: 1,
      message: '^Invalid amount',
    },
  },
}
const ScreenID = "Withdraw.main"

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer(props => {
  const { bankAccountDetails = 'ICICI Bank - 1650393220293' } = props
  const rootStore = useStores()
  const {
    getLockedAmountDetails,
    getWithDrawableBalance,
    deposit,
    totalCashBal,
    realCashBonus,
    withdrawableBalance,
    depositAmount,
    winnings,
    lockedAmount
  } = rootStore.LockedAmountStore
  const { postWithdrawAmount, updateAmountToWithDraw, isOTPDialogOpen, requestOtp, withdrawMoney, sendingOTP, toggleOTPDialog } = rootStore.WithDrawStore
  const { getKycRemainingSteps, kycRemainingStep, personalInformation, getProfileDetails } = rootStore.UserStore
  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [errorMsgForWithdrawalAmount, setErrorMsgForWithdrawalAmount] = useState('')
  const navigation = useNavigation()

  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      getKycRemainingSteps(ScreenID)
      getLockedAmountDetails(ScreenID)
      getWithDrawableBalance(ScreenID)
      getProfileDetails(ScreenID, ['personal_info'])
    })
    return () => task.cancel()
  }, [])

  const onWithdraw = async () => {
    await updateAmountToWithDraw(withdrawalAmount)
    await postWithdrawAmount(ScreenID)
  }

  const otpRequest = () => {
    !sendingOTP && requestOtp(ScreenID)
  }

  useEffect(() => {
    if (isOTPDialogOpen) {
      otpRequest()
    }
  }, [isOTPDialogOpen])

  const onOTPSubmit = (otp) => {
    toggleOTPDialog(false)
    otp && withdrawMoney(ScreenID, otp)
  }

  const withdrawalCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigation.navigate('CashierTransactions')}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <SummaryIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Withdrawal Summary</Text>
              <Text style={styles.OtherGreySubText}>View your withdrawal transactions</Text>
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {}}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AccountIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>{bankAccountDetails}</Text>
              <Text style={styles.OtherGreySubText}>Change Bank Account</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const tdsCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {}}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TDSIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>TDS Policy</Text>
              <Text style={styles.OtherGreySubText}>Set your deposit limits</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const balanceMechanicsCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {}}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <BalanceMechanics style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Balance Mechanics</Text>
              <Text style={styles.OtherGreySubText}>Click to check how your balance is used</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const infoItem = (title: string, value: any, onDetail?: any) => {
    return (
      <View style={styles.BalanceDetails}>
        <View style={styles.TotalCashTextContainer}>
          <View style={styles.InfoContainer}>
            <Text style={styles.TotalCashText}>{title}</Text>
            <Icon name={'info-icon-cashier'} color={colors.palette.greyA2} size={14}/>
          </View>
          {onDetail && <InfoButton onPress={onDetail} label={'Details'} />}
        </View>
        <Text style={styles.TotalCashBalanceText}>₹{convertNumberToCommasKLC(value, false, true)}</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Withdraw'}/>
      <ScrollView style={styles.Container} keyboardShouldPersistTaps={'handled'}>
        <View style={styles.ContentContainer}>
          <View style={styles.WithdrawalAvailableBalance}>
            <Text style={styles.WithdrawalAvailableBalanceText1}>Withdrawable Balance</Text>
            <Text style={styles.WithdrawalAvailableBalanceText2}>₹{convertNumberToCommasKLC(withdrawableBalance, false, true)}</Text>
          </View>
          <CardView style={styles.WithdrawContainer}>
            <BetterInput
              placeholder={'Amount'}
              descriptiveText={' '}
              maxLength={5}
              returnKeyType={'done'}
              keyboardType={'number-pad'}
              style={styles.WithdrawInput}
              value={withdrawalAmount}
              onChangeText={text => {
                if (/^\d*$/.test(text)) {
                  setWithdrawalAmount(text)
                }
              }}
              onSubmitEditing={() => {
                Keyboard.dismiss()
              }}
              autoFocus={false}
            />
            <TouchableOpacity onPress={onWithdraw} style={styles.WithdrawalButton}>
              <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </CardView>
          <CardView style={[styles.WithdrawContainer, { marginBottom: 16 }]}>
            {infoItem('Total Cash Balance', totalCashBal)}
            {infoItem('Withdrawable Balance', withdrawableBalance, () => { navigation.navigate('CashierBalanceDetails') })}
            {infoItem('Locked Balance', lockedAmount, () => { navigation.navigate('LockedAmountDetail') })}
            <View style={[styles.BalanceDetails, { paddingBottom: 0 }]}>
              <View style={styles.TotalCashTextContainer}>
                <Text style={styles.TotalCashText}>KYC Status</Text>
              </View>
              <Text style={[styles.TotalCashBalanceText, styles.KYCTextColor]}>{!kycRemainingStep ? 'Approved' : 'Pending'}</Text>
            </View>
          </CardView>
          {withdrawalCardView()}
          {accountCardView()}
          {tdsCardView()}
          {balanceMechanicsCardView()}
        </View>
      </ScrollView>
      <OtpModal enabled={isOTPDialogOpen} phoneNo={personalInformation.mobile} email={personalInformation.email} onOTPSubmit={onOTPSubmit} onResend={otpRequest}/>
    </View>
  )
})
