import * as React from 'react'
import { useCallback, useState, useEffect, useRef } from 'react'
import { Animated, Easing, ScrollView, Text, TouchableOpacity, View, RefreshControl } from 'react-native'
import { URL } from '../static-screen-urls'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import StarIcon from './assets/star-icon.svg'
import CommissionIcon from './assets/commission-icon.svg'
import CoinSummary from './assets/coins-summary.svg'

import { CardView, InfoButton, LoadProgress, useToaster } from '../../components'

import { useStores } from '@models'

import { ScreenHeader } from '../../components/screen-header/screen-header'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import SummaryIcon from '../cashier-withdraw-funds/assets/summary-icon.svg'
import { Alert } from './component/alert/alert'
import { convertNumberToCommasKLC, images, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { DialogStateEnum } from '../../models/constants'
import { CustomImage } from '../../components/custom-image/custom-image'
import { config } from '@config'

const cashGamesBuyInIcon = images['image_cash_games_buy_in_icon']
const info = images['image_info']
const chip = images['image_chip']

export interface CashierMain {}

const ScreenID = 'CahierMain'
const BUTTON_ACTIVE_OPACITY = 0.6

export const CashierMain: React.FunctionComponent<CashierMain> = observer(() => {
  const [value, onChangeText] = useState('')
  const [isPullToRefresh, setPullToRefreshBool] = useState(false)
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  let [isFieldColorActive, setIsFieldColorActive] = useState(false)
  const navigation = useNavigation()
  const store = useStores()
  const { getKycRemainingSteps, kycRemainingSteps, isLoadingKYCDetails } = store.UserStore
  const {
    getCashierData,
    showDialog,
    isClaimingPracticeChips,
    claimPracticeChips,
    isPracticeChipsClaimed,
    updateLoadingStatus,
    isLoading
  } = store.CashierStore
  const { isLoggedIn, avatarImage, sessionId } = store.AuthDetails
  const { personalInformation, getProfileDetails, isLoadingProfileDetails } = store.UserStore
  const nextApiWait = useRef(null)

  useToaster(ScreenID, store.CashierStore)
  useToaster(ScreenID, store.UserStore)

  const initCashierInfo = async () => {
    await getCashierData(ScreenID)
    await getKycRemainingSteps(ScreenID)
    await getProfileDetails(ScreenID, ['personal_info'])
  }

  useEffect(() => {
    if (isPullToRefresh && !(isLoading || isLoadingKYCDetails || isLoadingProfileDetails)) {
      nextApiWait.current = setTimeout(() => {
        setPullToRefreshBool(false)
      }, 250)
    } else if (nextApiWait.current) {
      clearInterval(nextApiWait.current)
    }
  }, [isLoading, isLoadingProfileDetails, isLoadingKYCDetails])

  const openWithdrawableModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.withdrawableBalanceInfoHeader',
      'accountApi.withdrawableBalanceInfoMessage',
      // 'accountApi.withdrawableBalanceInfoNote',
    )
  }

  const openRealCashBonusModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.realCashInfoHeader',
      'accountApi.realCashInfoMessage',
      // 'accountApi.realCashInfoNote',
    )
  }

  const openPracticeChipsModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.praticeChipInfoHeader',
      'accountApi.praticeChipInfoMessage',
    )
  }

  const openRewardPointsModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.rewardsPointsInfoHaeder',
      'accountApi.rewardsPointsInfoMessage',
    )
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

  const openCommissionAmountModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.commissionInfoHeader',
      'accountApi.commissionInfoMessage'
    )
  }

  useFocusEffect(useCallback(() => {
    (async () => {
      await initCashierInfo()
    })()
    return () => {
      setTimeout(() => { updateLoadingStatus(true) }, 500)
    }
  }, []))

  const onRefresh = useCallback(async () => {
    setPullToRefreshBool(true)
    await initCashierInfo()
  }, [])

  const onNavigation = () => {
    if (kycRemainingSteps.kycRemainingStep === 4) {
      navigation.navigate('CashierVerifyAccount')
    } else {
      if (kycRemainingSteps.activeMethod === 'invoid') {
        navigation.navigate('DrawerKyc')
      } else if (kycRemainingSteps.activeMethod === 'manual') {
        navigation.navigate('DrawerKycPb')
      }
    }
  }

  const onWithdraw = async (isCommission = false) => {
    if (!kycRemainingSteps.kycRemainingStep) {
      if (isCommission) {
        // const customToken = await store.AuthDetails.getFirebaseToken()
        // navigation.navigate('BrowserView', {
        //   uri: `${URL.COMMISSION_TRANSACTIONS}&token=${customToken}`,
        //   title: 'Commission',
        // })
        navigation.navigate('CashierCommission')
      } else {
        navigation.navigate('CashierWithdrawFunds')
      }
    } else {
      showDialog(
        ScreenID, DialogStateEnum.FAILURE,
        'accountApi.kycPendingHeader',
        'accountApi.kycPendingMessage',
        null,
        [
          {
            actionText: 'PROCEED',
            action: onNavigation,
          },
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ])
    }
  }

  const onClaimPracticeChips = () => {
    claimPracticeChips(ScreenID)
  }

  const handleFocus = () => {
    if (!isFieldActive) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 1,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsFieldColorActive((isFieldColorActive = true))
        setIsFieldActive((isFieldActive = true))
      })
    } else {
      setIsFieldColorActive((isFieldColorActive = true))
    }
  }

  const handleBlur = () => {
    if (!value.trim()) {
      Animated.parallel([
        Animated.timing(titlePosition, {
          toValue: 0,
          duration: 100,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIsFieldActive((isFieldActive = false))
        setIsFieldColorActive((isFieldColorActive = false))
      })
    } else {
      setIsFieldColorActive((isFieldColorActive = false))
    }
  }

  const onAddCash = () => {
    if (Device.isRelease) {
      const uri = `${config.WEB_ACCOUNT_URI}/pbuser/buychips?token=${sessionId}&type=app`
      navigation.navigate('BrowserView', { uri, title: 'Add Cash' })
    } else {
      if (personalInformation.firstName && personalInformation.firstName !== 'none') {
        navigation.navigate('CashierAddCash')
      } else {
        navigation.navigate('CashierAddName')
      }
    }
  }

  const cashBalanceCard = () => {
    const { CashierStore } = store
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Cash Balance</Text>
          </View>
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.totalBalance, false, true)}</Text>
          </View>
        </View>
        <CardView style={styles.CardView}>
          <View style={[styles.CardViewContentContainer, styles.FirstColumnCustom]}>
            <View style={styles.CardViewContent}>
              <View style={styles.LeftColumn}>
                <TouchableOpacity style={styles.LeftColumn} onPress={openWithdrawableModal}>
                  <CustomImage style={styles.BuyInIcon} source={cashGamesBuyInIcon} />
                  <Text style={styles.ContentText}>Withdrawable</Text>
                  <CustomImage style={styles.InfoIcon} source={info} />
                </TouchableOpacity>
                {!!kycRemainingSteps.kycRemainingStep && (
                  <TouchableOpacity
                    onPress={onNavigation}
                    activeOpacity={BUTTON_ACTIVE_OPACITY}
                    style={styles.VerifyButton}
                  >
                    <Text style={styles.VerifyNowText}>VERIFY NOW</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.withdrawableAmount, false, true)}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.CardViewContentContainer, styles.SecondColumnCustom]}>
            <View style={styles.CardViewContent}>
              <TouchableOpacity onPress={openRealCashBonusModal} style={styles.LeftColumn}>
                <CustomImage
                  style={styles.BuyInIcon}
                  source={cashGamesBuyInIcon}
                />
                <Text style={styles.ContentText}>Real Cash Bonus</Text>
                <CustomImage
                  style={styles.InfoIcon}
                  source={info}
                />
              </TouchableOpacity>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.bonus, false, true)}</Text>
              </View>
            </View>
          </View>
          <View style={styles.TableTopButtons}>
            <TouchableOpacity
              onPress={onAddCash}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.LeftButton]}
            >
              <Text style={styles.ButtonText}>ADD CASH</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { onWithdraw() }}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.RightButton]}
            >
              <Text style={styles.ButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </View>
          {!!kycRemainingSteps.kycRemainingStep && (
            <View style={styles.VerifyTextContainer}>
              <Text style={styles.VerifyText}>Verify your account before making a withdrawal</Text>
            </View>
          )}
        </CardView>
      </>
    )
  }

  const commissionBalanceCard = () => {
    const { CashierStore } = store
    return (!CashierStore.commission || CashierStore.commission <= 0) ? null : (
      <>
        <CardView style={styles.CardViewCommission}>
          <View style={styles.CardViewContentContainer}>
            <View style={styles.CardViewContent}>
              <View style={styles.LeftColumn}>
                <TouchableOpacity onPress={openCommissionAmountModal} style={styles.LeftColumn}>
                  <CustomImage style={styles.BuyInIcon} source={cashGamesBuyInIcon} />
                  <Text style={styles.ContentText}>Commission Balance</Text>
                  <CustomImage style={styles.InfoIcon} source={info} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => { onWithdraw(true) }}
                  activeOpacity={BUTTON_ACTIVE_OPACITY}
                  style={styles.VerifyButton}
                >
                  <Text style={styles.VerifyNowText}>WITHDRAW</Text>
                </TouchableOpacity>
              </View>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.commission, false, true)}</Text>
              </View>
            </View>
          </View>
          {/* <View style={[styles.TableTopButtons, styles.CommissionBalanceButtons]}> */}
          {/*  <TouchableOpacity */}
          {/*    onPress={() => navigation.navigate('CashierTransferFunds')} */}
          {/*    style={[styles.Button, styles.LeftButton]} */}
          {/*  > */}
          {/*    <Text style={styles.ButtonText}>TRANSFER</Text> */}
          {/*  </TouchableOpacity> */}
          {/*  <TouchableOpacity onPress={() => navigation.navigate('CashierWithdrawFunds')} */}
          {/*    style={[styles.Button, styles.RightButton]}> */}
          {/*    <Text style={styles.ButtonText}>WITHDRAW</Text> */}
          {/*  </TouchableOpacity> */}
          {/* </View> */}
        </CardView>
      </>
    )
  }

  const balancesField = ({ title, infoButtonText, value, isRealMoney, onInfoIconPress, onFieldAction, isGreyedOutAction = false, IconSvg = undefined }) => {
    return (
      <View style={styles.BalnceFieldWrapper}>
        <View style={styles.LeftColumn}>
          <TouchableOpacity style={styles.LeftColumn} onPress={onInfoIconPress}>
            {IconSvg ? <IconSvg style={styles.ChipIcon}/> : <CustomImage style={styles.ChipIcon} source={chip} />}
            <Text style={styles.ContentText}>{title}</Text>
            <CustomImage style={styles.InfoIcon} source={info} />
          </TouchableOpacity>
          {!!infoButtonText && (
            <InfoButton
              style={isGreyedOutAction && styles.GreyedOutButton}
              onPress={onFieldAction}
              label={infoButtonText}
            />
          )}
        </View>
        <Text style={styles.AmountText}>
          {isRealMoney ? '\u20B9' : ''}{convertNumberToCommasKLC(value, false, true)}
        </Text>
      </View>
    )
  }

  const otherBalancesCard = () => {
    const { CashierStore } = store
    let shouldShowLockedAmount = true
    if (!CashierStore.lockedAmount) shouldShowLockedAmount = false
    console.log('shouldShowLockedAmount', shouldShowLockedAmount)
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Other Balances</Text>
          </View>
        </View>
        <CardView style={styles.OtherBalanceCardView}>
          {balancesField({
            title: "Practice Chips",
            infoButtonText: 'CLAIM',
            value: CashierStore.practiceChips,
            isRealMoney: false,
            onInfoIconPress: openPracticeChipsModal,
            onFieldAction: onClaimPracticeChips,
            isGreyedOutAction: isPracticeChipsClaimed
          })}
          {/* {balancesField({ */}
          {/*  title: "Reward Points", */}
          {/*  infoButtonText: 'STORE', */}
          {/*  value: CashierStore.rewardPoints, */}
          {/*  isRealMoney: false, */}
          {/*  onInfoIconPress: openRewardPointsModal, */}
          {/*  onFieldAction: () => {}, */}
          {/*  isGreyedOutAction: true, */}
          {/*  IconSvg: StarIcon */}
          {/* })} */}
          {shouldShowLockedAmount && balancesField({
            title: "Locked Amount",
            infoButtonText: 'DETAIL',
            value: CashierStore.lockedAmount,
            isRealMoney: true,
            onInfoIconPress: openLockedAmountModal,
            onFieldAction: () => { navigation.navigate('LockedAmountDetail') }
          })}
        </CardView>
      </>
    )
  }

  const myTransactionsCard = () => {
    return (
      <CardView isTouchable={true}
        style={styles.SmallCardView}
        onPress={() => navigation.navigate('CashierTransactions')}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <SummaryIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>My Transactions</Text>
              <Text style={styles.OtherGreySubText}>Deposits, Withdrawls, Tax Summaries</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const goToOffers = () => {
    navigation.navigate('CashierOffers', { goBackRoute: 'Cashier' })
  }

  const offersAndPromotionsCard = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToOffers}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <OfferIcon style={styles.ButtonIconPosition} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Offers & Promotions</Text>
              <Text style={styles.OtherGreySubText}>View latest offers and promotions</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const responsibleGamingCard = () => {
    return (
      <CardView isTouchable={true}
        style={styles.SmallCardView}
        onPress={() => navigation.navigate('ResponsibleGaming')}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <LockIcon style={styles.CardIconOffset} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Responsible Gaming</Text>
              <Text style={styles.OtherGreySubText}>Deposit Limits, Game Restrictions</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const coinEnquiryCard = () => {
    return (
      <CardView isTouchable={true}
        style={styles.SmallCardView}
        onPress={() => navigation.navigate('CashierCoinEnquiry')}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <CoinSummary style={styles.CardIconOffset} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Coins Enquiry</Text>
              <Text style={styles.OtherGreySubText}>For every 20 coins 1 reward point is released</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const renderRightHeaderComponent = () => (
    <TouchableOpacity
      onPress={onAddCash}
      style={styles.RightComponent}
    >
      <Text style={styles.RightComponentText}>ADD CASH</Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        showUserAvatar={isLoggedIn}
        avatarImage={avatarImage}
        rightComponent={renderRightHeaderComponent()}
        title={'Cashier'}
      />
      {((isLoading || isLoadingKYCDetails || isLoadingProfileDetails) && !isPullToRefresh) ? (
        <LoadProgress visible={true} />
      ) : (
        <ScrollView
          refreshControl={<RefreshControl refreshing={isPullToRefresh} onRefresh={onRefresh} />}
          style={styles.ContentContainer}
        >
          {cashBalanceCard()}
          {commissionBalanceCard()}
          {otherBalancesCard()}
          <View style={styles.CardsContainer}>
            <View style={[styles.CashBalanceTitle, styles.OthersTitleWrapper]}>
              <Text style={styles.StaticText}>Others</Text>
            </View>
            {myTransactionsCard()}
            {offersAndPromotionsCard()}
            {coinEnquiryCard()}
            {responsibleGamingCard()}
          </View>
          <View style={styles.PaddingBottom} />
        </ScrollView>
      )}
    </View>
  )
})
