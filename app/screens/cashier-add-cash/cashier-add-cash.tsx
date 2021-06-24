import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { Keyboard, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, CustomImage, LoadProgress, RNSnapCarousel } from '../../components'
import { colors, Icon } from '@theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import moment from 'moment'
import Coin from './assets/coin.svg'
import Ticket from './assets/ticket.svg'

const ScreenId = 'Cashier.AddCash'
const { Carousel, Pagination } = RNSnapCarousel

export interface LobbyAddCashScreenProps {
  route
}

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const [value, onChangeText] = useState('')
  const [defaultValue, pushDefaultValue] = useState('')
  const [couponApplied, setCoupon] = useState(true)
  const navigation = useNavigation()
  const goBackRoute = route.params?.goBackRoute
  const coupanApplied = route.params?.coupanApplied
  const goBackRouteParams = route.params?.goBackRouteParams
  const store = useStores()
  const {
    appliedDepositCode,
    updateAppliedDepositCode,
    updateDepositAmount,
    validateDepositAmount,
    isValidateDepositAmountLoading,
    isDepositValid,
    updateIsDepositValid,
    setError,
    updateMinDepositForApplyiedCode,
    minDepositForApplyiedCode
  } = store.PaymentStore

  const { kycRemainingSteps, isLoadingProfileDetails } = store.UserStore

  const {
    totalBalance,
    availableLimit,
    minimumDeposit
  } = store.CashierStore
  const { getPromoCodes, isPromoCodesLoading, allPromoCards } = store.PromoCardStore
  const featuredPromoCards = allPromoCards.filter(item => item.couponTag === 'FEATURED')

  useEffect(() => {
    (async () => {
      await getPromoCodes(ScreenId, 'other_offers', true)
    })()
    if (!coupanApplied) {
      updateAppliedDepositCode(null)
    }
  }, [])

  useEffect(() => {
    if (isDepositValid) {
      navigation.navigate('CashierAddCashMethod')
      updateIsDepositValid(false)
    }
  }, [isDepositValid])

  const onBackButtonPress = () => {
    if (goBackRoute) {
      if (goBackRoute === 'Cashier') {
        updateAppliedDepositCode(null)
      }
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    if (coupanApplied) {
      updateAppliedDepositCode(null)
    }
    navigation.goBack()
  }

  const onAddCash = () => {
    Keyboard.dismiss()
    updateDepositAmount(parseInt(value))
    if (+value < minimumDeposit || +value < minDepositForApplyiedCode) {
      setError(ScreenId, 'accountApi.addCashMinimumDepositValidation', { 'AMOUNT': Math.max(minDepositForApplyiedCode, minimumDeposit) })
    } else {
      validateDepositAmount(ScreenId)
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
                  <TouchableOpacity onPress={() => updateAppliedDepositCode('')} style={styles.CrossButtonView}>
                    <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue04} />
                  </TouchableOpacity>
                </View>
              ) : null
            }
            contextMenuHidden={true}
          />
        </View>

        <View style={styles.SeparatorView} />

        <View style={styles.AddDefaultMoneyContainer}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              setTimeout(() => pushDefaultValue('1000'), 100)
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}1000</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              setTimeout(() => pushDefaultValue('3000'), 100)
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}3000</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              setTimeout(() => pushDefaultValue('5000'), 100)
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}5000</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.AddCashButton}
          onPress={onAddCash}
        >
          <Text style={styles.AddCashText}>ADD CASH</Text>
        </TouchableOpacity>

        <Text style={styles.DescriptiveText}>
          To play In PokerBaazi, you need to be 18 years or above, and not a resident of
          <Text style={styles.DescriptiveRedText}> Odisha, Tamilnadu, Andhra Pradesh, Telangana, Assam or Gujarat</Text>
        </Text>
      </CardView>
    )
  }

  const goToOffers = () => { navigation.push('CashierOffers') }
  const goToDeopsitLimits = () => { navigation.navigate('ResponsibleGaming') }

  const offersAndPromotionsCard = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToOffers}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.SpaceBetweenRow}>
            <OfferIcon style={styles.ButtonIconPosition} />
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToDeopsitLimits}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.SpaceBetweenRow}>
            <LockIcon style={styles.CardIconOffset} />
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

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => {
      return (<View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>)
    },
    [],
  )

  const renderWelcomeCarousel = useCallback(({ item }) => {
    const { code, minDeposit = 0, description, coinCriteria = 0, expireOn, tournamentName } = item || {}
    return (
      <CardView style={styles.CarouselCard}>
        <View style={styles.GameTypeBadge}>
          <View style={styles.RibbonLower} />
          <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
          <Text style={[styles.Ribbon, styles.FeaturedText]}>FEATURED</Text>
        </View>
        <View style={styles.ApplyButtonWapper}>
          <View style={styles.PromoCodeWrapper}>
            <Text style={styles.CodeText}>{code}</Text>
          </View>
          <TouchableOpacity style={styles.ApplyButton} onPress={() => {
            updateMinDepositForApplyiedCode(minDeposit)
            updateAppliedDepositCode(code)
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
          <Text style={styles.PromoDescriptionText}>{description}</Text>
        </View>
        <View style={styles.PromoCardBottomContainer}>
          <View style={styles.PromoCardBottomValueContainer}>
            <Text style={styles.PromoInfoTitleText}>Coin Criteria: </Text>
            <Text style={styles.PromoInfoInfoText}>{'\u20B9'}{convertNumberToCommasKLC(coinCriteria, false, true)}</Text>
          </View>
          <View style={styles.PromoCardBottomValueContainer}>
            <Text style={styles.PromoInfoTitleText}>Expiry: </Text>
            <Text style={styles.PromoExpityText}>
              {moment(expireOn).format('MMM D, yyyy hh:mm A')}
            </Text>
          </View>
        </View>
      </CardView>
    ) }, [appliedDepositCode])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Add Cash'} onBackButtonPress={onBackButtonPress} />
      {isPromoCodesLoading ? (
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
            {featuredPromoCards && featuredPromoCards.length > 0 && (
              <View style={styles.FeaturedOffersContainer}>
                <Text style={styles.CouponSectionText}>Featured Coupons</Text>
                <Carousel
                  layout={'stack'}
                  data={featuredPromoCards}
                  sliderWidth={Device.screenWidth}
                  itemWidth={Device.screenWidth}
                  renderItem={renderWelcomeCarousel}
                  vertical={false}
                  autoplay={true}
                  autoplayDelay={3000}
                  autoplayInterval={3000}
                  inactiveSlideOpacity={0.5}
                  inactiveSlideScale={1}
                  loop={true}
                />
              </View>
            )}
            <CardView style={[styles.MainCardView, { marginTop: 16, marginBottom: 16 }]}>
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
                <Text style={[styles.GreenText, !!kycRemainingSteps.kycRemainingStep && {
                  color: colors.palette.yellow00
                }]}>{!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}</Text>
              </View>
            </CardView>
            {offersAndPromotionsCard()}
            {responsibleGamingCard()}
            <View style={styles.PaddingBottom} />
          </ScrollView>
        </>
      )}
    </View>
  )
})
