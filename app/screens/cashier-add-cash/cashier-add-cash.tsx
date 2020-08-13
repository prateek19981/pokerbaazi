import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Animated,
  Easing,
  InteractionManager,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import CrossIcon from './assets/cross-icon.svg'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { CardView } from '../../components'
import { colors } from '../../../app/theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'

export interface LobbyAddCashScreenProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = () => {
  const [value, onChangeText] = useState('')
  const [couponApplied, setCoupon] = useState(true)
  const _amount = useRef(null)
  const navigation = useNavigation()

  let [isFieldActive, setIsFieldActive] = useState(false)
  const titlePosition = new Animated.Value(isFieldActive ? 1 : 0)
  let [isFieldColorActive, setIsFieldColorActive] = useState(false)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        _amount.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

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

  const addCashCardView = () => {
    return (
      <View style={styles.MainCardView}>
        <View style={styles.CouponContainer}>
          <View style={styles.AnimatedView}>
            <Animated.View
              style={[
                styles.Absolute,
                {
                  transform: [
                    {
                      translateY: titlePosition.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -20],
                      }),
                    },
                    {
                      scale: titlePosition.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 0.7],
                      }),
                    },
                    { perspective: 1000 },
                  ],
                },
              ]}
            >
              <Animated.Text
                style={[
                  styles.TitleStyle,
                  {
                    color: colors.palette.greyB3,
                    opacity: titlePosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0],
                    }),
                  },
                ]}
              >
                Amount
              </Animated.Text>
              <Animated.Text
                style={[
                  styles.TitleStyle,
                  {
                    color: colors.palette.blue4A,
                    opacity: titlePosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 1],
                    }),
                  },
                ]}
              >
                Amount
              </Animated.Text>
            </Animated.View>
            <View style={styles.MobilePrefixContainer}>
              {isFieldActive ? (
                <View style={styles.MobilePrefix}>
                  <Animated.Text
                    style={[
                      styles.MobilePrefixStaticText,
                      {
                        opacity: titlePosition.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 1],
                        }),
                      },
                    ]}
                  >
                    {'\u20B9'}
                  </Animated.Text>
                </View>
              ) : null}

              <TextInput
                style={styles.TextInput}
                maxLength={5}
                ref={_amount}
                underlineColorAndroid={colors.palette.transparent}
                onFocus={handleFocus}
                onBlur={handleBlur}
                value={value.replace(/\s/g, '')}
                returnKeyType={'done'}
                onChangeText={text => {
                  if (/^\d*$/.test(text)) {
                    onChangeText(text)
                  }
                }}
                keyboardType={'number-pad'}
              />
            </View>
          </View>
          {couponApplied ? (
            <View style={styles.CouponView}>
              <Text style={styles.CouponCodeText}>WELCOME100</Text>
              <TouchableOpacity onPress={() => setCoupon(false)} style={styles.CrossButtonView}>
                <CrossIcon style={{ width: 12, height: 12 }}/>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        <View style={styles.SeparatorView}/>

        <View style={styles.AddDefaultMoneyContainer}>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            onPress={() => {
              setTimeout(() => onChangeText('1000'), 100)
              handleFocus()
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}1000</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            onPress={() => {
              setTimeout(() => onChangeText('3000'), 100)
              handleFocus()
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}3000</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            onPress={() => {
              setTimeout(() => onChangeText('5000'), 100)
              handleFocus()
            }}
            style={styles.AddDefaultMoneyView}
          >
            <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}5000</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={BUTTON_ACTIVE_OPACITY}
          style={styles.AddCashButton}
          onPress={() => Keyboard.dismiss()}
        >
          <Text style={styles.AddCashText}>ADD CASH</Text>
        </TouchableOpacity>

        <Text style={styles.DescriptiveText}>
          To play In PokerBaazi, you need to be 18 years or above, and not a resident of
          <Text style={styles.DescriptiveRedText}> Assam, Nagaland, Odisha, Sikkim or Telangana</Text>
        </Text>
      </View>
    )
  }

  const goToOffers = () => {
    navigation.navigate('WebView', {
      uri: 'https://www.pokerbaazi.com/promotions',
      title: 'Offers & Promotions',
    })
  }

  const offersAndPromotionsCard = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={goToOffers}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <OfferIcon style={styles.ButtonIconPosition}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Offers & Promotions</Text>
              <Text style={styles.OtherGreySubText}>View latest offers and promotions</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  const responsibleGamingCard = () => {
    return (
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <LockIcon style={styles.CardIconOffset}/>
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Responsible Gaming</Text>
              <Text style={styles.OtherGreySubText}>Responsible Gaming</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </CardView>
    )
  }

  return (
    <View style={styles.Root}>
      <ScreenHeader title={'Add Cash'}/>
      <ScrollView style={styles.ContentContainer}>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Cash Balance</Text>
          </View>
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
          </View>
        </View>

        {addCashCardView()}
        <View style={[styles.MainCardView, { marginTop: 16, marginBottom: 16 }]}>
          <View style={styles.FirstDetailView}>
            <Text style={styles.OtherGreyStaticText}>Minimum Deposit</Text>
            <Text style={styles.AmountText}>{'\u20B9'}25</Text>
          </View>

          <View style={styles.SecondDetailView}>
            <Text style={styles.OtherGreyStaticText}>Available Limit</Text>
            <Text style={styles.AmountText}>{'\u20B9'}85,000</Text>
          </View>
          <View style={styles.ThirdDetailView}>
            <Text style={styles.OtherGreyStaticText}>KYC Status</Text>
            <Text style={styles.GreenText}>Approved</Text>
          </View>
        </View>
        {offersAndPromotionsCard()}
        {/* {responsibleGamingCard()} */}
        <View style={styles.PaddingBottom}/>
      </ScrollView>
    </View>
  )
}
