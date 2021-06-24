import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import { styles } from './cashier-withdraw-funds.styles'
import SummaryIcon from './assets/summary-icon.svg'
import AccountIcon from './assets/account-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'
import CommissionIcon from '../cashier-main/assets/commission-icon.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { BetterInput, CardView, InfoButton, LoadProgress, OtpModal } from '../../components'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { addCommasToNumber, convertNumberToCommasKLC } from '@utils'
import { URL } from '../static-screen-urls'
import { DialogStateEnum } from '../../models/constants'
import { TdsDialog } from './components/tds-dialog/tds-dialog'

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
    lockedAmount,
    isLockedAmountDetailsLoading,
    isWithdrawableBalanceLoading
  } = rootStore.LockedAmountStore
  const {
    postWithdrawAmount,
    updateAmountToWithDraw,
    withdrawMoney,
    showDialog,
    withdrawDone,
    toggleWithdrawDoneStatus,
    isPostWithdrawAmoutLoading,
    isWithdrawAmoutLoading,
    isTDSDialogOpen,
    toggleTDSDialog,
    tdsStore,
    isFraud
  } = rootStore.WithDrawStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog, otpError, isOtpRequesting } = rootStore.OtpStore
  const {
    kycRemainingSteps,
    personalInformation,
    getProfileDetails,
    account,
    isLoadingProfileDetails
  } = rootStore.UserStore
  const {
    tdsRequired = false,
    amount = 0,
    taxableAmount = 0,
    nonTaxableAmount = 0,
    tds = 0,
    fee = 0,
  } = tdsStore
  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [errorMsgForWithdrawalAmount, setErrorMsgForWithdrawalAmount] = useState('')
  const navigation = useNavigation()
  const [isLoading, setLoading] = useState(true)
  const timer = useRef(null)
  const nextApiWait = useRef(null)

  const onBlur = useCallback(() => {
    timer.current = setTimeout(() => {
      setLoading(true)
    }, 500)
  }, [])

  const onUnmount = useCallback(() => {
    timer.current && clearTimeout(timer.current)
  }, [])

  useFocusEffect(useCallback(() => {
    getLockedAmountDetails(ScreenID)
    getWithDrawableBalance(ScreenID)
    getProfileDetails(ScreenID, ['personal_info', 'account_detail'])
    return onBlur
  }, []))

  const onWithdraw = async () => {
    Keyboard.dismiss()
    await updateAmountToWithDraw(withdrawalAmount)
    await postWithdrawAmount(ScreenID)
  }

  const otpRequest = () => {
    const payload = { 'send_for': 'withdraw' }
    !sendingOTP && requestOtp(ScreenID, payload)
  }

  useEffect(() => {
    if (isOtpRequesting[ScreenID]) {
      otpRequest()
    }
    return onUnmount
  }, [isOtpRequesting[ScreenID]])

  const onWithdrawDone = () => {
    const task = InteractionManager.runAfterInteractions(() => {
      if (isFraud) {
        showDialog(
          ScreenID,
          DialogStateEnum.REQUESTED,
          'accountApi.fraudWithdrawHeader',
          'accountApi.fraudWithdrawMessage',
          null,
          null,
          styles.SupportMailText
        )
      }
      setWithdrawalAmount('')
      navigation.navigate('CashierTransactions', { 'tab': 'Withdrawals' })
      toggleWithdrawDoneStatus(false)
    })
    return () => { task.cancel() }
  }

  useEffect(() => {
    if (withdrawDone) {
      onWithdrawDone()
    }
  }, [withdrawDone])

  useEffect(() => {
    if (!isLockedAmountDetailsLoading && !isWithdrawableBalanceLoading && !isLoadingProfileDetails) {
      nextApiWait.current = setTimeout(() => {
        setLoading(false)
      }, 250)
    } else if (nextApiWait.current) {
      clearInterval(nextApiWait.current)
    }
  }, [isLockedAmountDetailsLoading, isWithdrawableBalanceLoading, isLoadingProfileDetails])

  const onOTPSubmit = (otp) => {
    otp && withdrawMoney(ScreenID, otp)
  }

  const onTdsProceed = () => {
    toggleTDSDialog(false)
    otpRequest()
  }

  const goToTdsPolicy = () => {
    navigation.navigate('BrowserView', { uri: URL.TDS_POLICY, title: 'TDS policy' })
  }

  const onCommissionWithdraw = () => {
    navigation.navigate('CashierCommission')
  }

  const goToBalanceMechanics = () => {
    navigation.navigate('BrowserView', { uri: URL.BALANCE_MECHANICS, title: 'Balance Mechanics' })
  }

  const openLockedAmountModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.lockedAmountInfoHeader',
      'accountApi.lockedAmountInfoMessage',
      // 'accountApi.lockedAmountInfoNote'
    )
  }

  const withdrawalCardView = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigation.navigate('CashierTransactions', { 'tab': 'Withdrawals' })}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={styles.CenteredRow}>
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => { navigation.navigate('CashierVerifyAccount') }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={styles.CenteredRow}>
            <AccountIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>{`${account.bankName} - ${account.accountNumber}`}</Text>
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToTdsPolicy}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={styles.CenteredRow}>
            <TDSIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>TDS Policy</Text>
              <Text style={styles.OtherGreySubText}>View our TDS policy</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const tab = (params) => {
    const {
      onPress = () => {},
      title = '',
      description = '',
      Icon,
      key = +new Date()
    } = params || {}
    return (
      <CardView key={key} isTouchable={true} style={styles.SmallCardView} onPress={onPress}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={styles.CenteredRow}>
            <Icon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>{title}</Text>
              <Text style={styles.OtherGreySubText}>{description}</Text>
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToBalanceMechanics}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={styles.CenteredRow}>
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

  const infoItem = (key: any, title: string, value: any, onDetail?: () => void, onInfo?: () => void) => {
    return (
      <View key={key} style={styles.BalanceDetails}>
        <View style={styles.TotalCashTextContainer}>
          <TouchableOpacity activeOpacity={onInfo ? 0.4 : 1} onPress={onInfo} style={styles.InfoContainer}>
            <Text style={styles.TotalCashText}>{title}</Text>
            {onInfo && <Icon name={'info-icon-cashier'} color={colors.palette.greyA2} size={14} />}
          </TouchableOpacity>
          {onDetail && <InfoButton onPress={onDetail} label={'Details'} />}
        </View>
        <Text style={styles.TotalCashBalanceText}>₹{convertNumberToCommasKLC(value, false, true)}</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Withdraw'}/>
      {isLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          {(isPostWithdrawAmoutLoading || sendingOTP || isWithdrawAmoutLoading) && (
            <View style={styles.AbsoluteCenter}>
              <LoadProgress visible={true}/>
            </View>
          )}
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
                  maxLength={Math.max(withdrawableBalance.length, 6)}
                  returnKeyType={'done'}
                  keyboardType={'number-pad'}
                  style={styles.WithdrawInput}
                  placeholderStyle={styles.PlaceholderText}
                  containerStyle={styles.BetterInputContainer}
                  value={withdrawalAmount.replace(/\s/g, '')}
                  placeholderY={22}
                  isUnderline={false}
                  leftIcon={<Text style={styles.RupeePrefixStaticText}>{'\u20B9'}</Text>}
                  onChangeText={text => {
                    if (/^\d*$/.test(text)) {
                      setWithdrawalAmount(text)
                    }
                  }}
                  setValue={setWithdrawalAmount}
                  onSubmitEditing={() => {
                    Keyboard.dismiss()
                  }}
                  autoFocus={false}
                />
                <View style={styles.SeparatorView} />
                <TouchableOpacity onPress={onWithdraw} style={styles.WithdrawalButton}>
                  <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
                </TouchableOpacity>
              </CardView>
              <CardView style={[styles.WithdrawContainer, { marginBottom: 16 }]}>
                {infoItem('totalCash', 'Total Cash Balance', totalCashBal)}
                {infoItem('withdrawBalance', 'Withdrawable Balance', withdrawableBalance, () => { navigation.navigate('CashierBalanceDetails') })}
                {infoItem('lockedBalance', 'Locked Balance', lockedAmount, () => { navigation.navigate('LockedAmountDetail') }, openLockedAmountModal)}
                <View style={[styles.BalanceDetails, { paddingBottom: 0 }]}>
                  <View style={styles.TotalCashTextContainer}>
                    <Text style={styles.TotalCashText}>KYC Status</Text>
                  </View>
                  <Text style={[styles.TotalCashBalanceText, !kycRemainingSteps.kycRemainingStep ? styles.KYCTextGreenColor : styles.KYCTextRedColor]}>{!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}</Text>
                </View>
              </CardView>
              {tab({
                onPress: onCommissionWithdraw,
                title: 'Transfer/Withdraw Commission',
                description: 'Transfer to real money or withdraw to bank account',
                Icon: CommissionIcon,
                key: 'Commission'
              })}
              {withdrawalCardView()}
              {tab({
                onPress: goToTdsPolicy,
                title: 'TDS Policy',
                description: 'View our TDS policy',
                Icon: TDSIcon,
                key: 'tds_policy'
              })}
              {balanceMechanicsCardView()}
            </View>
          </ScrollView>
          <OtpModal
            enabled={isOTPDialogOpen[ScreenID]}
            phoneNo={String(personalInformation.mobile)}
            email={personalInformation.email}
            onOTPSubmit={onOTPSubmit}
            onResend={otpRequest}
            onClose={() => { toggleOTPDialog(ScreenID, false) }}
            isIncorrectOtp={otpError}
          />
        </>
      )}
      <TdsDialog
        show={isTDSDialogOpen}
        onClose={() => { toggleTDSDialog(false) }}
        header={'TDS Alert!'}
        data={[
          { info: 'Total Withdrawal', value: addCommasToNumber(+withdrawalAmount) },
          { info: 'Amount Eligible Without Tax', value: addCommasToNumber(nonTaxableAmount) },
          { info: 'Taxable Amount', value: addCommasToNumber(taxableAmount) },
          { info: 'Fee', value: addCommasToNumber(fee) },
          { info: 'TDS - TDS applicable on winnings', value: addCommasToNumber(tds) },
          { info: '', value: taxableAmount > 0 ? `(30% of ${addCommasToNumber(taxableAmount)})` : '' }
        ]}
        buttons={[{ actionText: 'PROCEED', action: onTdsProceed, style: { button: {}, text: {} } }]}
      />
    </View>
  )
})
