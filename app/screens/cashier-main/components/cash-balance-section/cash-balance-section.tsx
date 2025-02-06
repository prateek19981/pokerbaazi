import React, { useEffect, useRef } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { RefreshControl, View } from 'react-native'
import { AudioPlayer, convertNumberToCommasKLC, delay, Device, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { AnimatedNumber, CustomFastText, CustomImage, CustomLottieView, CustomPressable, CustomReanimatedText, CustomTouchableOpacity, CustomView, Icon, AicStrip } from '@components'
import { translate } from '@translate'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './cash-balance-section.styles'
import { NUMBER_ANIMATION_DURATION } from '../../constants'
import { TransferSuccessButton } from '../transfer-success-button'
import { observer } from 'mobx-react-lite'
import { DIALOG_STATE } from '@constants'
import { getImage, Lotties } from '@assets'
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'

export interface CashBalanceSectionProps {
  total: number
  withdrawable: number
  rewards: number
  rewardsTransferSuccess: boolean
  rewardsTransferInProgress: boolean
  isRefreshing: boolean
  onRefresh: FunctionType
  openDepositModal: FunctionType
  openWithdrawableModal: FunctionType
  openCommissionAmountModal: FunctionType
  setRewardsTransferInProgress: FunctionType
  setTotal: FunctionType
  setRewards: FunctionType
  setWithdrawable: FunctionType
  setRewardsTransferSuccess: FunctionType
  setIsWithdrawDataLoading: FunctionType
}

export const CashBalanceSection: React.FunctionComponent<CashBalanceSectionProps> = observer((props) => {
  const {
    total,
    withdrawable,
    rewards,
    rewardsTransferSuccess,
    rewardsTransferInProgress,
    isRefreshing,
    onRefresh,
    openDepositModal,
    openWithdrawableModal,
    openCommissionAmountModal,
    setRewardsTransferInProgress,
    setTotal,
    setRewards,
    setWithdrawable,
    setRewardsTransferSuccess,
    setIsWithdrawDataLoading
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()
  const store = useStores()
  const { bonus, commission, depositAmount, winAmount } = store.CashierStore
  const { userPartialBanned, isKycDone } = store.UserStore
  const { birthdayMission = {} } = store.MissionsStore
  const navigation = useNavigation()
  const coinsLottieRef = useRef(null)
  const {aicMemberData} = store.AICStore

  const capAnimationRotation = useSharedValue('0deg')
  const birthdayGiftTextOpacity = useSharedValue(0)

  const isBirthdayMissionAvailable = !!Object.keys(birthdayMission).length

  const runBirthdayAnimation = useRef((val) => {
    birthdayGiftTextOpacity.value = withTiming(val, { duration: 2000 }, () => {
      runOnJS(runBirthdayAnimation)(val === 0.8 ? 0.1 : 0.8)
    })
  }).current

  useEffect(() => {
    if (isBirthdayMissionAvailable) {
      capAnimationRotation.value = withSequence(
        withTiming('-15deg', {duration: 500}),
        withTiming('0deg', {duration: 700, easing: Easing.elastic(5)}, () => {
          runOnJS(runBirthdayAnimation)(0.8)
        })
      )
    }
  }, [isBirthdayMissionAvailable])

  const birthdayCapAnimationStyle = useAnimatedStyle(() => ({
    transform: [{rotateZ: capAnimationRotation.value}]
  }))

  const birthdayGiftTextAnimationStyle = useAnimatedStyle(() => ({
    opacity: birthdayGiftTextOpacity.value
  }))

  const onTransactionNavigation = useRef(() => {
    navigation.navigate('CashierTransactions')
  }).current

  const onTransferSuccessShow = async () => {
    coinsLottieRef.current?.play(null, null, 2)
    setRewards(0)
    setRewardsTransferInProgress(false)
    await delay(750)
    AudioPlayer.playSound('delightWinning', true)
    setWithdrawable(winAmount + commission)
    setTotal(total + commission)
  }

  const onTransferSuccessHide = () => {
    setRewardsTransferSuccess(false)
  }

  const onTransferPress = useRef(async () => {
    setRewardsTransferInProgress(true)
    const result = await store.WithDrawStore.transferRewardsToWithdrawable()
    !result?.success && setRewardsTransferInProgress(false)
  }).current

  const openDialog = useRef((header: string, message: string, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    const dynamicValues = {
      header: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    store.ToasterStore.showDialog({ status, header, message, note, buttons, dynamicValues })
  }).current

  const onNavigation = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'PROCEED' })
    navigation.navigate('DrawerKycWrapper')
  }).current

  const onAddCashPress = (text: string, section: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore, {
      clicked_item_text: text,
      clicked_item_section: section
    })
    if (userPartialBanned && !isKycDone) {
      openDialog('accountApi.kycPendingHeader', 'accountApi.kycPendingMessageDeposit', null, DIALOG_STATE.FAILURE, [
        { actionText: 'PROCEED', action: onNavigation },
        {
          actionText: 'CANCEL',
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText }
        }
      ])
    } else {
      navigation.navigate('CashierAddCash')
    }
  }

  const onWithdrawPress = async (text: string, section: string) => {
    try {
      setIsWithdrawDataLoading(true)
      trackEventCleverTap(TRACK_EVENTS.WITHDRAW_BUTTON_CLICK, store.AuthStore, { clicked_item_text: text, clicked_item_section: section })
      const response = await store.WithDrawStore.getWithdrawData()
      setIsWithdrawDataLoading(false)
      if (response.kycStatus) {
        navigation.navigate('CashierWithdrawFunds', { fetchData: false })
      } else {
        openDialog('accountApi.kycPendingHeader', 'accountApi.kycPendingMessage', null, DIALOG_STATE.FAILURE, [
          { actionText: 'PROCEED', action: onNavigation },
          {
            actionText: 'CANCEL',
            action: () => trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'CANCEL' }),
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText }
          }
        ])
      }
    } catch (error) {
      setIsWithdrawDataLoading(false)
    }

  }

  const refreshControl = (
    <RefreshControl
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      tintColor={Device.isIOS ? colors.palette.white : colors.palette.transparent}
    />
  )

  const unusedAmountText = `${translate('common.rupee')} ${convertNumberToCommasKLC(depositAmount + bonus, false, true)}`

  return (
    <ScrollView refreshControl={refreshControl} showsVerticalScrollIndicator={false} scrollEventThrottle={16}>
      <View>
        <View style={styles.BalanceContainer} testID="total-amount">
          <AnimatedNumber
            value={`${translate('common.rupee')} ${convertNumberToCommasKLC(total, false, true)}`}
            numberStyle={styles.TotalBalance}
            height={40}
            duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
            animateOnLoad={false}
          />
          <CustomTouchableOpacity
            hitSlop={{ top: 10, bottom: 20, left: 10, right: 10 }}
            onPress={onTransactionNavigation}
            style={styles.TransactionContainer}
          >
            <CustomFastText style={styles.Transactions}>{translate('cashier.myTransactions')}</CustomFastText>
            <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={16} />
          </CustomTouchableOpacity>
        </View>
        <View style={styles.BalanceCard}>
          <View style={styles.BalanceSubContainer}>
            <View style={styles.DepositContainer} testID="unused-balance">
              <View testID="unused-balance-1">
                <CustomFastText style={styles.UnusedAmount}>{unusedAmountText}</CustomFastText>
                <CustomTouchableOpacity style={styles.InfoContainer} onPress={openDepositModal}>
                  <CustomFastText style={styles.Desc}>Unused</CustomFastText>
                  <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                </CustomTouchableOpacity>
              </View>
              <CustomView>
                <CustomPressable
                  testID="cashier-main-deposit-button"
                  animated={true}
                  onPress={() => onAddCashPress(translate('cashier.addCash'), 'Cash Balance Section')}
                  style={styles.DepositButton}
                >
                  <CustomImage source={getImage('image_deposit_arrow')} height={20} width={20} resizeMode={'contain'} />
                  <CustomFastText style={styles.ButtonText}>{translate('cashier.addCash')}</CustomFastText>
                </CustomPressable>
                {isBirthdayMissionAvailable && <>
                  <Animated.Image source={getImage('image_party_cap')} style={[styles.BirthdayCap, birthdayCapAnimationStyle]} />
                  <Animated.Image source={getImage('image_eclipse')} style={[styles.CapEclipse, birthdayCapAnimationStyle]} />
                  <CustomReanimatedText style={[styles.BirthdayGiftText, birthdayGiftTextAnimationStyle]}>{'Your Gift is Waiting'}</CustomReanimatedText>
                </>}
              </CustomView>
            </View>

            <CustomImage source={getImage('image_divider')} style={styles.Divider} />

            <View style={styles.WithdrawContainer} testID="withdrawable-balance">
              <View testID="withdrawable-balance-1">
                <View style={styles.Flex}>
                  <CustomFastText style={styles.UnusedAmount}>{`${translate('common.rupee')} `}</CustomFastText>
                  <AnimatedNumber
                    value={convertNumberToCommasKLC(withdrawable, false, true)}
                    numberStyle={styles.UnusedAmount}
                    decimalStyle={styles.DecimalCommaText}
                    height={20}
                    duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
                    animateOnLoad={false}
                  />
                </View>
                <CustomTouchableOpacity style={styles.InfoContainer} onPress={openWithdrawableModal}>
                  <CustomFastText style={styles.Desc}>Withdrawable</CustomFastText>
                  <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                </CustomTouchableOpacity>
              </View>

              <CustomPressable
                testID="cashier-main-withdraw-button"
                animated={true}
                onPress={() => onWithdrawPress(translate('cashier.withdraw'), 'Cash Balance Section')}
                style={styles.WithdrawButton}
              >
                <CustomImage source={getImage('image_withdraw_arrow')} height={20} width={20} />
                <CustomFastText style={styles.ButtonText}>{translate('cashier.withdraw')}</CustomFastText>
              </CustomPressable>
            </View>
          </View>

          {commission >= 1
            ? (
              <View style={styles.RewardsContainer} testID="reward-balance">
                <View style={styles.Rewards}>
                  <View style={styles.LeftRewards}>
                    <View style={styles.GiftImageContainer}>
                      <CustomImage source={getImage('image_rewards_gift')} style={styles.GiftImage} height={45} width={45} />
                      {isFocused
                        ? (
                          <>
                            <CustomLottieView style={styles.StarBlink} source={Lotties.StarBlink} autoPlay={true} loop={true} speed={2} />
                            <CustomLottieView style={styles.StarBlinkLeft} source={Lotties.StarBlink} autoPlay={true} loop={true} speed={1} />
                            <CustomLottieView
                              style={styles.StarBlinkRight}
                              source={Lotties.StarBlink}
                              autoPlay={true}
                              loop={true}
                              speed={1.5}
                            />
                            {rewardsTransferSuccess
                              ? (
                                <CustomLottieView
                                  ref={coinsLottieRef}
                                  style={styles.CoinAnimation}
                                  source={Lotties.CoinAnimation}
                                  autoPlay={false}
                                  speed={2}
                                  loop={false}
                                />
                              )
                              : null}
                          </>
                        )
                        : null}
                    </View>
                    <View testID="rewards-balance-1">
                      <View style={styles.Flex}>
                        <CustomFastText style={styles.UnusedAmount}>{`${translate('common.rupee')}`} </CustomFastText>
                        <AnimatedNumber
                          value={convertNumberToCommasKLC(rewards, false, true)}
                          numberStyle={styles.UnusedAmount}
                          height={20}
                          duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
                          animateOnLoad={false}
                        />
                      </View>
                      <CustomTouchableOpacity style={styles.InfoContainer} onPress={openCommissionAmountModal}>
                        <CustomFastText style={styles.Desc}>Rewards</CustomFastText>
                        <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                      </CustomTouchableOpacity>
                    </View>
                  </View>

                  <CustomPressable
                    testID="transfer-now-button"
                    style={[styles.TransferButton, rewards < 1 && !rewardsTransferSuccess ? styles.DisabledButton : null]}
                    onPress={onTransferPress}
                    disabled={rewards < 1}
                  >
                    {rewardsTransferInProgress
                      ? (
                        <CustomLottieView source={Lotties.LoaderDots} autoPlay={true} loop={true} style={styles.RewardsLoader} />
                      )
                      : (
                        <CustomFastText style={styles.TransferNow}>
                          {translate(rewards ? 'cashier.transfer' : 'cashier.transferred')}
                        </CustomFastText>
                      )}
                    {rewardsTransferSuccess ? <TransferSuccessButton onShow={onTransferSuccessShow} onHide={onTransferSuccessHide} /> : null}
                  </CustomPressable>
                </View>
                <View style={styles.BottomBG}>
                  <CustomFastText style={styles.BottomText}>{translate('cashier.rewardsInfo')}</CustomFastText>
                </View>
              </View>
            )
            : null}
        </View>
        {aicMemberData?.aicMember && <AicStrip membershipExpiryDate={aicMemberData?.membershipExpiryDate} isPowerActive={aicMemberData?.isPowerActive} powerUpEndTime={aicMemberData?.powerUpEndTime} totalBenefits={aicMemberData?.totalBenefits} isAicMember={aicMemberData?.aicMember}/>}
      </View>
    </ScrollView>
  )
})
