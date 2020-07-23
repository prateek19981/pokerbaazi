import * as React from 'react'
import { observer } from 'mobx-react-lite'
import {
  View,
  StatusBar,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Keyboard,
  Animated,
  Easing,
  InteractionManager,
  Platform,
  KeyboardAvoidingView,
} from 'react-native'
import styles from './lobby-add-cash-screen.styles'
import { TouchableFont } from '../../components'
import CardView from 'react-native-cardview'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useRef, useState } from 'react'
import { TouchableCard } from '../../components/touchable-card/touchable-card'
import { Color } from '../../utils/colors'

export interface LobbyAddCashScreenProps {}

const buttonActiveOpacity = 0.6

export const LobbyAddCashScreen: React.FunctionComponent<LobbyAddCashScreenProps> = observer(
  props => {
    const [value, onChangeText] = React.useState('')
    const [couponApplied, setCoupon] = React.useState(true)
    const navigation = useNavigation()
    const _amount = React.useRef(null)
    // const headerHeight = 44 + insets.top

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
        <CardView
          style={[styles.CardView, { height: 273, marginTop: 7, paddingHorizontal: 14 }]}
          cornerOverlap={true}
          cornerRadius={8}
          setClipChildren={true}
          cardElevation={2}
          cardMaxElevation={2}
        >
          <View style={styles.CouponContainer}>
            <View style={styles.AnimatedView}>
              <Animated.View
                style={[
                  { position: 'absolute' },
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
                    { color: Color.GREY_B3, fontSize: 22 },
                    {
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
                    { color: Color.BLUE_4A, fontSize: 22 },
                    {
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
              <View style={{ flexDirection: 'row' }}>
                {isFieldActive ? (
                  <View style={styles.MobilePrefix}>
                    <Animated.Text
                      style={[
                        styles.StaticText,
                        { lineHeight: 30, color: Color.BLUE_04, fontSize: 22 },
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
                  style={[styles.TextInput, { flex: 1 }]}
                  maxLength={5}
                  ref={_amount}
                  underlineColorAndroid={'transparent'}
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
                <TouchableOpacity onPress={() => setCoupon(false)} style={styles.CrossButtonView} />
              </View>
            ) : null}
          </View>

          <View style={styles.SeparatorView} />

          <View style={styles.AddDefaultMoneyContainer}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setTimeout(() => onChangeText('1000'), 100)
                handleFocus()
              }}
              style={styles.AddDefaultMoneyView}
            >
              <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}1000</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setTimeout(() => onChangeText('3000'), 100)
                handleFocus()
              }}
              style={styles.AddDefaultMoneyView}
            >
              <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}3000</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setTimeout(() => onChangeText('5000'), 100)
                handleFocus()
              }}
              style={styles.AddDefaultMoneyView}
            >
              <Text style={styles.AddDefaultMoneyText}>{'\u20B9'}5000</Text>
            </TouchableOpacity>
          </View>

          <TouchableFont
            onPressRelease={() => {
              Keyboard.dismiss()
            }}
            buttonStyle={styles.AddCashButton}
            text={'ADD CASH'}
            textStyle={styles.AddCashText}
          />
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.NextButtonContainer}
            onPress={onSubmit}
            disabled={buttonEnabled}
          >
            <Text style={styles.NextText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.DescriptiveText}>
            To play In PokerBaazi, you need to be 18 years or above, and not a resident of
            <Text style={styles.DescriptiveRedText}>
              {' '}
              Assam, Nagaland, Odisha, Sikkim or Telangana
            </Text>
          </Text>
        </CardView>
      )
    }

    const offerCardView = () => {
      return (
        <CardView
          style={[styles.SmallCardView, { height: 66 }]}
          cornerOverlap={true}
          cornerRadius={8}
          setClipChildren={true}
          cardElevation={2}
          cardMaxElevation={2}
        >
          {/* eslint-disable-next-line @typescript-eslint/no-empty-function */}
          <TouchableCard
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 8 }}
            onCardPress={() => {
              navigation.navigate('Offers')
            }}
          >
            <OfferIcon style={{ marginLeft: 16 }} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.OtherGreyStaticText}>Offers</Text>
              <Text style={styles.OtherGreySubText}>Deposit codes & offers</Text>
            </View>
            <View style={styles.ArrowContainer}>
              <View style={styles.Arrow} />
            </View>
          </TouchableCard>
        </CardView>
      )
    }

    const depositCardView = () => {
      return (
        <CardView
          style={[styles.SmallCardView, { height: 66 }]}
          cornerOverlap={true}
          cornerRadius={8}
          setClipChildren={true}
          cardElevation={2}
          cardMaxElevation={2}
        >
          {/* eslint-disable-next-line @typescript-eslint/no-empty-function */}
          <TouchableCard
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 8 }}
            onCardPress={() => {}}
          >
            <LockIcon style={{ marginLeft: 16 }} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.OtherGreyStaticText}>Deposit Limits</Text>
              <Text style={styles.OtherGreySubText}>Set your deposit limits</Text>
            </View>
            <View style={styles.ArrowContainer}>
              <View style={styles.Arrow} />
            </View>
          </TouchableCard>
        </CardView>
      )
    }

    return (
      <View style={styles.Root}>
        <StatusBar barStyle="light-content" translucent={true} backgroundColor={'transparent'} />
        {/*<LoginHeader*/}
        {/*  title={'Add Cash'}*/}
        {/*  navigation={navigation}*/}
        {/*  style={{*/}
        {/*    zIndex: 1000,*/}
        {/*  }}*/}
        {/*/>*/}
        <KeyboardAvoidingView
          behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{
              justifyContent: 'flex-start',
              marginHorizontal: 15,
              paddingBottom: 113,
            }}
            // bounces={false}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps={'handled'}
          >
            <View style={styles.CashBalanceHeader}>
              <View style={{ flex: 0.5, alignItems: 'flex-start' }}>
                <Text style={styles.StaticText}>Cash Balance</Text>
              </View>
              <View style={{ flex: 0.5, alignItems: 'flex-end' }}>
                <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
              </View>
            </View>

            {addCashCardView()}

            <CardView
              style={[styles.CardView, { height: 113, marginTop: 16 }]}
              cornerOverlap={true}
              cornerRadius={8}
              setClipChildren={true}
              cardElevation={2}
              cardMaxElevation={2}
            >
              <View style={[styles.DetailView, { marginTop: 14 }]}>
                <Text style={styles.OtherGreyStaticText}>Minimum Deposit</Text>
                <Text style={styles.AmountText}>{'\u20B9'}25</Text>
              </View>

              <View style={[styles.DetailView, { marginTop: 17 }]}>
                <Text style={styles.OtherGreyStaticText}>Available Limit</Text>
                <Text style={styles.AmountText}>{'\u20B9'}85,000</Text>
              </View>

              <View style={[styles.DetailView, { marginTop: 16 }]}>
                <Text style={styles.OtherGreyStaticText}>KYC Status</Text>
                <Text style={styles.GreenText}>Approved</Text>
              </View>
            </CardView>
            {offerCardView()}
            {depositCardView()}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    )
  },
)
