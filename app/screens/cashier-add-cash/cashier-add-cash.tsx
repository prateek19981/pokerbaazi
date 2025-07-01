import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'

import { CustomText, CustomTouchableOpacity, CustomView, LoadProgress, ScreenHeader, SwipeModal } from '@components'
import { DIALOG_STATE, PaymentStatus, UserActions } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { getDifferenceInDays, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { makeStyles } from './cashier-add-cash.styles'
import { Loader } from './components/loader/loader'

import { SVGS } from '@assets'
import { Logger, PaymentService } from '@services'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'
import { AddCashView } from './components/add-cash-view'
import { UserNameInput } from './components/user-name-input'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const [isLoading, setLoadingStatus] = useState(true)
  const [isVisible, setVisible] = useState(false)
  const [fetchingDepositLimits, setFetchingDepositLimits] = useState(false)
  const [isDepositLoading, setIsDepositLoading] = useState(false)
  const [isAddCashDataLoading, setIsAddCashDataLoading] = useState(true)

  const { paymentStatusInfo, selectedPaymentMode, kycStatus, depositLimits, getAddCashAmountSuggestions, updatedAicMembershipData, setUseWalletBalanceForAic, isAmountSuggestionDetailsFetched } = store.PaymentStore
  const { personalInformation, isUpdatingProfileDetails, isKycDone, getCashierRelatedData, userPartialBanned } = store.UserStore
  const { pokerBreakStatus, pokerBreakEndTime, setRgStatus } = store.ResponsibleGamingStore.PokerBreakStore
  const { limitPerDay, limitPerWeek, limitPerMonth } = store.ResponsibleGamingStore.DepositLimitStore
  const {getPromoCodes } = store.PromoCardStore
  const {getCashierData} = store.CashierStore
  const { isAccountBlocked } =  store.AppStateStore
  const userFirestoreData = store.AppStateStore.fsUserData
  const { aicMemberData, getAicPackageList } = store.AICStore
  const { startShowRenewDays } = store.AppStaticConfigStore.aicConfig || {}

  const isAicRenewEnabled = getDifferenceInDays(aicMemberData?.membershipExpiryDate) < startShowRenewDays

  const isDepositBlocked = isAccountBlocked || pokerBreakStatus

  const { available, availableCount, typeAmount, typeCount } = depositLimits

  const isLastDepositFailed = paymentStatusInfo.paymentStatus?.toLowerCase() === PaymentStatus.FAILED

  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'
  const headerTitle = userFirstNameAvailable ? 'Deposit' : 'Enter Name'
  const {
    couponApplied = isLastDepositFailed ? paymentStatusInfo.depositCode : '',
    couponMinDeposit = isLastDepositFailed ? paymentStatusInfo.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams,
    transactionPaymentModeDetails,
    shouldFetchAicPackageData = true
  } = route.params || {}

  const { depositInProcess, onDeposit } = useDeposit()

  const amount = isDepositBlocked ? '' : parseInt(route.params?.amount) || ''

  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      if (goBackRoute === 'Cashier') {
        store.PaymentStore.updateAppliedDepositCode(null)
      }
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    if (couponApplied) {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
    navigation.goBack()
  }

  const openDialog = useRef((header: string, message: string, note = '', status = DIALOG_STATE.NONE, buttons = [], backdropPressDisabled?: boolean) => {
    const dynamicValues = {
      header: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    store.ToasterStore.showDialog({ status, header, message, note, buttons, dynamicValues, backdropPressDisabled })
  }).current

  const onNavigation = useRef(() => {
    navigation.goBack()
    trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'PROCEED' })
    navigation.navigate('DrawerKycWrapper')
  }).current

  useEffect(() => {
    if (userPartialBanned && !isKycDone) {
      openDialog('accountApi.kycPendingHeader', 'accountApi.kycPendingMessageDeposit', null, DIALOG_STATE.FAILURE, [
        { actionText: 'PROCEED', action: onNavigation },
        {
          actionText: 'CANCEL',
          action: () => navigation.goBack(),
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText }
        }
      ], true)
    }
  }, [userPartialBanned, isKycDone])

  useEffect(() => {
    store.ResponsibleGamingStore.PokerBreakStore.getFireStoreData()
  }, [userFirestoreData])

  const getAddCashData = async () => {
    setIsAddCashDataLoading(true)
    await getAddCashAmountSuggestions()
    setIsAddCashDataLoading(false)
  }

  useEffect(() => {
    (async (): Promise<void> => {
      setLoadingStatus(true)
      shouldFetchAicPackageData && updatedAicMembershipData({})
      setUseWalletBalanceForAic(false)
      if (!personalInformation.firstName || personalInformation.firstName === 'none') {
        await store.UserStore.getProfileDetails(ScreenId, ['personal_info'])
      }
      const promise = [ getCashierRelatedData(), getCashierData(), getAddCashData(), getPromoCodes(ScreenId, 'all', true)]
      if (aicMemberData?.aicMember && isAicRenewEnabled && shouldFetchAicPackageData) promise.push(getAicPackageList())

      await Promise.all(promise)
      setLoadingStatus(false)
    })()
  }, [])

  useEffect(() => {
    if (!isAddCashDataLoading && !isAmountSuggestionDetailsFetched) {
      navigation.goBack()
    }
  }, [isAmountSuggestionDetailsFetched, isAddCashDataLoading])

  const fetchLatestDepositLimits = async (): Promise<void> => {
    setFetchingDepositLimits(true)
    await getAddCashData()
    setFetchingDepositLimits(false)
  }

  const validateDepositLimitsWithOriginalStore = (): boolean => {
    if (!limitPerDay.depositLimitAmount) {
      return true
    }
    const limitStoreType = {
      monthly: limitPerMonth,
      daily: limitPerDay,
      weekly: limitPerWeek,
      perTxnLimit: limitPerDay
    }

    const { depositLimitAmount } = limitStoreType[typeAmount]
    const { numberOfTransactions } = limitStoreType[typeCount]
    if ((depositLimitAmount && parseInt(available) !== parseInt(depositLimitAmount)) || (numberOfTransactions && parseInt(availableCount) !== parseInt(numberOfTransactions))) {
      return false
    }
    return true
  }

  useEffect(() => {
    if (available && (isKycDone && !kycStatus)) {
      fetchLatestDepositLimits()
    }
  }, [isKycDone, kycStatus])

  useEffect(() => {
    if (available && !validateDepositLimitsWithOriginalStore()) {
      fetchLatestDepositLimits()
    }
  }, [limitPerDay, limitPerWeek, limitPerMonth])

  useEffect(() => {
    if (couponApplied && !isDepositBlocked) {
      store.PaymentStore.updateAppliedDepositCode(couponApplied, couponMinDeposit)
    } else {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
  }, [couponApplied])

  const onPaymentGatewayResponse = async (juspayResponse?: any): Promise<void> => {
    const status = await store.PaymentStore.getCurrentPaymentStatus(juspayResponse)
    if (juspayResponse?.errorMessage === UserActions.USER_ABORTED) {
      navigation.dispatch(StackActions.pop())
    } else {
      navigation.dispatch(StackActions.popToTop())
    }
    if (![PaymentStatus.SUCCESS, PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(status)) {
      store.PaymentStore.updateRedirectionParams({ goBackRoute, goBackRouteParams })
      navigation.navigate('Home')
    } else {
      store.CashierStore.removeTransactionIds([store.PaymentStore.paymentStatusInfo.txnid])
      store.CashierStore.removeTransactionData([store.PaymentStore.paymentStatusInfo.txnid])
      navigation.navigate('CashierPaymentStatus', { goBackRoute, goBackRouteParams })
    }
  }
  const errorListener = useCallback(async (error) => {
    Logger.log(`Payment failed with - ${selectedPaymentMode}, got response: ${JSON.stringify(error)}`)
    await store.PaymentStore.clearPaymentState(false)
    await onPaymentGatewayResponse(error)
  }, [])

  const successListener = useCallback(async (response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    await onPaymentGatewayResponse()
  }, [])

  useEffect(() => {
    (async (): Promise<void> => {
      try {
        const { paymentMode, customerId, apiUpiList } = await store.PaymentStore.getPaymentStoreData()
        PaymentService.init(paymentMode, errorListener, successListener)
        await PaymentService.initSDK(customerId)
        const upiList = await PaymentService.getAvailableUpiApps()
        const transformedUpiList = upiList.map((upi) => {
          const matchingApiUpi = apiUpiList?.find((apiUpi) =>
            apiUpi.name.toLowerCase().includes(upi.name.toLowerCase()) ||
            apiUpi.name.toLowerCase().includes(upi.code.toLowerCase())
          )
          return {
            ...upi,
            transactionSuccessRate: matchingApiUpi?.transactionSuccessRate
          }
        })
        store.PaymentStore.updateUpiList(transformedUpiList)
      } catch (error) {
        Logger.log('Error while fetching payment store data', error)
      }
    })()
    return PaymentService.terminate()
  }, [])

  const onModalHide = (): void => {
    setVisible(false)
  }

  const RenderShieldInfo: React.FC = () => (
    <SwipeModal
      tag={'ShieldInfoDialogue'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ShieldInfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.ShieldInfoDetailsContainer}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.Row}>
          <CustomView style={styles.ShieldIconContainer}>
            <SVGS.ShieldIconBlue />
          </CustomView>
          <CustomView>
            <CustomText style={styles.ShieldInfoHeading}>{'Safe & Certified'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ShieldInfoDetail}>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
            <CustomText style={styles.ShieldInfoDetailText}>
              <CustomText style={styles.ShieldInfoSubHeading}>{'Secured Payments: '}</CustomText>
              {'Our payment channels offer advanced security & transparency so you can enjoy easy, fast & safe payments.\n\n'}
            </CustomText>
          </CustomView>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
            <CustomText style={styles.ShieldInfoDetailText}>
              <CustomText style={styles.ShieldInfoSubHeading}>{'Baazi Fairplay: '}</CustomText>
              {'Certified by iTech Labs & GLI, our Random Number Generator ensures that your games are fair and unbiased.'}
            </CustomText>
          </CustomView>
        </CustomView>
        <CustomTouchableOpacity onPress={onModalHide} style={styles.OkayButton}>
          <CustomText style={styles.OkayButtonText}>{'OKAY'}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )

  const HeaderRightComponent = userFirstNameAvailable && (
    <CustomTouchableOpacity onPress={() => {
      Keyboard.dismiss()
      setVisible(true)
      trackEventCleverTap(TRACK_EVENTS.SHIELD_BUTTON_CLICKED, store.AuthStore, { source: store.NavigationState.currentRouteName || '' })
    }}>
      <SVGS.ShieldIcon fill={'blue'} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={headerTitle} onBackButtonPress={onBackButtonPress} rightComponent={HeaderRightComponent}/>
      {
        isLoading
          ? <Loader />
          : userFirstNameAvailable
            ? <AddCashView onDeposit={onDeposit} isDepositLoading={isDepositLoading || depositInProcess} setIsDepositLoading={setIsDepositLoading} amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} transactionPaymentModeDetails={transactionPaymentModeDetails} isPokerBreakActive={pokerBreakStatus} pokerBreakEndTime={pokerBreakEndTime} setRgStatus={setRgStatus} isAccountBlocked={isAccountBlocked}/>
            : <UserNameInput />
      }
      { isUpdatingProfileDetails || fetchingDepositLimits ? <LoadProgress absoluteCenter={true}/> : null}
      {RenderShieldInfo()}
      {(isDepositLoading || depositInProcess) && <CustomView style={styles.EmptyTransparentView} />}
    </View>
  )
})
