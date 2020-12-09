import * as React from 'react'
import { useCallback, useState, useEffect } from 'react'
import { Animated, Easing, Image, ScrollView, Text, TouchableOpacity, View, RefreshControl } from 'react-native'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'

import { CardView, InfoButton, LoadProgress, useToaster } from '../../components'

import { useStores } from '@models'

import { ScreenHeader } from '../../components/screen-header/screen-header'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import SummaryIcon from '../cashier-withdraw-funds/assets/summary-icon.svg'
import { Alert } from './component/alert/alert'
import { convertNumberToCommasKLC } from '@utils'
import { observer } from 'mobx-react-lite'
import { DialogStateEnum } from '../../models/constants'

const cashGamesBuyInIcon = require('./assets/cash-games-buyIn-icon.png')
const info = require('./assets/info.png')
const chip = require('./assets/chip.png')

export interface CashierMain {}

const ScreenID = 'CahierMain'
const BUTTON_ACTIVE_OPACITY = 0.6

export const CashierMain: React.FunctionComponent<CashierMain> = observer(() => {
  const [value, onChangeText] = useState('')
  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  let [isFieldColorActive, setIsFieldColorActive] = useState(false)
  const navigation = useNavigation()
  const store = useStores()
  const { getKycRemainingSteps, kycRemainingStep } = store.UserStore
  const { getCashierData, showDialog } = store.CashierStore
  const authDetails = store.AuthDetails

  // need to be remove
  const { fetchReferralTransaction, fetchReferralList, fetchReferralCode } = store.ReferralStore

  useToaster(ScreenID, store.CashierStore)
  useToaster(ScreenID, store.UserStore)

  const initCashierInfo = async () => {
    await getCashierData(ScreenID)
    await getKycRemainingSteps(ScreenID)
  }

  const openWithdrawableModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.withdrawableBalanceInfoHeader',
      'accountApi.withdrawableBalanceInfoMessage',
      'accountApi.withdrawableBalanceInfoNote'
    )
  }

  const openRealCashBonusModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.realCashInfoHeader',
      'accountApi.realCashInfoMessage',
      'accountApi.realCashInfoNote'
    )
  }

  const openPracticeChipsModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.NONE,
      'accountApi.praticeChipInfoHeader',
      'accountApi.praticeChipInfoMessage'
    )
  }

  const openRewardPointsModal = () => {
    // showDialog(
    //   ScreenID,
    //   DialogStateEnum.NONE,
    //   'accountApi.praticeChipInfoHeader',
    //   'accountApi.praticeChipInfoMessage'
    // )
  }

  useFocusEffect(useCallback(() => {
    (async () => { await initCashierInfo() })()
  }, []))

  const onRefresh = useCallback(async () => {
    await initCashierInfo()
  }, [])

  const onWithdraw = () => {
    if (!kycRemainingStep) {
      navigation.navigate('CashierWithdrawFunds')
    } else {
      showDialog(
        ScreenID, DialogStateEnum.FAILURE,
        'accountApi.kycPendingHeader',
        'accountApi.kycPendingMessage',
        null,
        [
          {
            actionText: 'PROCEED',
            action: () => { navigation.navigate('CashierVerifyAccount') },
          },
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ])
    }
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
                <Image
                  style={styles.BuyInIcon}
                  source={cashGamesBuyInIcon}
                />
                <Text style={styles.ContentText}>Withdrawable</Text>
                <TouchableOpacity onPress={openWithdrawableModal}>
                  <Image
                    style={styles.InfoIcon}
                    source={info}
                  />
                </TouchableOpacity>
                {!!kycRemainingStep && (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('CashierVerifyAccount')}
                    activeOpacity={BUTTON_ACTIVE_OPACITY}
                    style={styles.VerifyButton}
                  >
                    <Text style={styles.VerifyNowText}>
                      VERIFY NOW
                    </Text>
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
                <Image
                  style={styles.BuyInIcon}
                  source={cashGamesBuyInIcon}
                />
                <Text style={styles.ContentText}>Real Cash Bonus</Text>
                <Image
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
              onPress={() => navigation.navigate('CashierAddCash')}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.LeftButton]}
            >
              <Text style={styles.ButtonText}>ADD CASH</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onWithdraw}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.RightButton]}
            >
              <Text style={styles.ButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </View>
          {!!kycRemainingStep && (
            <View style={styles.VerifyTextContainer}>
              <Text style={styles.VerifyText}>Verify your account before making a withdrawal</Text>
            </View>
          )}
        </CardView>
      </>
    )
  }

  const commissionBalanceCard = () => {
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Commission Balance</Text>
          </View>
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}14,000</Text>
          </View>
        </View>
        <CardView style={styles.CardView}>
          <View style={[styles.CardViewContentContainer, styles.SecondColumnCustom]}>
            <View style={styles.CardViewContent}>
              <View style={styles.LeftColumn}>
                <Image
                  style={styles.BuyInIcon}
                  source={cashGamesBuyInIcon}
                />
                <Text style={styles.ContentText}>Withdrawable</Text>
                <Image
                  style={styles.InfoIcon}
                  source={info}
                />
              </View>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}14,000</Text>
              </View>
            </View>
          </View>
          <View style={[styles.TableTopButtons, styles.CommissionBalanceButtons]}>
            <TouchableOpacity
              onPress={() => navigation.navigate('CashierTransferFunds')}
              style={[styles.Button, styles.LeftButton]}
            >
              <Text style={styles.ButtonText}>TRANSFER</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('CashierWithdrawFunds')}
              style={[styles.Button, styles.RightButton]}>
              <Text style={styles.ButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </View>
        </CardView>
      </>
    )
  }

  const otherBalancesCard = () => {
    const { CashierStore } = store
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Other Balances</Text>
          </View>
        </View>
        <CardView style={styles.CardView}>
          <View style={[styles.CardViewContentContainer, styles.FirstColumnCustom]}>
            <View style={styles.CardViewContent}>
              <TouchableOpacity onPress={openPracticeChipsModal} style={styles.LeftColumn}>
                <Image
                  style={styles.ChipIcon}
                  source={chip}
                />
                <Text style={styles.ContentText}>Practice Chips</Text>
                <Image
                  style={styles.InfoIcon}
                  source={info}
                />
                <InfoButton onPress={() => {
                  fetchReferralTransaction('referral')
                  fetchReferralCode('refrral')
                  fetchReferralList('referral')
                }} label={'CLAIM'} />
              </TouchableOpacity>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.practiceChips, false, true)}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.CardViewContentContainer, styles.FirstColumnCustom]}>
            <View style={styles.CardViewContent}>
              <TouchableOpacity onPress={openRewardPointsModal} style={styles.LeftColumn}>
                <Image
                  style={styles.ChipIcon}
                  source={chip}
                />
                <Text style={styles.ContentText}>Reward Points</Text>
                <Image
                  style={styles.InfoIcon}
                  source={info}
                />
                <InfoButton onPress={() => {}} label={'STORE'} />
              </TouchableOpacity>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.rewardPoints, false, true)}</Text>
              </View>
            </View>
          </View>
          <View style={styles.CardViewContentContainer}>
            <View style={styles.CardViewContent}>
              <TouchableOpacity onPress={() => { navigation.navigate('LockedAmountDetail') }} style={styles.LeftColumn}>
                <Image
                  style={styles.ChipIcon}
                  source={chip}
                />
                <Text style={styles.ContentText}>Locked Amount</Text>
                <Image
                  style={styles.InfoIcon}
                  source={info}
                />
              </TouchableOpacity>
              <View>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(CashierStore.lockedAmount, false, true)}</Text>
              </View>
            </View>
          </View>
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
    navigation.navigate('CashierOffers')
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

  const renderRightHeaderComponent = () => (
    <TouchableOpacity
      onPress={() => navigation.navigate('CashierAddCash', { goBackRoute: 'CashierMain' })}
      style={styles.RightComponent}
    >
      <Text style={styles.RightComponentText}>ADD CASH</Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
        rightComponent={renderRightHeaderComponent()}
        title={'Cashier'}
      />
      {store.CashierStore.isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <ScrollView
          refreshControl={<RefreshControl refreshing={false} onRefresh={onRefresh} />}
          style={styles.ContentContainer}
        >
          {cashBalanceCard()}
          {/* {commissionBalanceCard()} */}
          {otherBalancesCard()}
          <View style={styles.CardsContainer}>
            <View style={styles.CashBalanceHeader}>
              <View style={styles.CashBalanceTitle}>
                <Text style={styles.StaticText}>Others</Text>
              </View>
            </View>
            {myTransactionsCard()}
            {offersAndPromotionsCard()}
            {responsibleGamingCard()}
          </View>
          <View style={styles.PaddingBottom} />
        </ScrollView>
      )}
    </View>
  )
})
