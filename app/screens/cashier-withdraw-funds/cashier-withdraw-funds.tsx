import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, InteractionManager, Keyboard, ScrollView, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, Icon, LinearProgress, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, Device, fixedToDecimal, images, trackCustomEventFirebase, trackEventCleverTap, TRACK_EVENTS, transformDateTime, convertNumberToString } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { DIALOG_STATE, GAME_LIST_TYPE, SNACKBAR_STATUS } from '@constants'

import SummaryIcon from './assets/summary-icon.svg'
import InstantWithdrawIcon from './assets/instant-withdraw-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import BalanceMechanics from './assets/balance-mechanics-icon.svg'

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
    tdsDetails,
    isFraud,
    perTransactionAmountLimit,
    dailyTransactionAmountLimit,
    dailyTransactionAmountLimitUsed,
    withdrawLimits,
    withdrawProcessedBy,
    feePercentage,
    winBalance,
    tdsPercentage,
    instantWithdrawalAvailableCount,
    instantWithdrawalMaxCount,
    minimumWithdrawLimit
  } = store.WithDrawStore
  const { isOTPDialogOpen, sendingOTP, otpError, isOtpRequesting } = store.OtpStore
  const { kycRemainingSteps, personalInformation } = store.UserStore
  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, fee = 0, amount = 0, feeApplicableAmount = 0 } = tdsDetails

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
    await store.WithDrawStore.postWithdrawAmount(withdrawalAmount, withdrawableAmount)
  }

  const renderLimitItem = (item) => {
    if (item.item.coinsGeneratedMin > 1000000) {
      return null
    }
    const min = item.item.coinsGeneratedMin > 0 ? convertNumberToCommasKLC(item.item.coinsGeneratedMin) : ""
    const max = item.item.coinsGeneratedMin < 1000000 ? addCommasToNumber(item.item.coinsGeneratedMax) : ""
    const separator = item.item.coinsGeneratedMin === 0 ? "Upto " : item.item.coinsGeneratedMax > 1000000 ? " & Above" : " - "
    return (
      <View style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnBoxView}>
          <CustomText style={styles.PopUpFirstColumnText}>{min}{separator}{max}</CustomText>
        </View>
        <View style={styles.PopUpSecondColumn}>
          <CustomText style={styles.PopUpSecondColumnText}>{item.item.limit}</CustomText>
        </View>
      </View>
    )
  }
  const renderPopUpForDailyLimitExhaust = () => {
    return (
      <View style={styles.PopUpContent}>
        <CustomTouchableOpacity style={styles.PendingStatusContainer}>
          <View style={styles.PendingTextStatusContainer}>
            <CustomText style={styles.LeftTextStatus}>Pending</CustomText>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            {instantWithdrawalMaxCount > 0 ? <View style={styles.DashLine3} />
              : <View style={styles.DashLine} />}
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <CustomText style={styles.PopUpText1}>Daily Limit Exhausted</CustomText>
            <CustomText style={styles.PopUpText2}>You can withdraw up
              to {'\u20B9'}{convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)} instantly every
              day</CustomText>
            {instantWithdrawalMaxCount > 0 &&
              <CustomText style={styles.PopUpText3}>{translate("accountApi.instantWithdrawalNote").replace("__COUNT__", convertNumberToString(instantWithdrawalMaxCount))}
              </CustomText>
            }

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Coins Generated</CustomText>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Limit</CustomText>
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
              <CustomText style={styles.ProcessingByText}>Processing By</CustomText>
              <CustomText style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll)}</CustomText>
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
            <CustomText style={styles.LeftTextStatus}>Pending</CustomText>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            {instantWithdrawalMaxCount > 0 ? <View style={styles.DashLine3} />
              : <View style={styles.DashLine} />}
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <CustomText style={styles.PopUpText1}>Transaction Limit Exceeded</CustomText>
            <CustomText style={styles.PopUpText2}>Withdrawals more
              than {'\u20B9'}{convertNumberToCommasKLC(perTransactionAmountLimit, false, true)} cannot be instant</CustomText>

            {instantWithdrawalMaxCount > 0 &&
              <CustomText style={styles.PopUpText3}>{translate("accountApi.instantWithdrawalNote").replace("__COUNT__", instantWithdrawalMaxCount)}
              </CustomText>
            }

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Coins Generated</CustomText>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Limit</CustomText>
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
              <CustomText style={styles.ProcessingByText}>Processing By</CustomText>
              <CustomText style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll)}</CustomText>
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
              trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
                {
                  clicked_item_text: 'PROCEED'
                }
              )
              navigation.navigate('DrawerKycWrapper')
            },
          },
          {
            actionText: 'CANCEL',
            action: () => { trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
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
    const intAmount = Number(withdrawalAmount)
    if (intAmount < minimumWithdrawLimit) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.postWithdrawAmountInsufficientAmount',
        dynamicValues: { '__AMOUNT__': minimumWithdrawLimit }
      })
      return
    } else if (intAmount > withdrawableAmount) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.postWithdrawAmountInsufficient',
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
    if (withdrawalAmount && (dailyTransactionAmountLimitUsed + Number(withdrawalAmount) > dailyTransactionAmountLimit || (!instantWithdrawalAvailableCount && instantWithdrawalAvailableCount < instantWithdrawalMaxCount))) {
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
          header: translate('accountApi.fraudWithdrawHeader'),
          message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
          style: styles.SupportMailText,
        }, { translate: false })
      }
      timeoutRef.current = setTimeout(() => {
        setWithdrawalAmount('')
        navigation.navigate('CashierWithdrawLoading')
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
              <CustomText style={styles.OtherGreyStaticText}>Withdrawal Summary</CustomText>
              <CustomText style={styles.OtherGreySubText}>View your withdrawal transactions</CustomText>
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
              <CustomText style={styles.OtherGreyStaticText}>{title}</CustomText>
              <CustomText style={styles.OtherGreySubText}>{description}</CustomText>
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
              <CustomText style={styles.OtherGreyStaticText}>Balance Mechanics</CustomText>
              <CustomText style={styles.OtherGreySubText}>Click to check how your balance is used</CustomText>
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
            <CustomText style={styles.TotalCashText}>{title}</CustomText>
            {onInfo && <Icon name={'info-icon-cashier'} color={colors.palette.greyA2} size={14} />}
          </CustomTouchableOpacity>
          {onDetail && <CustomButton onPress={onDetail} title={'Details'} containerStyle={styles.DetailButton}/>}
        </View>
        <CustomText style={styles.TotalCashBalanceText}>₹{convertNumberToCommasKLC(value, false, true)}</CustomText>
      </View>
    )
  }

  const WithdrawFeeAlert = () => (
    <View style={styles.FeeAlertContainer}>
      <View style={styles.AlertContainer}>
        <CustomImage source={images['image_info']} tintColor={isDark ? colors.palette.red : colors.palette.red} style={styles.AlertImage} />
        <CustomText style={styles.AlertText}>{`${feePercentage}% Withdrawal fee applicable`}</CustomText>
      </View>
      <View style={styles.RemoveFeeContainer}>
        <View>
          <CustomText style={styles.RemoveFeeText}>{translate("accountApi.cashierWithdrawRemoveFeeText")}</CustomText>
          <CustomText style={styles.RemoveFeeSubText}>{translate("accountApi.cashierWithdrawRemoveFeeSubText")}</CustomText>
        </View>
        <CustomTouchableOpacity onPress={handleRemoveFeePress}>
          <CustomImage source={images['arrow_right_circle']} tintColor={isDark ? colors.palette.whiteEA : colors.palette.black} style={styles.RightArrowIcon} />
        </CustomTouchableOpacity>
      </View>
    </View>
  )

  const getPerTransactionAmountLimitUsed = () => {
    const perTransactionAmountLimitUsed = perTransactionAmountLimit - (dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed)
    return perTransactionAmountLimitUsed > 0 ? perTransactionAmountLimitUsed : 0
  }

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
              {instantWithdrawalAvailableCount > 0 ? <CardView style={styles.InstantWithdrawAvailable}>
                <InstantWithdrawIcon/>
                <CustomText style={styles.InstantWithdrawAvailableText}>{translate("accountApi.instantWithdrawAvailableMessage").replace("__COUNT__", instantWithdrawalAvailableCount).replace("__WITHDRAWAL__", instantWithdrawalAvailableCount > 1 ? 'withdrawals' : 'withdrawal')}</CustomText>
              </CardView>
                : <View style={styles.EmptyView} />
              }
            <View style={styles.ContentContainer}>
              <View style={styles.WithdrawalAvailableBalance}>
                <CustomText style={styles.WithdrawalAvailableBalanceText1}>Withdrawable Balance</CustomText>
                <CustomText style={styles.WithdrawalAvailableBalanceText2}>₹{convertNumberToCommasKLC(withdrawableAmount, false, true)}</CustomText>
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
                  leftIcon={<CustomText style={styles.RupeePrefixStaticText}>{'\u20B9'}</CustomText>}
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
                    <CustomText style={styles.WithdrawalButtonText}>WITHDRAW</CustomText>
                  </CustomTouchableOpacity>
                </Animated.View>
              </CardView>
              <CardView style={styles.WithdrawLimitContainer}>
                <View style={styles.WithdrawLimitHeaderView}>
                  <CustomText style={styles.WithdrawLimitHeadingText}>Per Transaction Instant Withdrawal Limit</CustomText>
                  <CustomText style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(perTransactionAmountLimit, false, true)}</CustomText>
                </View>
                <View style={styles.WithdrawLimitSlider}>
                  <LinearProgress
                    width={Device.screenWidth - 60}
                    progress={getPerTransactionAmountLimitUsed() === 0 ? 0 : getPerTransactionAmountLimitUsed() / perTransactionAmountLimit}
                    startColor={colors.palette.green0F}
                    endColor={colors.palette.greyEB}
                    limit={getPerTransactionAmountLimitUsed()}
                  />
                </View>
                <View style={styles.WithdrawLimitDivider} />
                <View style={styles.WithdrawLimitHeaderView}>
                  <CustomText style={styles.WithdrawLimitHeadingText}>Daily Instant Withdrawal Limit</CustomText>
                  <CustomText style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)}</CustomText>
                </View>
                <View style={styles.WithdrawLimitSlider}>
                  <LinearProgress
                    width={Device.screenWidth - 60}
                    progress={(dailyTransactionAmountLimitUsed === 0) ? dailyTransactionAmountLimitUsed : (dailyTransactionAmountLimitUsed / dailyTransactionAmountLimit)}
                    startColor={colors.palette.green0F}
                    endColor={colors.palette.greyEB}
                    limit={dailyTransactionAmountLimitUsed}
                  />
                </View>
              </CardView>
              <CardView style={styles.WithdrawContainer}>
                {infoItem('totalCash', 'Total Cash Balance', totalBalance)}
                {infoItem('withdrawBalance', 'Withdrawable Balance', withdrawableAmount, () => { navigation.navigate('CashierBalanceDetails') })}
                {infoItem('lockedBalance', 'Locked Balance', lockedAmount, () => { navigation.navigate('LockedAmountDetail') }, openLockedAmountModal)}
                <View style={styles.BalanceDetails}>
                  <View style={styles.TotalCashTextContainer}>
                    <CustomText style={styles.TotalCashText}>KYC Status</CustomText>
                  </View>
                  <CustomText style={[styles.TotalCashBalanceText, !kycRemainingSteps.kycRemainingStep ? styles.KYCTextGreenColor : styles.KYCTextRedColor]}>{!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}</CustomText>
                </View>
              </CardView>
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
                {
                  info: 'Amount Eligible Without Tax',
                  value: addCommasToNumber(fixedToDecimal(nonTaxableAmount, 2, true, true)),
                },
                {
                  info: 'Taxable Amount',
                  value: addCommasToNumber(fixedToDecimal(taxableAmount, 2, true, true)),
                },
                {
                  info: 'Deposit Balance',
                  value: addCommasToNumber(fixedToDecimal(feeApplicableAmount, 2, true, true)),
                  description: 'Balance on which fee is being levied',
                },
                {
                  info: `Fee Deductions @${feePercentage}%`,
                  value: addCommasToNumber(fixedToDecimal(fee, 2, true, true)),
                  note: `Unwagered deposit amounts will be subject to a ${feePercentage}% fee`,
                },
                {
                  info: `TDS on winnings @${tdsPercentage || 30}%`,
                  value: addCommasToNumber(fixedToDecimal(tds, 2, true, true)),
                },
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
