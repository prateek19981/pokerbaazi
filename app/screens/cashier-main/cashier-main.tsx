import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Animated,
  Easing,
  InteractionManager,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import CoinSummary from './assets/coins-summary.svg'

import { CardView, InfoButton, LoadProgress } from '../../components'
import { CustomImage } from '../../components/custom-image/custom-image'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import SummaryIcon from '../cashier-withdraw-funds/assets/summary-icon.svg'
import { DialogStateEnum } from '../../models/constants'
import { translate } from '../../i18n'

export interface CashierMain {}

const ScreenID = 'CahierMain'
const BUTTON_ACTIVE_OPACITY = 0.6

export const CashierMain: React.FunctionComponent<CashierMain> = observer(() => {
  const [loader, setLoader] = useState(true)
  const [value, onChangeText] = useState('')
  const [isPullToRefresh, setPullToRefreshBool] = useState(false)
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  let [isFieldColorActive, setIsFieldColorActive] = useState(false)
  const isMounted = useRef(false)
  const navigation = useNavigation()
  const store = useStores()
  const { getKycRemainingSteps, kycRemainingSteps } = store.UserStore
  const {
    getCashierData,
    showDialog,
    isClaimingPracticeChips,
    claimPracticeChips,
    isPracticeChipsClaimed,
    updateLoadingStatus,
  } = store.CashierStore
  const { isLoggedIn, avatarImage, sessionId } = store.AuthDetails
  const { personalInformation, getProfileDetails } = store.UserStore

  const initCashierInfo = async (isPullToRefresh = false) => {
    const loaderSetter = isPullToRefresh ? setPullToRefreshBool : setLoader
    loaderSetter(true)
    await getCashierData(ScreenID, true)
    await getKycRemainingSteps(ScreenID)
    await getProfileDetails(ScreenID, ['personal_info'])
    loaderSetter(false)
  }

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

  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false }
  }, [])

  useFocusEffect(useCallback(() => {
    (async () => {
      await initCashierInfo()
    })()
    return () => {
      const task = InteractionManager.runAfterInteractions(() => {
        isMounted.current && setLoader(true)
        task.cancel()
      })
    }
  }, []))

  const onRefresh = useCallback(async () => {
    await initCashierInfo(true)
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

  const onWithdraw = (isCommission = false) => {
    if (!kycRemainingSteps.kycRemainingStep) {
      if (isCommission) {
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
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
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
              <View style={styles.FieldTextContainer}>
                <TouchableOpacity style={styles.LeftColumn} onPress={openWithdrawableModal}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.ContentText}>Withdrawable</Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </TouchableOpacity>
                {!!kycRemainingSteps.kycRemainingStep && (
                  <TouchableOpacity
                    onPress={onNavigation}
                    activeOpacity={BUTTON_ACTIVE_OPACITY}
                    style={styles.VerifyButton}
                  >
                    <Text style={styles.VerifyNowText}>VERIFY</Text>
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
              <TouchableOpacity onPress={openRealCashBonusModal} style={styles.FieldTextContainer}>
                <CustomImage
                  style={styles.BuyInIcon}
                  source={images['image_cash_games_buy_in_icon']}
                />
                <Text numberOfLines={1} style={styles.ContentText}>Real Cash Bonus</Text>
                <CustomImage
                  style={styles.InfoIcon}
                  source={images['image_info']}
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
              <View style={styles.FieldTextContainer}>
                <TouchableOpacity onPress={openCommissionAmountModal} style={styles.LeftColumn}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={[styles.ContentText, styles.FieldLabelContainer]}>Commission Balance</Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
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
        <View style={styles.FieldTextContainer}>
          <TouchableOpacity style={styles.LeftColumn} onPress={onInfoIconPress}>
            {IconSvg ? <IconSvg style={styles.ChipIcon}/> : <CustomImage style={styles.ChipIcon} source={images['image_chip']} />}
            <Text numberOfLines={1} style={styles.ContentText}>{title}</Text>
            <CustomImage style={styles.InfoIcon} source={images['image_info']} />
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
              <Text style={styles.OtherGreyStaticText}>{translate('accountApi.cashierMyTransactionsTitle')}</Text>
              <Text style={styles.OtherGreySubText}>{translate('accountApi.cashierMyTransactionsSubText')}</Text>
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
              <Text style={styles.OtherGreyStaticText}>{translate('accountApi.cashierOffersTitle')}</Text>
              <Text style={styles.OtherGreySubText}>{translate('accountApi.cashierOffersSubText')}</Text>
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
              <Text style={styles.OtherGreyStaticText}>{translate('accountApi.cashierResponsibleGamingTitle')}</Text>
              <Text style={styles.OtherGreySubText}>{translate('accountApi.cashierResponsibleGamingSubText')}</Text>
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
              <Text style={styles.OtherGreyStaticText}>{translate('accountApi.cashierCoinsEnquiryTitle')}</Text>
              <Text style={styles.OtherGreySubText}>{translate('accountApi.cashierCoinsEnquirySubText')}</Text>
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
      disabled={loader || isPullToRefresh}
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
      {(loader && !isPullToRefresh) ? (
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
