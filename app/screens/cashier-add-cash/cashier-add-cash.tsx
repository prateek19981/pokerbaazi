import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useState } from 'react'
import { Keyboard, View } from 'react-native'

import { CustomText, CustomTouchableOpacity, CustomView, LoadProgress, ScreenHeader, SwipeModal } from '@components'
import { LimitToOriginalStoreType, PaymentStatus, UserActions } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { RequestTrace, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { makeStyles } from './cashier-add-cash.styles'
import { Loader } from './components/loader/loader'

import { ErrorHandler, Logger, PaymentService } from '@services'
import { SVGS } from '@assets'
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

  const { paymentStatusInfo, selectedPaymentMode, kycStatus, depositLimits,getAddCashAmountSuggestions } = store.PaymentStore
  const { personalInformation, isUpdatingProfileDetails, isKycDone, getCashierRelatedData } = store.UserStore
  const { originalStore } = store.ResponsibleGamingStore.DepositLimitStore
  const {getPromoCodes } = store.PromoCardStore
  const {getCashierData}=store.CashierStore

  const { available, availableCount, typeAmount, typeCount } = depositLimits

  const isLastDepositFailed = paymentStatusInfo.paymentStatus?.toLowerCase() === PaymentStatus.FAILED

  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'
  const headerTitle = userFirstNameAvailable ? 'Deposit' : 'Enter Name'

  const {
    couponApplied = isLastDepositFailed ? paymentStatusInfo.depositCode : '',
    couponMinDeposit = isLastDepositFailed ? paymentStatusInfo.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams,
    transactionPaymentModeDetails
  } = route.params || {}

  const { depositInProcess, onDeposit } = useDeposit()

  const amount = parseInt(route.params?.amount) || ''

  const onBackButtonPress = () => {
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

  useEffect(() => {
    (async () => {
      setLoadingStatus(true)
      if (!personalInformation.firstName || personalInformation.firstName === 'none') {
        await store.UserStore.getProfileDetails(ScreenId, ['personal_info'])
      }
      const promise = [ getCashierRelatedData(),getCashierData(),getAddCashAmountSuggestions(),getPromoCodes(ScreenId, 'all', true)]
      await Promise.all(promise)
      setLoadingStatus(false)
    })()
  }, [])

  useEffect(() => {
    if (available && (isKycDone && !kycStatus)) {
      fetchLatestDepositLimits()
    }
  }, [isKycDone, kycStatus])

  useEffect(() => {
    if (available && !validateDepositLimitsWithOriginalStore()) {
      fetchLatestDepositLimits()
    }
  }, [originalStore])

  useEffect(() => {
    if (couponApplied) {
      store.PaymentStore.updateAppliedDepositCode(couponApplied, couponMinDeposit)
    } else {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
  }, [couponApplied])

  const fetchLatestDepositLimits = async () => {
    setFetchingDepositLimits(true)
    await store.PaymentStore.getAddCashAmountSuggestions()
    setFetchingDepositLimits(false)
  }

  const validateDepositLimitsWithOriginalStore = () => {
    if (!originalStore.limitPerTransaction.depositLimitAmount) {
      return true
    }
    const { depositLimitAmount } = originalStore[LimitToOriginalStoreType[typeAmount]]
    const { numberOfTransactions } = originalStore[LimitToOriginalStoreType[typeCount]]
    if ((depositLimitAmount && parseInt(available) !== parseInt(depositLimitAmount)) || (numberOfTransactions && parseInt(availableCount) !== parseInt(numberOfTransactions))) {
      return false
    }
    return true
  }

  const onPaymentGatewayResponse = async (juspayResponse?: any) => {
    const status = await store.PaymentStore.getCurrentPaymentStatus(juspayResponse)
    RequestTrace.stopDepositTrace(store.PaymentStore.paymentParameters.txnId)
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
    ErrorHandler.log(`Juspay::CashierAddCash - error: ${JSON.stringify(error)}`)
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
    (async () => {
      try {
        const { paymentMode, customerId } = await store.PaymentStore.getPaymentStoreData()
        PaymentService.init(paymentMode, errorListener, successListener)
        await PaymentService.initSDK(customerId)
        const upiList = await PaymentService.getAvailableUpiApps()
        store.PaymentStore.updateUpiList(upiList)
      } catch (error) {
        Logger.log('Error while fetching payment store data', error)
      }
    })()
    return PaymentService.terminate()
  }, [])

  const onModalHide = () => {
    setVisible(false)
  }

  const RenderShieldInfo = () => {
    return (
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
                {`Our payment channels offer advanced security & transparency so you can enjoy easy, fast & safe payments.\n\n`}
              </CustomText>
            </CustomView>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
              <CustomText style={styles.ShieldInfoDetailText}>
                <CustomText style={styles.ShieldInfoSubHeading}>{`Baazi Fairplay: `}</CustomText>
                {`Certified by iTech Labs & GLI, our Random Number Generator ensures that your games are fair and unbiased.`}
              </CustomText>
            </CustomView>
          </CustomView>
          <CustomTouchableOpacity onPress={onModalHide} style={styles.OkayButton}>
            <CustomText style={styles.OkayButtonText}>{'OKAY'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </SwipeModal>
    )
  }

  const HeaderRightComponent = userFirstNameAvailable && (
    <CustomTouchableOpacity onPress={() => {
      Keyboard.dismiss()
      setVisible(true)
      trackEventCleverTap(TRACK_EVENTS.SHIELD_BUTTON_CLICKED, store.AuthStore, { source: store.NavigationState.currentRouteName || "" })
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
            ? <AddCashView onDeposit={onDeposit} isDepositLoading={isDepositLoading || depositInProcess} setIsDepositLoading={setIsDepositLoading} amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} transactionPaymentModeDetails={transactionPaymentModeDetails} />
            : <UserNameInput />
      }
      { isUpdatingProfileDetails || fetchingDepositLimits ? <LoadProgress absoluteCenter={true}/> : null}
      {RenderShieldInfo()}
      {(isDepositLoading || depositInProcess) && <CustomView style={styles.EmptyTransparentView} />}
    </View>
  )
})
