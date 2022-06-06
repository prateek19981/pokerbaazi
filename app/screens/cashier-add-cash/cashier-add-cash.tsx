import React, { useCallback, useEffect, useState, useRef } from 'react'
import { Animated, FlatList, Keyboard, ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomImage, CustomScrollBar, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, Device, images, TRACK_EVENTS, trackEventCleverTap, trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { SNACKBAR_STATUS } from '@constants'

import SectionRedirection from '../lobby-home/assets/section-redirection.svg'
import { OfferListItemNew } from '../cashier-offers/components/offer-list-item-new/offer-list-item-new'

import { makeStyles } from './cashier-add-cash.styles'
import { config } from '@config'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

const UserNameInput = () => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [name, setName] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    const fullName = name.trim().split(' ')
    const firstName = fullName.splice(0, 1)[0]
    const lastName = fullName.join(' ')
    store.UserStore.updateProfileDetails(ScreenId, {
      first_name: firstName,
      last_name: lastName,
    })
  }

  const onNameChange = useRef((text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }).current

  return (
    <CardView style={styles.Form}>
      <BetterInput
        placeholder={'Full Name'}
        returnKeyType={'done'}
        descriptiveText="Enter your full name as per your official govt. approved document"
        allowSpacedValue={true}
        value={name}
        autoFocus={true}
        onChangeText={onNameChange}
      />
      <CustomTouchableOpacity style={styles.Button} onPress={onSubmit}>
        <Text style={styles.ButtonText}>PROCEED</Text>
      </CustomTouchableOpacity>
    </CardView>
  )
}

const OffersAndPromotionsCard = () => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigation.navigate('CashierOffers')}>
      <View style={styles.SpaceBetweenRow}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.CardIconOffsetContainer}>
            <CustomImage source={images['image_offers']} style={styles.CardIconOffset} />
          </View>
          <View style={styles.ButtonTextContainer}>
            <Text style={styles.OtherGreyStaticText}>Offers</Text>
            <Text style={styles.OtherGreySubText}>Deposit codes & offers</Text>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}

const AddCashCardView = observer(({ amount }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [value, onChangeText] = useState(amount + '')
  const [defaultValue, pushDefaultValue] = useState('')

  const { appliedDepositCode, minDepositForAppliedCode, amountSuggestions } = store.PaymentStore
  const { bannedState, suggestedAddCashAmounts } = store.AppStaticConfigStore
  const { minimumDeposit } = store.CashierStore

  const getBannedStateText = () => {
    const states = [...bannedState]
    const length = states.length
    if (states.length > 1) {
      states[length - 2] = states[length - 2] + ' or ' + states[length - 1]
      states.pop()
    }
    return states.join(', ')
  }

  const onAddCash = async () => {
    Keyboard.dismiss()
    store.PaymentStore.updateDepositAmount(parseInt(value))
    if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
      store.ToasterStore.showSnackbar({
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.addCashMinimumDepositValidation',
        dynamicValues: { AMOUNT: Math.max(minDepositForAppliedCode, minimumDeposit) },
      })
    } else {
      const isValid = await store.PaymentStore.validateDepositAmount(ScreenId)
      if (isValid) {
        trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore)
        trackCustomEvent(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
          clicked_item_text: 'Add Cash',
          deposit_code: appliedDepositCode
        })
        navigation.navigate('CashierAddCashMethod')
      } else {
        trackCustomEvent(TRACK_EVENTS.DEPOSIT_CODE_FAILED, store.AuthStore, {
          clicked_item_text: 'Add Cash',
          deposit_code: appliedDepositCode
        })
      }
    }
  }
  return (
    <CardView style={styles.MainCardView}>
      <View style={styles.CouponContainer}>
        <BetterInput
          style={styles.TextInput}
          placeholderStyle={styles.TitleStyle}
          containerStyle={styles.BetterInputContainer}
          placeholderY={22}
          maxLength={6}
          placeholder={'Amount'}
          value={value.replace(/\s/g, '')}
          returnKeyType={'done'}
          isUnderline={false}
          leftIcon={<Text style={styles.MobilePrefixStaticText}>{'\u20B9'}</Text>}
          onChangeText={text => {
            if (/^\d*$/.test(text)) {
              onChangeText(text)
            }
          }}
          setValue={onChangeText}
          defaultValue={defaultValue}
          keyboardType={'number-pad'}
          rightIcon={
            appliedDepositCode ? (
              <View style={styles.CouponView}>
                <Text style={styles.CouponCodeText}>{appliedDepositCode}</Text>
                <CustomTouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={styles.CrossButtonView}>
                  <Icon name={'header-cross-filled'} size={14} color={colors.inverseBlackWhiteColor} />
                </CustomTouchableOpacity>
              </View>
            ) : (
              <CustomTouchableOpacity onPress={() => navigation.navigate('CashierOffers')}>
                <Text style={styles.CouponCodeApplyText}>Apply Offer</Text>
              </CustomTouchableOpacity>
            )
          }
          contextMenuHidden={true}
        />
      </View>

      <View style={styles.SeparatorView} />

      <View style={styles.AddDefaultMoneyContainer}>
        {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => {
          return (
            <CustomTouchableOpacity
              key={index}
              onPress={() => pushDefaultValue(String(item.amount || item))}
              style={styles.AddDefaultMoneyView}
            >
              <Text style={styles.AddDefaultMoneyText}>
                {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
              </Text>
            </CustomTouchableOpacity>
          )
        })}
      </View>

      <CustomTouchableOpacity style={styles.AddCashButton} onPress={onAddCash}>
        <Text style={styles.AddCashText}>ADD CASH</Text>
      </CustomTouchableOpacity>

      <Text style={styles.DescriptiveText}>
        By clicking on Add Cash you agree that you are 18+ years of age, will play responsibly and abide by PokerBaazi’s
        <Text
          style={styles.DescriptiveRedText}
          onPress={() => {
            navigation.navigate('BrowserView', { uri: config.TERMS_OF_USE, title: 'Terms of Use' })
          }}
        >
          {' '}
          terms and conditions
        </Text>
      </Text>
    </CardView>
  )
})

const ResponsibleGamingCard = () => {

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigateTo = (screenName) => {
    navigation.navigate(screenName)
  }

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigateTo('ResponsibleGaming')}>
      <View style={styles.SpaceBetweenRow}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.CardIconOffsetContainer}>
            <CustomImage source={images['image_lock']} style={styles.CardIconOffset} />
          </View>
          {/* <LockIcon style={styles.CardIconOffset} /> */}
          <View style={styles.ButtonTextContainer}>
            <Text style={styles.OtherGreyStaticText}>Deposit Limits</Text>
            <Text style={styles.OtherGreySubText}>Set your deposit limits</Text>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}

const AddCashView = observer(({ amount }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const indicator = new Animated.Value(0)
  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(Device.screenWidth)

  const { allPromoCards } = store.PromoCardStore
  const { appliedDepositCode } = store.PaymentStore
  const { totalBalance, availableLimit, minimumDeposit } = store.CashierStore
  const { kycRemainingSteps } = store.UserStore

  const featuredPromoCards = allPromoCards.filter(item => item.code && ['MY OFFER', 'FEATURED'].includes(item.couponTag))

  const renderWelcomeCarousel = useCallback(({ item }) => {
    return (
      <OfferListItemNew
        code={item.code}
        minDeposit={item.minDeposit}
        description={item.description}
        coinCriteria={item.coinCriteria}
        expireOn={item.expireOn}
        tournamentName={item.tournamentName}
        couponTag={item.couponTag}
        containerStyle={featuredPromoCards?.length > 1 ? styles.NonFullWidthOffer : styles.FullWidthOffer}
        shouldNavigateToAddCash={false}
      />
    )
  }, [appliedDepositCode])

  return (
    <ScrollView style={styles.ContentContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.CashBalanceHeader}>
        <View style={styles.CashBalanceTitle}>
          <Text style={styles.StaticText}>Cash Balance</Text>
        </View>
        <View style={styles.CashBalanceValue}>
          <Text style={styles.BalanceText}>
            {'\u20B9'}
            {convertNumberToCommasKLC(totalBalance, false, true)}
          </Text>
        </View>
      </View>
      <AddCashCardView amount={amount}/>
      {
        featuredPromoCards?.length ? (
          <>
            <View style={styles.SectionHeader}>
              <View style={styles.SectionHeaderTextContainer}>
                <Text style={styles.SectionMainTitle}>Featured Offers</Text>
              </View>
              <CustomTouchableOpacity onPress={() => navigation.navigate('CashierOffers')}>
                <View style={styles.SectionHeaderRedirectionContainer}>
                  <Text style={styles.SectionRedirectionText}>View All</Text>
                  <SectionRedirection fill={isDark ? '#FFF' : '#000'} width={20} />
                </View>
              </CustomTouchableOpacity>
            </View>
            <View style={styles.FeaturedCarouselContainer}>
              <AnimatedFlatList
                data={featuredPromoCards}
                renderItem={renderWelcomeCarousel}
                horizontal={true}
                contentContainerStyle={styles.FeaturedOffersContainer}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={(width) => { setWholeWidth(width) }}
                onLayout={({ nativeEvent: { layout: { width } } }) => setVisibleWidth(width)}
                scrollEventThrottle={16}
                onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: indicator } } }], { useNativeDriver: true })}
              />
              {featuredPromoCards?.length > 1 && (
                <CustomScrollBar
                  indicator={indicator}
                  visibleWidth={visibleWidth}
                  wholeWidth={wholeWidth}
                  containerWidth={50}
                  indicatorWidth={15}
                />
              )}
            </View>
          </>
        ) : (
          <OffersAndPromotionsCard/>
        )}
      <CardView style={styles.LimitsCardView}>
        <View style={styles.FirstDetailView}>
          <Text style={styles.OtherGreyStaticText}>Minimum Deposit</Text>
          <Text style={styles.AmountText}>
            {'\u20B9'}
            {minimumDeposit}
          </Text>
        </View>

        <View style={styles.SecondDetailView}>
          <Text style={styles.OtherGreyStaticText}>Available Limit</Text>
          <Text style={styles.AmountText}>
            {'\u20B9'}
            {convertNumberToCommasKLC(availableLimit, false, true)}
          </Text>
        </View>
        <View style={styles.ThirdDetailView}>
          <Text style={styles.OtherGreyStaticText}>KYC Status</Text>
          <View style={styles.Row}>
            {kycRemainingSteps.kycRemainingStep ? (
              <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerKycWrapper')} style={styles.completeKYCButton}>
                <Text style={styles.completeKYCText}>COMPLETE KYC</Text>
              </CustomTouchableOpacity>
            ) : null}
            <Text style={[styles.GreenText, !!kycRemainingSteps.kycRemainingStep && { color: colors.palette.yellow00 }]}>
              {!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}
            </Text>
          </View>
        </View>
      </CardView>
      <ResponsibleGamingCard/>
      <View style={styles.PaddingBottom} />
    </ScrollView>
  )
})

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const [isLoading, setLoadingStatus] = useState(false)

  const { isValidateDepositAmountLoading, lastTransaction } = store.PaymentStore
  const { personalInformation, isUpdatingProfileDetails, kycRemainingSteps } = store.UserStore

  const isLastDepositFailed = lastTransaction.paymentStatus?.toLowerCase() === 'failed'

  const showLoader = isLoading || isValidateDepositAmountLoading || isUpdatingProfileDetails
  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'
  const headerTitle = userFirstNameAvailable ? 'Add Cash' : 'Enter Name'

  const {
    couponApplied = isLastDepositFailed ? lastTransaction.appliedDepositCode : '',
    amount = isLastDepositFailed ? lastTransaction.amount : '',
    couponMinDeposit = isLastDepositFailed ? lastTransaction.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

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
      if (!kycRemainingSteps.activeMethod) {
        await store.UserStore.getCashierRelatedData()
      }
      await store.PaymentStore.getAddCashAmountSuggestions(ScreenId)
      await store.PromoCardStore.getPromoCodes(ScreenId, 'all', true)
      setLoadingStatus(false)
    })()
  }, [])

  useEffect(() => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      trackCustomEvent(TRACK_EVENTS.DEPOSIT_NAME_ENTERED, store.AuthStore, {
        clicked_item_text: 'PROCEED'
      },
      )
    }
  }, [personalInformation.firstName])

  useEffect(() => {
    if (couponApplied) {
      store.PaymentStore.updateAppliedDepositCode(couponApplied, couponMinDeposit)
    } else {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
  }, [couponApplied])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={headerTitle} onBackButtonPress={onBackButtonPress}/>
      {
        showLoader
          ? <View style={styles.AbsoluteCenter}><LoadProgress visible={true}/></View>
          : userFirstNameAvailable
            ? <AddCashView amount={amount}/>
            : <UserNameInput/>
      }
    </View>
  )
})
