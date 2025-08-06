import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager, Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { getImage, SVGS } from '@assets'
import { CustomImage, CustomScrollView, CustomTouchableOpacity, CustomView, LoadProgress, ScreenHeader, AicWithdrawCount, AicRenewComponent, AICWithdrawCountModal } from '@components'
import {
  addCommasToNumber,
  convertNumberToCommasKLC,
  debounce,
  fixedToDecimal,
  getDifferenceInDays,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { ACCOUNT_STATUS, DIALOG_STATE, TransactionType, WithdrawConfig, WithdrawType } from '@constants'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { makeStyles } from './cashier-withdraw-funds.styles'
import { WithdrawTypeModal } from './components/withdrawal-type'
import { PaymentModes } from './components/FTW/payment-modes/payment-modes'
import { WithdrawHeader } from './components/withdraw-header'
import { PopUpForWithdrawLimits } from './components/pop-up-withdraw-limits'
import { OtherOptions } from './components/other-options'
import { SettingsNote } from './components/settings-note'
import { LinkedAccount } from './components/linked-account'
import { PtWithdrawStreakModal } from './components/pt-withdraw-streak-modal'
import { TdsPromotionPopUpModal } from './components/tds-promotion-pop-up-modal'
import { TdsPromotionProgress } from './components/tds-promotion-progress'
import TDSPromotionModal from './components/tds-promotion-modal/tds-promotion-modal'
import TdsFreeWithdrawalInfoModal from './components/tds-free-withdrawal-info-modal/tds-free-withdrawal-info-modal'

const screenId = 'Withdraw.main'

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { fetchData = true } = props?.route?.params || {}
  const { isNewWithdrawApi } = store.AppStaticConfigStore.cashierConfig
  const { withdrawableAmount } = store.CashierStore
  const {
    withdrawDone,
    isPostWithdrawAmountLoading,
    isWithdrawAmountLoading,
    isTDSDialogOpen,
    tdsDetails,
    perTransactionAmountLimit,
    dailyTransactionAmountLimit,
    dailyTransactionAmountLimitUsed,
    winBalance,
    tdsPercentage,
    instantWithdrawalAvailableCount,
    instantWithdrawalMaxCount,
    userFlag,
    minimumWithdrawLimit: minimumWithdrawAllowed,
    upiTransactionAmountLimit,
    withdrawalCountLimits,
    withdrawLimitsNoteDisplayedCount,
    isStandardWithdrawalChargable,
    isInstantWithdrawDisabled,
    tdsBonus,
    aicWithdrawData,
    normalFreeMonthlyWithdrawCount,
    normalFreeMonthlyWithdrawConsumedCount,
    tdsExemptedCurrentBalance
  } = store.WithDrawStore
  const { tdsPromotionPopupViewCount, updateTdsPromotionPopupViewCount } = store.AppStateStore
  const tdsPromotionPopupMaxViewCount = store.AppStaticConfigStore?.cashierConfig.tdsPromotionPopupMaxViewCount || 2
  const { account: bankDetails } = store.UserStore
  const { aicMemberData } = store.AICStore
  const { getWithdrawStreakEnableActiveTargets } = store.PersonalisedTargetStoreV2
  const [showTdsPromoPopUp, setShowTdsPromoPopUp] = useState(false)
  const isTdsBonusActive = tdsBonus.isActive && new Date(tdsBonus.validTill).getTime() > Date.now()

  const withdrawStreakEnableActiveTargets = getWithdrawStreakEnableActiveTargets()
  const { startShowRenewDays } = store.AppStaticConfigStore.aicConfig || {}

  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, instant = {}, normal = {} } = tdsDetails

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [withdrawState, setWithdrawState] = useState(WithdrawConfig[WithdrawType.EMPTY])
  const [isLoading, setLoading] = useState(true)
  const timeoutRef = useRef(null)
  const [showWithdrawSettingsNote, setShowWithdrawSettingsNote] = useState(false)
  const [isVisibleWithdrawalTypeModal, setIisVisibleWithdrawalTypeModal] = useState(false)
  const [isCountModalVisible, setIsCountModalVisible] = useState(false)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const [isVisiblePtActiveStreakModal, setIsVisiblePtActiveStreakModal] = useState(false)
  const [isPaymentModeVisible, setPaymentModeVisible] = useState(false)
  const [isTDSPromotionModalVisible, setTDSPromotionModalVisible] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current
  const showAlert = Number(withdrawalAmount) > Number(winBalance) && Number(withdrawalAmount) <= Number(withdrawableAmount)

  const isAicRenewEnabled = getDifferenceInDays(aicWithdrawData?.expiryDate) < startShowRenewDays
  const isFTWUser = !(bankDetails?.upiStatus === ACCOUNT_STATUS.SUCCESS || bankDetails?.bankStatus === ACCOUNT_STATUS.SUCCESS)

  const totalFreeWithdrawCount = aicWithdrawData?.totalWithdrawCount + normalFreeMonthlyWithdrawCount
  const availableFreeWithdrawCount = totalFreeWithdrawCount - aicWithdrawData?.usedWithdrawCount - normalFreeMonthlyWithdrawConsumedCount
  const isLessThanMonthPackage = Math.ceil(getDifferenceInDays(aicWithdrawData?.expiryDate, aicWithdrawData?.membershipStartDate)) < 30

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      if (fetchData) {
        await store.WithDrawStore.getWithdrawData()
      }
      await store.WithDrawStore.getWithdrawLimits(true)
      setLoading(false)
    })()
    return closeWithdrawTypeModal
  }, [])

  useEffect(() => {
    if (
      tdsBonus.isActive &&
      new Date(tdsBonus.validTill).getTime() > Date.now() &&
      tdsPromotionPopupViewCount < tdsPromotionPopupMaxViewCount
    ) {
      trackEventCleverTap(TRACK_EVENTS.WITHDRAW_TDS_CARNIVAL_SPLASH_APPEARED, store.AuthStore)
      setShowTdsPromoPopUp(true)
    }
  }, [tdsBonus])

  useEffect(() => {
    if (!isLoading && (isStandardWithdrawalChargable || withdrawalCountLimits)) {
      const withdrawLimitConfig = store.AppStaticConfigStore?.cashierConfig.withdrawCountLimitsConfig
      const withdrawLimitsDiscVisitCountLimit = withdrawLimitConfig?.withdrawLimitsNoteDisplayCount || 3

      if (withdrawLimitsNoteDisplayedCount < withdrawLimitsDiscVisitCountLimit) {
        setShowWithdrawSettingsNote(true)
      }
      if (withdrawLimitsNoteDisplayedCount === withdrawLimitsDiscVisitCountLimit - 1) {
        setTimeout(() => {
          setShowWithdrawSettingsNote(false)
        }, 3000)
      }
    }
  }, [withdrawalCountLimits, withdrawLimitsNoteDisplayedCount, isLoading, isStandardWithdrawalChargable])

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: showAlert ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false
    }).start()
  }, [showAlert])

  useEffect(() => {
    if (!isLoading) {
      validateWithdrawAmount(withdrawalAmount)
    }
  }, [withdrawalAmount, isLoading, bankDetails])

  useEffect(() => {
    if (isTDSDialogOpen) {
      setIisVisibleWithdrawalTypeModal(true)
    } else {
      setTimeout(() => {
        setIisVisibleWithdrawalTypeModal(false)
      }, 250)
    }
  }, [isTDSDialogOpen])

  useEffect(() => {
    if (isFTWUser && isTDSDialogOpen) {
      setPaymentModeVisible(true)
    }
  }, [isTDSDialogOpen, isFTWUser])

  const withdrawAmount = async () => {
    await store.WithDrawStore.postWithdrawAmount(withdrawalAmount, withdrawableAmount)
  }

  const isUPIDefault = () => bankDetails.defaultMethod === 'upi'

  const closeWithdrawTypeModal = () => {
    store.WithDrawStore.toggleTDSDialog(false)
    setPaymentModeVisible(false)
  }

  const isInstantWithdrawLimitExhausted = (intAmount) =>
    !instantWithdrawalAvailableCount ||
    intAmount > perTransactionAmountLimit ||
    intAmount > dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed

  const isInstantUsed = (intAmount) =>
    intAmount > perTransactionAmountLimit || intAmount > dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed

  const isInstantWithdrawLimitExhaustedInitially = () =>
    !instantWithdrawalAvailableCount ||
    perTransactionAmountLimit < minimumWithdrawAllowed ||
    dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed < minimumWithdrawAllowed

  const getPerTransactionAmountLimitText = () => {
    const dailyTransactionAmountLimitRemaining = dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed
    return addCommasToNumber(Math.min(perTransactionAmountLimit, dailyTransactionAmountLimitRemaining))
  }

  const updateDynamicValues = (config, dynamicValuesObject) => {
    const result = { ...config }
    for (const key in dynamicValuesObject) {
      const dynamicValues = dynamicValuesObject[key]
      const values = Object.keys(dynamicValues || {})
      if (values.length > 0) {
        const regex = new RegExp(values.join('|'), 'g')
        result[key] = result[key]?.replace(regex, (matched) => dynamicValues && dynamicValues[matched])
      }
    }
    return result
  }

  const validateWithdrawAmount = useCallback(
    debounce((withdrawalAmount) => {
      const strToNum = parseInt(withdrawalAmount)
      const intAmount = isNaN(strToNum) ? 0 : strToNum
      if (!intAmount) {
        if (isInstantWithdrawLimitExhaustedInitially()) {
          setWithdrawState(WithdrawConfig[WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL])
        } else {
          setWithdrawState(
            updateDynamicValues(WithdrawConfig[WithdrawType.INITIAL], { note: { __AMOUNT__: getPerTransactionAmountLimitText() } })
          )
        }
      } else if (intAmount > withdrawableAmount) {
        setWithdrawState(WithdrawConfig[WithdrawType.EXCEED])
      } else if (intAmount < minimumWithdrawAllowed) {
        setWithdrawState(updateDynamicValues(WithdrawConfig[WithdrawType.INSUFFICIENT], { error: { __AMOUNT__: minimumWithdrawAllowed } }))
      } else if (intAmount > upiTransactionAmountLimit && isUPIDefault()) {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.UPI_LIMIT_EXCEED], {
            note: { __AMOUNT__: convertNumberToCommasKLC(upiTransactionAmountLimit, true) }
          })
        )
      } else if (isInstantWithdrawLimitExhausted(intAmount)) {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST], {
            note: { __AMOUNT__: getPerTransactionAmountLimitText() }
          })
        )
      } else {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.NO_ERROR], { note: { __AMOUNT__: getPerTransactionAmountLimitText() } })
        )
      }
    }, 300),
    [isLoading, bankDetails]
  )

  const onWithdrawDone = () => {
    const task = InteractionManager.runAfterInteractions(() => {
      timeoutRef.current = setTimeout(() => {
        setWithdrawalAmount('')
        navigation.navigate('CashierWithdrawTransactionSummary')
        store.WithDrawStore.toggleWithdrawDoneStatus(false)
      }, 1000)
    })
    return () => {
      task.cancel()
    }
  }

  useEffect(() => {
    if (withdrawDone) {
      onWithdrawDone()
    }
  }, [withdrawDone])

  const checkWithdraw = async () => {
    await store.WithDrawStore.postWithdrawAmount(withdrawalAmount, withdrawableAmount)
  }

  const onClickWithdraw = (): void => {
    if (withdrawStreakEnableActiveTargets.length > 0) {
      setIsVisiblePtActiveStreakModal(true)
    } else {
      checkWithdraw()
    }
  }

  const onConfirmBreakWithdrawStreak = () => {
    setIsVisiblePtActiveStreakModal(false)
    checkWithdraw()
    trackEventCleverTap(TRACK_EVENTS.PT_WITHDRAW_STREAK_BREAK_POPUP_CLICKED, store.AuthStore, {
      action_button: 'withdraw'
    })
  }

  const onTdsProceed = async (isInstantWithdraw, isTaxesBreakupExpanded) => {
    trackEventCleverTap(
      TRACK_EVENTS.WITHDRAWAL_MODE_SELECTED,
      store.AuthStore,
      {
        withdrawal_mode: isInstantWithdraw ? 'instant' : 'standard',
        amount: isInstantWithdraw ? instant.amount : normal.amount,
        tds: fixedToDecimal(isNewWithdrawApi ? (isInstantWithdraw ? instant.tds : normal.tds) : tds, 2, true, true),
        withdrawal_fee: isInstantWithdraw ? instant.discountAmountApplicableOnFee : normal.discountAmountApplicableOnFee,
        taxes_breakup: isTaxesBreakupExpanded ? 'yes' : 'no'
      },
      true,
      true
    )
    closeWithdrawTypeModal()
    let resp = await store.WithDrawStore.withdrawMoney(screenId, '', false, false, bankDetails.defaultMethod, isInstantWithdraw)
    if (resp?.user_location_required) {
      resp = await store.WithDrawStore.withdrawMoney(screenId, '', false, false, bankDetails.defaultMethod, isInstantWithdraw, true)
    }
    if (resp?.isError) {
      navigation.navigate('CashierTransactions', {
        errorMessage: 'We have faced an unexpected error. Please check your withdrawal transaction history before placing another one.',
        tab: TransactionType.WITHDRAWALS,
        shouldFetchLastTransaction: true
      })
    }
  }

  if (isLoading) {
    return (
      <View style={styles.Flex}>
        <ScreenHeader title={'Withdraw'} containerStyle={styles.HeaderStyle} />
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
      </View>
    )
  }

  const openWithdrawLimitsPopup = () => {
    Keyboard.dismiss()
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.SETTINGS,
      header: 'accountApi.WithdrawLimitsPopupHeader',
      style: styles.SupportMailText,
      renderCustomView: PopUpForWithdrawLimits
    })
  }

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={openWithdrawLimitsPopup}>
      <CustomView style={styles.SettingsIconContainer}>
        <SVGS.SettingFilledIcon />
      </CustomView>
    </CustomTouchableOpacity>
  )

  const withdrawTypeProps = {
    isVisible: isTDSDialogOpen,
    onClose: closeWithdrawTypeModal,
    onConfirm: onTdsProceed,
    instantMaxCount: instantWithdrawalMaxCount,
    instantAvailableCount: instantWithdrawalAvailableCount,
    isInstantWithdrawLimitExhausted: isInstantWithdrawLimitExhausted(Number(withdrawalAmount)),
    isInstantWithdrawLimitUnavailable: userFlag === 3,
    isInstantWithdrawDisabled,
    isInstantUsed: isInstantUsed(Number(withdrawalAmount)),
    taxes: fixedToDecimal(tds, 2, true, true),
    taxBreakup: [
      {
        info: 'TDS Exempted Limit',
        value: Math.max(0, nonTaxableAmount)
      },
      {
        info: 'Taxable Amount',
        value: taxableAmount
      },
      {
        info: `TDS on Winnings @${tdsPercentage || 30}%`,
        value: tds,
        isNegative: tds > 0
      }
    ],
    instantWithdraw: instant,
    normalWithdraw: normal,
    selectedMethod: 'normal',
    tdsPercentage: tdsPercentage,
    withdrawalCountLimits,
    withdrawalAmount
  }
  const isWithdrawLoading = isPostWithdrawAmountLoading || isWithdrawAmountLoading
  return (
    <CustomView style={styles.Flex}>
      <ScreenHeader title={'Withdraw'} rightComponent={(isStandardWithdrawalChargable || withdrawalCountLimits) && HeaderRightComponent} />
      <SettingsNote showWithdrawSettingsNote={showWithdrawSettingsNote} openWithdrawLimitsPopup={openWithdrawLimitsPopup} />
      <CustomScrollView showsVerticalScrollIndicator={false}>
        <WithdrawHeader
          withdrawState={withdrawState}
          withdrawalAmount={withdrawalAmount}
          setWithdrawalAmount={setWithdrawalAmount}
          screenId={screenId}
          onClickWithdraw={onClickWithdraw}
          setIsInfoModalVisible={setIsInfoModalVisible}
          tdsExemptedCurrentBalance={tdsExemptedCurrentBalance}
        />
        {(isAicRenewEnabled || !aicWithdrawData?.aicMember) ? <AicRenewComponent isAicMember={aicWithdrawData?.aicMember} expiryDate={aicWithdrawData?.expiryDate} amountSaved={aicMemberData?.totalBenefits} /> : <AicWithdrawCount totalWithdrawCount={aicWithdrawData?.totalWithdrawCount + normalFreeMonthlyWithdrawCount} availableWithdrawCount={availableFreeWithdrawCount} onInfoPress={() => setIsCountModalVisible(true)} isLessThanMonthPackage={isLessThanMonthPackage} />}
        {isTdsBonusActive && (
          <TdsPromotionProgress
            withdrawCount={tdsBonus.totalCount}
            witdrawLeft={tdsBonus.totalCount - tdsBonus.consumedCount}
            currentWithdrawAmount={tdsBonus.consumedAmount}
            maxWithdrawAmount={tdsBonus.maxAmountLimit}
            onInfoPress={() => {
              trackEventCleverTap(TRACK_EVENTS.WITHDRAW_TDS_WIDGET_INFO_ICON_CLICKED, store.AuthStore)
              setTDSPromotionModalVisible(true)
            }}
            validTill={tdsBonus.validTill}
          />
        )}
        <LinkedAccount withdrawState={withdrawState} withdrawalAmount={withdrawalAmount} />
        <OtherOptions />
        <CustomImage source={getImage('image_cashier_footer')} style={styles.FooterImage} />
      </CustomScrollView>

      <TDSPromotionModal
        isVisible={isTDSPromotionModalVisible}
        onModalHide={() => setTDSPromotionModalVisible(false)}
        maxWithdrawAmount={tdsBonus.maxAmountLimit}
        withdrawCount={tdsBonus.totalCount}
        validUntilDate={tdsBonus.validTill}
      />

      {isVisibleWithdrawalTypeModal && <WithdrawTypeModal {...withdrawTypeProps} isVisible={!isPaymentModeVisible && isTDSDialogOpen} />}
      <PtWithdrawStreakModal
        activeTargets={withdrawStreakEnableActiveTargets}
        isVisible={isVisiblePtActiveStreakModal}
        onModalHide={() => setIsVisiblePtActiveStreakModal(false)}
        onConfirm={onConfirmBreakWithdrawStreak}
      />
      {isPaymentModeVisible && (
        <PaymentModes
          isVisible
          onModalHide={closeWithdrawTypeModal}
          withdrawTypeProps={withdrawTypeProps}
          withdrawAmount={withdrawAmount}
        />
      )}
      {isWithdrawLoading && <LoadProgress visible containerStyle={styles.AbsoluteCenter} />}
      <TdsPromotionPopUpModal
        isVisible={showTdsPromoPopUp}
        onModalHide={() => {
          setShowTdsPromoPopUp(false)
          updateTdsPromotionPopupViewCount()
        }}
        maxWinning={tdsBonus.maxAmountLimit}
        validTill={tdsBonus.validTill}
        maxWithdrawal={tdsBonus.totalCount}
      />
      <AICWithdrawCountModal isVisible={isCountModalVisible}
        onModalHide={() => setIsCountModalVisible(false)}
        aicTotalWithdrawCount={aicWithdrawData?.totalWithdrawCount}
        aicAvailableWithdrawCount={aicWithdrawData?.totalWithdrawCount - aicWithdrawData?.usedWithdrawCount}
        expiryDate={aicWithdrawData?.expiryDate}
        standardTotalWithdrawCount={normalFreeMonthlyWithdrawCount}
        standardAvailableWithdrawCount={normalFreeMonthlyWithdrawCount - normalFreeMonthlyWithdrawConsumedCount}
        monthlyExpiryDate={aicWithdrawData?.validThrough}
        monthlyRenewDate={aicWithdrawData?.monthlyRenewDate}
      />
      <TdsFreeWithdrawalInfoModal
        headerImage={getImage('image_total_savings')}
        title={'What is TDS free withdrawals?'}
        subTitle={'TDS-Free Withdrawals refer to the portion of funds you can withdraw from your PB Wallet without incurring any TDS (Tax Deducted at Source), based on your cumulative deposits and opening balance for the current financial year.'}
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </CustomView>
  )
})
