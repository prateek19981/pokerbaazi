import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, FlatList, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CustomImage,
  CustomScrollBar,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { convertNumberToCommasKLC, Device, images, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { config } from '@config'

import Coin from './assets/coin.svg'
import Ticket from './assets/ticket.svg'

import { styles } from './cashier-add-cash.styles'
import { SNACKBAR_STATUS } from '@constants'
import { translate } from '@translate'
import SectionRedirection from '../lobby-home/assets/section-redirection.svg'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const store = useStores()
  const [isLoading, setLoadingStatus] = useState(false)
  const [name, setName] = useState('')
  const { userNickname, userId } = store.AuthStore

  const {
    appliedDepositCode,
    isValidateDepositAmountLoading,
    minDepositForAppliedCode,
    lastTransaction,
    getAddCashAmountSuggestions,
    amountSuggestions,
  } = store.PaymentStore
  const { bannedState, suggestedAddCashAmounts } = store.AppStaticConfigStore
  const { kycRemainingSteps } = store.UserStore
  const { totalBalance, availableLimit, minimumDeposit } = store.CashierStore
  const { allPromoCards } = store.PromoCardStore
  const { showSnackbar } = store.ToasterStore
  const { getProfileDetails, personalInformation, updateProfileDetails, isUpdatingProfileDetails } = store.UserStore
  const isLastDepositFailed = lastTransaction.paymentStatus?.toLowerCase() === 'failed'
  const {
    couponApplied = isLastDepositFailed ? lastTransaction.appliedDepositCode : '',
    amount = isLastDepositFailed ? lastTransaction.amount : '',
    couponMinDeposit = isLastDepositFailed ? lastTransaction.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

  const [value, onChangeText] = useState(amount + '')
  const [defaultValue, pushDefaultValue] = useState('')

  // const featuredPromoCards = allPromoCards.filter(item => item.code && ['MY OFFER', 'FEATURED'].includes(item.couponTag))
  const featuredPromoCards = allPromoCards

  useEffect(() => {
    (async () => {
      setLoadingStatus(true)
      if (!personalInformation.firstName || personalInformation.firstName === 'none') {
        await getProfileDetails(ScreenId, ['personal_info'])
      }
      if (!kycRemainingSteps.activeMethod) {
        await store.UserStore.getCashierRelatedData(ScreenId)
      }
      await getAddCashAmountSuggestions(ScreenId)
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

  const navigateTo = (screenName) => {
    navigation.navigate(screenName)
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    const fullName = name.trim().split(" ")
    const firstName = fullName.splice(0, 1)[0]
    const lastName = fullName.join(" ")
    updateProfileDetails(ScreenId, {
      'first_name': firstName,
      'last_name': lastName
    })
  }

  const handleNameTextChange = (text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }

  const getBannedStateText = () => {
    const states = [...bannedState]
    const length = states.length
    if (states.length > 1) {
      states[length - 2] = states[length - 2] + ' or ' + states[length - 1]
      states.pop()
    }
    return states.join(", ")
  }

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

  const onAddCash = async () => {
    Keyboard.dismiss()
    store.PaymentStore.updateDepositAmount(parseInt(value))
    if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
      showSnackbar({
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.addCashMinimumDepositValidation',
        dynamicValues: { 'AMOUNT': Math.max(minDepositForAppliedCode, minimumDeposit) }
      })
    } else {
      const isValid = await store.PaymentStore.validateDepositAmount(ScreenId)
      if (isValid) {
        trackEventCleverTap(
          translate('trackingEventNames.depositAttempt'),
          userNickname,
          userId,
        )
        navigation.navigate('CashierAddCashMethod')
      }
    }
  }

  const addCashCardView = () => {
    return (
      <CardView style={styles.MainCardView}>
        <View style={styles.CouponContainer}>
          <BetterInput
            style={styles.TextInput}
            placeholderStyle={styles.TitleStyle}
            containerStyle={styles.BetterInputContainer}
            placeholderY={22}
            maxLength={6}
            placeholder='Amount'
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
                  <TouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={styles.CrossButtonView}>
                    <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue04} />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => navigateTo('CashierOffers')}>
                  <Text style={styles.CouponCodeApplyText}>Apply Offer</Text>
                </TouchableOpacity>
              )
            }
            contextMenuHidden={true}
          />
        </View>

        <View style={styles.SeparatorView} />

        <View style={styles.AddDefaultMoneyContainer}>
          {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                onPress={() => pushDefaultValue(String(item.amount || item))}
                style={styles.AddDefaultMoneyView}
              >
                <Text style={styles.AddDefaultMoneyText}>
                  {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.AddCashButton}
          onPress={onAddCash}
        >
          <Text style={styles.AddCashText}>ADD CASH</Text>
        </TouchableOpacity>

        <Text style={styles.DescriptiveText}>
          To play In PokerBaazi, you need to be 18 years or above, and not a resident of
          <Text style={styles.DescriptiveRedText}> {getBannedStateText()}</Text>
        </Text>
      </CardView>
    )
  }

  const offersAndPromotionsCard = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigateTo('CashierOffers')}>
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

  const responsibleGamingCard = () => {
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

  const renderWelcomeCarousel = useCallback(({ item }) => {
    const { code, minDeposit = 0, description, coinCriteria = 0, expireOn, tournamentName, couponTag } = item || {}
    const isExclusive = couponTag === 'MY OFFER'
    return (
      <CardView style={[styles.CarouselCard, featuredPromoCards.length === 1 && { width: Device.screenWidth - 32 }]}>
        <View style={styles.GameTypeBadge}>
          <View style={styles.RibbonLower} />
          <CustomImage source={images[isExclusive ? 'image_exclusive_ribbon_icon' : 'image_ribbon_upper']} style={styles.RibbonUpper}/>
          <Text style={[styles.Ribbon, styles.FeaturedText]}>{ isExclusive ? 'EXCLUSIVE' : 'FEATURED'}</Text>
        </View>
        <View style={styles.ApplyButtonWrapper}>
          <View style={styles.PromoCodeWrapper}>
            <Text style={styles.CodeText}>{code}</Text>
          </View>
          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.ApplyButton} onPress={() => {
            store.PaymentStore.updateAppliedDepositCode(code, minDeposit)
          }}>
            <Text style={styles.ApplyButtonText}>{appliedDepositCode === code ? 'Applied' : 'Apply'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.MinDepositContainer}>
          <Text style={styles.PromoInfoTitleText}>Min Deposit: </Text>
          <Text style={styles.PromoInfoTitleText}>{'\u20B9'}{convertNumberToCommasKLC(minDeposit, false, true)}</Text>
        </View>
        <View style={styles.PromoDescriptionContainer}>
          {tournamentName ? <Ticket/> : <Coin/> }
          <Text numberOfLines={2} style={styles.PromoDescriptionText}>{description}</Text>
        </View>
        <View style={styles.PromoCardBottomContainer}>
          <View style={styles.PromoCardBottomValueContainer}>
            <Text style={styles.PromoInfoTitleText}>Coin Criteria: </Text>
            <Text style={styles.PromoInfoInfoText}>{'\u20B9'}{convertNumberToCommasKLC(coinCriteria, false, true)}</Text>
          </View>
          <View style={styles.PromoCardBottomValueContainer}>
            <Text style={styles.PromoInfoTitleText}>Expiry: </Text>
            <Text style={styles.PromoExpiryText}>
              {moment(expireOn).format('MMM D, yyyy hh:mm A')}
            </Text>
          </View>
        </View>
      </CardView>
    ) }, [appliedDepositCode])

  if (!personalInformation.firstName || personalInformation.firstName === 'none') {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Enter Name'}/>
        {(isUpdatingProfileDetails) && (
          <View style={styles.AbsoluteCenter}>
            <LoadProgress visible={true}/>
          </View>
        )}
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              placeholder={'Full Name'}
              returnKeyType={'done'}
              descriptiveText="Enter your full name as per your official govt. approved document"
              allowSpacedValue={true}
              value={name}
              autoFocus={true}
              onChangeText={handleNameTextChange}
            />
            <TouchableOpacity style={styles.Button} onPress={onSubmit}>
              <Text style={styles.ButtonText}>PROCEED</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </View>
    )
  }

  const indicator = new Animated.Value(0)
  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(Device.screenWidth)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Add Cash'} onBackButtonPress={onBackButtonPress} />
      {isLoading ? (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true} />
        </View>
      ) : (
        <>
          {isValidateDepositAmountLoading && (
            <View style={styles.AbsoluteCenter}>
              <LoadProgress visible={true} />
            </View>
          )}
          <ScrollView style={styles.ContentContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.CashBalanceHeader}>
              <View style={styles.CashBalanceTitle}>
                <Text style={styles.StaticText}>Cash Balance</Text>
              </View>
              <View style={styles.CashBalanceValue}>
                <Text style={styles.BalanceText}>
                  {'\u20B9'}{convertNumberToCommasKLC(totalBalance, false, true)}
                </Text>
              </View>
            </View>
            {addCashCardView()}
            {featuredPromoCards?.length ? (
              <>
                <View style={styles.SectionHeader}>
                  <View style={styles.SectionHeaderTextContainer}>
                      <Text style={styles.SectionMainTitle}>Featured Offers</Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                    onPress={() => navigateTo('CashierOffers')}
                  >
                    <View style={styles.SectionHeaderRedirectionContainer}>
                      <Text style={styles.SectionRedirectionText}>View All</Text>
                      <SectionRedirection fill={'#000'} width={20}/>
                    </View>
                  </TouchableOpacity>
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
                    onScroll={Animated.event(
                      [{ nativeEvent: { contentOffset: { x: indicator } } }],
                      {
                        useNativeDriver: true
                      }
                    )}
                  />
                  <CustomScrollBar
                    indicator={indicator}
                    visibleWidth={visibleWidth}
                    wholeWidth={wholeWidth}
                    containerWidth={50}
                    indicatorWidth={15}
                  />
                </View>
              </>
            ) : offersAndPromotionsCard()}
            <CardView style={styles.LimitsCardView}>
              <View style={styles.FirstDetailView}>
                <Text style={styles.OtherGreyStaticText}>Minimum Deposit</Text>
                <Text style={styles.AmountText}>{'\u20B9'}{minimumDeposit}</Text>
              </View>

              <View style={styles.SecondDetailView}>
                <Text style={styles.OtherGreyStaticText}>Available Limit</Text>
                <Text style={styles.AmountText}>{'\u20B9'}{convertNumberToCommasKLC(availableLimit, false, true)}</Text>
              </View>
              <View style={styles.ThirdDetailView}>
                <Text style={styles.OtherGreyStaticText}>KYC Status</Text>
                <View style={styles.Row}>
                  {kycRemainingSteps.kycRemainingStep ? (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('DrawerKycWrapper')}
                      activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                      style={styles.completeKYCButton}
                    >
                      <Text style={styles.completeKYCText}>COMPLETE KYC</Text>
                    </TouchableOpacity>
                  ) : null}
                  <Text
                    style={[
                      styles.GreenText,
                      !!kycRemainingSteps.kycRemainingStep && {
                        color: colors.palette.yellow00,
                      },
                    ]}
                  >
                    {!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}
                  </Text>
                </View>
              </View>
            </CardView>
            {responsibleGamingCard()}
            <View style={styles.PaddingBottom} />
          </ScrollView>
        </>
      )}
    </View>
  )
})
