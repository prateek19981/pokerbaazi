import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, InteractionManager, Keyboard, ScrollView, Text, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomButton, CustomImage, CustomTouchableOpacity, LinearProgress, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, Device, fixedToDecimal, images, trackCustomEventFirebase, TRACK_EVENTS, transformDateTime } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { DIALOG_STATE, GAME_LIST_TYPE } from '@constants'

import SummaryIcon from './assets/summary-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'
import SliderDragArrow from './assets/slider-drag-arrow.svg'
import CommissionIcon from '../cashier-main/assets/commission-icon.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { makeStyles } from './cashier-withdraw-funds.styles'
import { WithdrawBreakupModal } from './components/withdraw-breakup-modal'

const screenId = 'Withdraw.main'

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { fetchData = true } = props?.route?.params || {}
  const { totalBalance, withdrawableAmount, lockedAmount } = store.CashierStore
  const {
    withdrawDone,
    isPostWithdrawAmountLoading,
    isWithdrawAmountLoading,
    isTDSDialogOpen,
    tdsStore,
    isFraud,
    perTransactionAmountLimit,
    dailyTransactionAmountLimit,
    dailyTransactionAmountLimitUsed,
    withdrawLimits,
    withdrawProcessedBy,
    feePercentage,
    winBalance,
    tdsPercentage
  } = store.WithDrawStore
  const { isOTPDialogOpen, sendingOTP, otpError, isOtpRequesting } = store.OtpStore
  const { kycRemainingSteps, personalInformation } = store.UserStore
  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, fee = 0, amount = 0 } = tdsStore

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [isLoading, setLoading] = useState(true)
  const timeoutRef = useRef(null)

  const animatedValue = useRef(new Animated.Value(0)).current
  const showAlert = Number(withdrawalAmount) > Number(winBalance) && (Number(withdrawalAmount) <= Number(withdrawableAmount))
  const height = 70

  useFocusEffect(useCallback(() => {
    (async () => {
      if (fetchData) {
        setLoading(true)
        await store.UserStore.getCashierRelatedData()
        await store.CashierStore.getCashierData(true)
      }
      setLoading(false)
    })()
  }, []))

  useEffect(() => {
    (async () => {
      await store.WithDrawStore.getWithdrawLimits()
    })()
    return (
      clearTimeout(timeoutRef.current)
    )
  }, [])

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: showAlert ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false
    }).start()
  }, [showAlert])

  const withdrawAmount = async () => {
    await store.WithDrawStore.updateAmountToWithDraw(withdrawalAmount)
    await store.WithDrawStore.postWithdrawAmount(screenId)
  }

  const renderLimitItem = (item) => {
    return (
      <View style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnBoxView}>
          <Text style={styles.PopUpFirstColumnText}>{item.item.coinsGeneratedMin > 0 ? item.item.coinsGeneratedMin + '-' : 'Upto '}{item.item.coinsGeneratedMax}</Text>
        </View>
        <View style={styles.PopUpSecondColumn}>
          <Text style={styles.PopUpSecondColumnText}>{item.item.limit}</Text>
        </View>
      </View>
    )
  }
  const renderPopUpForDailyLimitExhaust = () => {
    return (
      <View style={styles.PopUpContent}>
        <CustomTouchableOpacity style={styles.PendingStatusContainer}>
          <View style={styles.PendingTextStatusContainer}>
            <Text style={styles.LeftTextStatus}>Pending</Text>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            <View style={styles.DashLine} />
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <Text style={styles.PopUpText1}>Daily Limit Exhausted</Text>
            <Text style={styles.PopUpText2}>You can withdraw up
              to {'\u20B9'}{convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)} instantly every
              day</Text>

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Coins Generated</Text>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Limit</Text>
                </View>
              </View>
              {withdrawLimits && (
                <FlatList data={withdrawLimits}
                  renderItem={renderLimitItem}
                  showsVerticalScrollIndicator={false}
                  accessible={false} />
              )}
            </View>
            <View style={styles.PopUpProcessingView}>
              <Text style={styles.ProcessingByText}>Processing By</Text>
              <Text style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll)}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
  const renderPopUpForTransactionLimitExceed = () => {
    return (
      <View style={styles.PopUpContent}>
        <CustomTouchableOpacity style={styles.PendingStatusContainer}>
          <View style={styles.PendingTextStatusContainer}>
            <Text style={styles.LeftTextStatus}>Pending</Text>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            <View style={styles.DashLine} />
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <Text style={styles.PopUpText1}>Transaction Limit Exceeded</Text>
            <Text style={styles.PopUpText2}>Withdrawals more
              than {'\u20B9'}{convertNumberToCommasKLC(perTransactionAmountLimit, false, true)} cannot be instant</Text>

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Coins Generated</Text>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Limit</Text>
                </View>
              </View>
              {withdrawLimits && (
                <FlatList data={withdrawLimits}
                  renderItem={renderLimitItem}
                  showsVerticalScrollIndicator={false}
                  accessible={false} />
              )}
            </View>
            <View style={styles.PopUpProcessingView}>
              <Text style={styles.ProcessingByText}>Processing By</Text>
              <Text style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll)}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  const onWithdraw = async () => {
    Keyboard.dismiss()
    if (withdrawalAmount !== "")
      trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_AMOUNT_ENTERED, store.AuthStore,
        {
          clicked_item_text: 'WITHDRAW',
          selected_amount: withdrawalAmount
        }
      )
    if (withdrawalAmount && kycRemainingSteps.kycRemainingStep) {
      store.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.kycPendingHeader',
        message: 'accountApi.kycPendingMessage',
        note: null,
        buttons: [
          {
            actionText: 'PROCEED',
            action: () => {
              trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
                {
                  clicked_item_text: 'PROCEED'
                }
              )
              navigation.navigate('DrawerKycWrapper')
            },
          },
          {
            actionText: 'CANCEL',
            action: () => { trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
              {
                clicked_item_text: 'CANCEL'
              }
            ) },
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ],
      })
      return
    }
    if (withdrawalAmount && Number(withdrawalAmount) > perTransactionAmountLimit) {
      store.ToasterStore.showDialogWithView({
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.dailyLimitExhaustHeading',
        style: styles.SupportMailText,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => { },
            style: { button: styles.LimitCancelKYCButton, text: styles.LimitCancelKYCText },
          },
          {
            actionText: 'PROCEED',
            action: () => { withdrawAmount() },
            style: { button: styles.LimitProceedKYCButton },
          },
        ],
        renderCustomView: renderPopUpForTransactionLimitExceed,
      })
      return
    }
    if (withdrawalAmount && dailyTransactionAmountLimitUsed + Number(withdrawalAmount) > dailyTransactionAmountLimit) {
      store.ToasterStore.showDialogWithView({
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.dailyLimitExhaustHeading',
        style: styles.SupportMailText,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => { },
            style: { button: styles.LimitCancelKYCButton, text: styles.LimitCancelKYCText },
          },
          {
            actionText: 'PROCEED',
            action: () => { withdrawAmount() },
            style: { button: styles.LimitProceedKYCButton },
          },
        ],
        renderCustomView: renderPopUpForDailyLimitExhaust,
      })
      return
    }
    withdrawAmount()
  }

  const otpRequest = () => {
    const payload = { 'send_for': 'withdraw' }
    !sendingOTP && store.OtpStore.requestOtp(screenId, payload)
  }

  useEffect(() => {
    if (isOtpRequesting[screenId]) {
      otpRequest()
    }
  }, [isOtpRequesting[screenId]])

  const onWithdrawDone = () => {
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_OTP_VERIFIED, store.AuthStore,
      {
        clicked_item_text: 'SUBMIT',
        selected_amount: withdrawalAmount
      }
    )
    const task = InteractionManager.runAfterInteractions(() => {
      if (isFraud) {
        store.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.REQUESTED,
          header: 'accountApi.fraudWithdrawHeader',
          message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
          style: styles.SupportMailText,
        })
      }
      timeoutRef.current = setTimeout(() => {
        setWithdrawalAmount('')
        navigation.navigate('CashierTransactions', { 'tab': 'Withdrawals' })
        store.WithDrawStore.toggleWithdrawDoneStatus(false)
      }, 1000)
    })
    return () => { task.cancel() }
  }

  useEffect(() => {
    if (withdrawDone) {
      onWithdrawDone()
    }
  }, [withdrawDone])

  const onOTPSubmit = (otp) => {
    otp && store.WithDrawStore.withdrawMoney(screenId, otp, false, false)
  }

  const onTdsProceed = () => {
    store.WithDrawStore.toggleTDSDialog(false)
    otpRequest()
  }

  const goToTdsPolicy = () => {
    navigation.navigate('BrowserView', { uri: config.TDS_POLICY, title: 'TDS policy' })
  }

  const onCommissionWithdraw = () => {
    navigation.navigate('CashierCommission')
  }

  const goToBalanceMechanics = () => {
    navigation.navigate('BrowserView', {
      uri: config.BALANCE_MECHANICS,
      title: 'Balance Mechanics',
      showHeader: false,
    })
  }

  const openLockedAmountModal = () => {
    store.ToasterStore.showDialog({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.lockedAmountInfoHeader',
      message: 'accountApi.lockedAmountInfoMessage',
    })
  }

  const withdrawalCardView = () => {
    return (
      <CardView isTouchable={true}
        style={styles.SmallCardView}
        onPress={() => navigation.navigate('CashierTransactions', { 'tab': 'Withdrawals' })}>
        <View style={styles.WithdrawalCard}>
          <View style={styles.CenteredRow}>
            <SummaryIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Withdrawal Summary</Text>
              <Text style={styles.OtherGreySubText}>View your withdrawal transactions</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const handleRemoveFeePress = useRef(() => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'CashierWithdrawFunds' })
  }).current

  const tab = (params) => {
    const {
      onPress = () => {},
      title = '',
      description = '',
      Icon,
      key = +new Date(),
    } = params || {}
    return (
      <CardView key={key} isTouchable={true} style={styles.SmallCardView} onPress={onPress}>
        <View style={styles.Wrapper}>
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
        <View style={styles.Wrapper}>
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
      <View key={key} style={styles.BalanceDetailsItem}>
        <View style={styles.TotalCashTextContainer}>
          <CustomTouchableOpacity style={styles.InfoContainer} onPress={onInfo} disabled={!onInfo}>
            <Text style={styles.TotalCashText}>{title}</Text>
            {onInfo && <Icon name={'info-icon-cashier'} color={colors.palette.greyA2} size={14} />}
          </CustomTouchableOpacity>
          {onDetail && <CustomButton onPress={onDetail} title={'Details'} />}
        </View>
        <Text style={styles.TotalCashBalanceText}>₹{convertNumberToCommasKLC(value, false, true)}</Text>
      </View>
    )
  }

  const WithdrawFeeAlert = () => (
    <View style={styles.FeeAlertContainer}>
      <View style={styles.AlertContainer}>
        <CustomImage source={images['image_info']} tintColor={isDark ? colors.palette.black00 : colors.palette.white} style={styles.AlertImage} />
        <Text style={styles.AlertText}>{`${feePercentage}% Withdrawal fee applicable`}</Text>
      </View>
      <View style={styles.RemoveFeeContainer}>
        <View>
          <Text style={styles.RemoveFeeText}>{translate("accountApi.cashierWithdrawRemoveFeeText")}</Text>
          <Text style={styles.RemoveFeeSubText}>{translate("accountApi.cashierWithdrawRemoveFeeSubText")}</Text>
        </View>
        <CustomTouchableOpacity onPress={handleRemoveFeePress}>
          <CustomImage source={images['arrow_right_circle']} tintColor={isDark ? colors.palette.whiteEA : colors.palette.black} style={styles.RightArrowIcon} />
        </CustomTouchableOpacity>
      </View>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Withdraw'} />
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          {(isPostWithdrawAmountLoading || sendingOTP || isWithdrawAmountLoading) && (
            <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
          )}
          <ScrollView style={styles.Container} keyboardShouldPersistTaps={'handled'}>
            <View style={styles.ContentContainer}>
              <View style={styles.WithdrawalAvailableBalance}>
                <Text style={styles.WithdrawalAvailableBalanceText1}>Withdrawable Balance</Text>
                <Text style={styles.WithdrawalAvailableBalanceText2}>₹{convertNumberToCommasKLC(withdrawableAmount, false, true)}</Text>
              </View>
              <CardView style={styles.WithdrawContainer}>
                <BetterInput
                  placeholder={'Amount'}
                  descriptiveText={' '}
                  maxLength={Math.max(String(withdrawableAmount || '').length, 6)}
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
                <Animated.View style={{ height: animatedValue, opacity: animatedValue }}>
                  <WithdrawFeeAlert />
                </Animated.View>
                <Animated.View style={{ marginTop: Animated.multiply(animatedValue, height) }}>
                  <CustomTouchableOpacity style={styles.WithdrawalButton} onPress={onWithdraw} >
                    <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
                  </CustomTouchableOpacity>
                </Animated.View>
              </CardView>
              <CardView style={styles.WithdrawLimitContainer}>
                <View style={styles.WithdrawLimitHeaderView}>
                  <Text style={styles.WithdrawLimitHeadingText}>Per Transaction Limit</Text>
                  <Text style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(perTransactionAmountLimit, false, true)}</Text>
                </View>
                <View style={styles.WithdrawLimitSlider}>
                  <LinearProgress
                    width={Device.screenWidth - 50}
                    progress={0}
                    startColor={colors.palette.green0F}
                    endColor={colors.palette.greyEB}
                    limit={0}
                  />
                  <SliderDragArrow />
                </View>
                <View style={styles.WithdrawLimitDivider} />
                <View style={styles.WithdrawLimitHeaderView}>
                  <Text style={styles.WithdrawLimitHeadingText}>Daily Limit</Text>
                  <Text style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)}</Text>
                </View>
                <View style={styles.WithdrawLimitSlider}>
                  <LinearProgress
                    width={Device.screenWidth - 50}
                    progress={(dailyTransactionAmountLimitUsed === 0) ? dailyTransactionAmountLimitUsed : (dailyTransactionAmountLimitUsed / dailyTransactionAmountLimit)}
                    startColor={colors.palette.green0F}
                    endColor={colors.palette.greyEB}
                    limit={dailyTransactionAmountLimitUsed}
                  />
                  <SliderDragArrow />
                </View>
              </CardView>
              <CardView style={styles.WithdrawContainer}>
                {infoItem('totalCash', 'Total Cash Balance', totalBalance)}
                {infoItem('withdrawBalance', 'Withdrawable Balance', withdrawableAmount, () => { navigation.navigate('CashierBalanceDetails') })}
                {infoItem('lockedBalance', 'Locked Balance', lockedAmount, () => { navigation.navigate('LockedAmountDetail') }, openLockedAmountModal)}
                <View style={styles.BalanceDetails}>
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
                key: 'Commission',
              })}
              {withdrawalCardView()}
              {tab({
                onPress: goToTdsPolicy,
                title: 'TDS Policy',
                description: 'View our TDS policy',
                Icon: TDSIcon,
                key: 'tds_policy',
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
            onClose={() => store.OtpStore.toggleOTPDialog(screenId, false) }
            isIncorrectOtp={otpError}
          />
        </>
      )}

      {
        isTDSDialogOpen
          ? (
            <WithdrawBreakupModal
              isVisible={isTDSDialogOpen}
              setIsVisible={(status: boolean) => { store.WithDrawStore.toggleTDSDialog(status) }}
              data={[
                { info: 'Amount Eligible Without Tax', value: addCommasToNumber(fixedToDecimal(nonTaxableAmount, 2, true, true)) },
                { info: 'Taxable Amount', value: addCommasToNumber(fixedToDecimal(taxableAmount, 2, true, true)) },
                { info: `Fee Deductions @${feePercentage}%`, value: addCommasToNumber(fixedToDecimal(fee, 2, true, true)) },
                { info: `TDS on winnings @${tdsPercentage || 30}%`, value: addCommasToNumber(fixedToDecimal(tds, 2, true, true)) },
              ]}
              onConfirm={onTdsProceed}
              netPayAmount={addCommasToNumber(amount)}
              withdrawalAmount={parseInt(withdrawalAmount)}
            />
            ) : null
      }
    </View>
  )
})
