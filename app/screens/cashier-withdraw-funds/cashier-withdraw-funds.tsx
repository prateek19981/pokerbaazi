import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomButton, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { config } from '@config'

import { DIALOG_STATE } from '@constants'
import { TdsDialog } from './components/tds-dialog/tds-dialog'

import SummaryIcon from './assets/summary-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'
import CommissionIcon from '../cashier-main/assets/commission-icon.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { styles } from './cashier-withdraw-funds.styles'

const screenId = "Withdraw.main"

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { totalCashBal, withdrawableBalance, lockedAmount, isLockedAmountDetailsLoading, isWithdrawableBalanceLoading } = store.LockedAmountStore
  const { withdrawDone, isPostWithdrawAmountLoading, isWithdrawAmountLoading, isTDSDialogOpen, tdsStore, isFraud } = store.WithDrawStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog, otpError, isOtpRequesting } = store.OtpStore
  const { kycRemainingSteps, personalInformation, getProfileDetails, isLoadingProfileDetails } = store.UserStore
  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, fee = 0 } = tdsStore
  const { showDialog } = store.ToasterStore

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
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
    store.LockedAmountStore.getLockedAmountDetails(screenId)
    store.LockedAmountStore.getWithDrawableBalance(screenId)
    getProfileDetails(screenId, ['personal_info', 'account_detail'])
    return onBlur
  }, []))

  const onWithdraw = async () => {
    Keyboard.dismiss()
    await store.WithDrawStore.updateAmountToWithDraw(withdrawalAmount)
    await store.WithDrawStore.postWithdrawAmount(screenId)
  }

  const otpRequest = () => {
    const payload = { 'send_for': 'withdraw' }
    !sendingOTP && requestOtp(screenId, payload)
  }

  useEffect(() => {
    if (isOtpRequesting[screenId]) {
      otpRequest()
    }
    return onUnmount
  }, [isOtpRequesting[screenId]])

  const onWithdrawDone = () => {
    const task = InteractionManager.runAfterInteractions(() => {
      if (isFraud) {
        showDialog({
          id: screenId,
          status: DIALOG_STATE.REQUESTED,
          header: 'accountApi.fraudWithdrawHeader',
          message: 'accountApi.fraudWithdrawMessage',
          style: styles.SupportMailText
        })
      }
      setWithdrawalAmount('')
      navigation.navigate('CashierTransactions', { 'tab': 'Withdrawals' })
      store.WithDrawStore.toggleWithdrawDoneStatus(false)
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
    otp && store.WithDrawStore.withdrawMoney(screenId, otp)
  }

  const onTdsProceed = () => {
    store.WithDrawStore.toggleTDSDialog(false)
    otpRequest()
  }

  const goToTdsPolicy = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.TDS_POLICY, title: 'TDS policy' })
  }

  const onCommissionWithdraw = () => {
    navigation.navigate('CashierCommission')
  }

  const goToBalanceMechanics = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.BALANCE_MECHANICS, title: 'Balance Mechanics' })
  }

  const openLockedAmountModal = () => {
    showDialog({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.lockedAmountInfoHeader',
      message: 'accountApi.lockedAmountInfoMessage',
    })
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
          {onDetail && <CustomButton onPress={onDetail} label={'Details'} />}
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
          {(isPostWithdrawAmountLoading || sendingOTP || isWithdrawAmountLoading) && (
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
            enabled={isOTPDialogOpen[screenId]}
            phoneNo={String(personalInformation.mobile)}
            email={personalInformation.email}
            onOTPSubmit={onOTPSubmit}
            onResend={otpRequest}
            onClose={() => { toggleOTPDialog(screenId, false) }}
            isIncorrectOtp={otpError}
          />
        </>
      )}
      <TdsDialog
        show={isTDSDialogOpen}
        onClose={() => { store.WithDrawStore.toggleTDSDialog(false) }}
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
