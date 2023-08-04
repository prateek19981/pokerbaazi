import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CustomHorizontalList,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LoadProgress,
  ScreenHeader,
  TinyCarouselReanimated,
} from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { SNACKBAR_STATUS } from '@constants'
import { config } from '@config'

import SectionRedirection from '../lobby-home/assets/section-redirection.svg'
import { OfferListItemNew } from '../cashier-offers/components/offer-list-item-new/offer-list-item-new'

import { makeStyles } from './cashier-add-cash.styles'
import { Loader } from './components/loader/loader'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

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
    store.UserStore.updateProfileDetails({ first_name: firstName, last_name: lastName })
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
        <CustomText style={styles.ButtonText}>PROCEED</CustomText>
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
            <CustomText style={styles.OtherGreyStaticText}>Offers</CustomText>
            <CustomText style={styles.OtherGreySubText}>Deposit codes & offers</CustomText>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}

const AddCashCardView = observer(({ amount, goBackRoute, goBackRouteParams }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [value, onChangeText] = useState(amount + '')
  const [defaultValue, pushDefaultValue] = useState('')

  const { appliedDepositCode, minDepositForAppliedCode, amountSuggestions } = store.PaymentStore
  const { suggestedAddCashAmounts } = store.AppStaticConfigStore
  const { minimumDeposit } = store.CashierStore

  const onAddCash = async () => {
    Keyboard.dismiss()
    store.PaymentStore.updateDepositAmount(parseInt(value))
    // await Storage.save('SHOULD_NOT_SHOW_GST_POPUP', false)
    if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
      store.ToasterStore.showSnackbar({
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.addCashMinimumDepositValidation',
        dynamicValues: { AMOUNT: Math.max(minDepositForAppliedCode, minimumDeposit) },
      })
    } else {
      const isValid = await store.PaymentStore.validateDepositAmount()
      if (isValid) {
        trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore, { amount: store.PaymentStore.amount }, true)
        appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
          clicked_item_text: 'Add Cash',
          deposit_code: appliedDepositCode
        })
        navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      } else {
        appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_FAILED, store.AuthStore, {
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
          leftIcon={<CustomText style={styles.MobilePrefixStaticText}>{'\u20B9'}</CustomText>}
          onChangeText={text => {
            if (/^\d*$/.test(text)) {
              if (text[0] === '0' && text.length > 1) {
                onChangeText(String(Number(text)))
              } else {
                onChangeText(text)
              }
            }
          }}
          setValue={onChangeText}
          defaultValue={defaultValue}
          keyboardType={'number-pad'}
          rightIcon={
            appliedDepositCode ? (
              <View style={styles.CouponView}>
                <CustomText style={styles.CouponCodeText} numberOfLines={1}>{appliedDepositCode}</CustomText>
                <CustomTouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={styles.CrossButtonView}>
                  <Icon name={'header-cross-filled'} size={14} color={colors.inverseBlackWhiteColor} />
                </CustomTouchableOpacity>
              </View>
            ) : (
              <CustomTouchableOpacity onPress={() => navigation.navigate('CashierOffers')}>
                <CustomText style={styles.CouponCodeApplyText}>Apply Offer</CustomText>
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
              <CustomText style={styles.AddDefaultMoneyText}>
                {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
              </CustomText>
            </CustomTouchableOpacity>
          )
        })}
      </View>

      <CustomPressable animated={true} style={styles.AddCashButton} onPress={onAddCash}>
        <CustomText style={styles.AddCashText}>ADD CASH</CustomText>
      </CustomPressable>

      <CustomText style={styles.DescriptiveText}>
        By clicking on Add Cash you agree that you are 18+ years of age, will play responsibly and abide by PokerBaazi’s
        <CustomText
          style={styles.DescriptiveRedText}
          onPress={() => navigation.navigate('BrowserView', { uri: config.TERMS_OF_USE, title: 'Terms of Use' })}
        >
          {' '}
          terms and conditions
        </CustomText>
      </CustomText>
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
            <CustomText style={styles.OtherGreyStaticText}>Deposit Limits</CustomText>
            <CustomText style={styles.OtherGreySubText}>Set your deposit limits</CustomText>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}

const AddCashView = observer(({ amount, goBackRoute, goBackRouteParams }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

  const banners = store?.AppConfigStore?.cashierAddCashBanners

  return (
    <ScrollView style={styles.ContentContainer} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled'>
      <View style={styles.CashBalanceHeader}>
        <View style={styles.CashBalanceTitle}>
          <CustomText style={styles.StaticText}>Cash Balance</CustomText>
        </View>
        <View style={styles.CashBalanceValue}>
          <CustomText style={styles.BalanceText}>
            {'\u20B9'}
            {convertNumberToCommasKLC(totalBalance, false, true)}
          </CustomText>
        </View>
      </View>
      <AddCashCardView amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams}/>
      {banners ? <TinyCarouselReanimated items={banners} from={'CashierAddCash'} showHowToPlay={false} showLb={false} paginationStyle={styles.PaginationStyle} /> : null}
      {
        featuredPromoCards?.length ? (
          <>
            <View style={styles.SectionHeader}>
              <View style={styles.SectionHeaderTextContainer}>
                <CustomText testID='cashier-add-cash-featured-offers-text' style={styles.SectionMainTitle}>Featured Offers</CustomText>
              </View>
              <CustomTouchableOpacity testID='cashier-add-cash-featured-offers-view-all' onPress={() => navigation.navigate('CashierOffers')}>
                <View style={styles.SectionHeaderRedirectionContainer}>
                  <CustomText style={styles.SectionRedirectionText}>View All</CustomText>
                  <SectionRedirection fill={isDark ? '#FFF' : '#000'} width={20} />
                </View>
              </CustomTouchableOpacity>
            </View>
            <CustomHorizontalList
              testID='cashier-add-cash-featured-offers-list'
              data={featuredPromoCards}
              renderItem={renderWelcomeCarousel}
              containerStyle={styles.FeaturedCarouselContainer}
              contentContainerStyle={styles.FeaturedOffersContainer}
              showIndicator={featuredPromoCards?.length > 1}
            />
          </>
        ) : (
          <OffersAndPromotionsCard/>
        )}
      <CardView style={styles.LimitsCardView}>
        <View style={styles.FirstDetailView}>
          <CustomText style={styles.OtherGreyStaticText}>Minimum Deposit</CustomText>
          <CustomText style={styles.AmountText}>
            {'\u20B9'}
            {minimumDeposit}
          </CustomText>
        </View>

        <View style={styles.SecondDetailView}>
          <CustomText style={styles.OtherGreyStaticText}>Available Limit</CustomText>
          <CustomText style={styles.AmountText}>
            {'\u20B9'}
            {convertNumberToCommasKLC(availableLimit, false, true)}
          </CustomText>
        </View>
        <View style={styles.ThirdDetailView}>
          <CustomText style={styles.OtherGreyStaticText}>KYC Status</CustomText>
          <View style={styles.Row}>
            {kycRemainingSteps.kycRemainingStep ? (
              <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerKycWrapper')} style={styles.completeKYCButton}>
                <CustomText style={styles.completeKYCText}>COMPLETE KYC</CustomText>
              </CustomTouchableOpacity>
            ) : null}
            <CustomText style={[styles.GreenText, !!kycRemainingSteps.kycRemainingStep && { color: colors.palette.yellow00 }]}>
              {!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}
            </CustomText>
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

  const { isValidateDepositAmountLoading, paymentStatusInfo } = store.PaymentStore
  const { personalInformation, isUpdatingProfileDetails, kycRemainingSteps } = store.UserStore

  const isLastDepositFailed = paymentStatusInfo.paymentStatus?.toLowerCase() === 'failed'

  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'
  const headerTitle = userFirstNameAvailable ? 'Add Cash' : 'Enter Name'

  const {
    couponApplied = isLastDepositFailed ? paymentStatusInfo.depositCode : '',
    couponMinDeposit = isLastDepositFailed ? paymentStatusInfo.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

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
      if (!kycRemainingSteps.activeMethod) {
        await store.UserStore.getCashierRelatedData()
      }
      await store.CashierStore.getCashierData()
      await store.PaymentStore.getAddCashAmountSuggestions()
      await store.PromoCardStore.getPromoCodes(ScreenId, 'all', true)
      setLoadingStatus(false)
    })()
  }, [])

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
        isLoading
          ? <Loader />
          : userFirstNameAvailable
            ? <AddCashView amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} />
            : <UserNameInput/>
      }
      {isValidateDepositAmountLoading || isUpdatingProfileDetails ? <LoadProgress absoluteCenter={true}/> : null}
    </View>
  )
})
