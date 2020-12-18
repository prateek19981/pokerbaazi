import * as React from 'react'
import { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './cashier-add-cash.styles'
import OfferIcon from './assets/offer-icon.svg'
import LockIcon from './assets/lock-icon.svg'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, LoadProgress, useToaster } from '../../components'
import { colors, Icon } from '@theme'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const [value, onChangeText] = useState('')
  const [defaultValue, pushDefaultValue] = useState('')
  const [couponApplied, setCoupon] = useState(true)
  const navigation = useNavigation()
  const goBackRoute = route.params?.goBackRoute
  const store = useStores()
  const {
    appliedDepositCode,
    updateAppliedDepositCode,
    updateDepositAmount,
    validateDepositAmount,
    isValidateDepositAmountLoading,
    isDepositValid,
    updateIsDepositValid,
  } = store.PaymentStore

  useToaster(ScreenId, store.PaymentStore)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      if (goBackRoute === 'CashierMain')
        updateAppliedDepositCode(null)
      navigation.navigate(goBackRoute)
    } else {
      navigation.goBack()
    }
  }

  const onAddCash = () => {
    Keyboard.dismiss()
    updateDepositAmount(parseInt(value))
    validateDepositAmount(ScreenId)
  }

  useEffect(() => {
    if (isDepositValid) {
      navigation.navigate('CashierAddCashMethod')
      updateIsDepositValid(false)
    }
  }, [isDepositValid])

  const addCashCardView = () => {
    return (
      <CardView style={styles.MainCardView}>
        <View style={styles.CouponContainer}>
          <BetterInput
            style={styles.TextInput}
            placeholderStyle={styles.TitleStyle}
            containerStyle={styles.BetterInputContainer}
            placeholderY={22}
            maxLength={5}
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
          <Text style={styles.DescriptiveRedText}> Assam, Nagaland, Odisha, Sikkim or Telangana</Text>
        </Text>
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
      <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => {
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <LockIcon style={styles.CardIconOffset} />
            <View style={styles.ButtonTextContainer}>
              <Text style={styles.OtherGreyStaticText}>Responsible Gaming</Text>
              <Text style={styles.OtherGreySubText}>Responsible Gaming</Text>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Add Cash'} onBackButtonPress={onBackButtonPress} />
      {isValidateDepositAmountLoading && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true} />
        </View>
      )}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}
      >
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
          <CardView style={[styles.MainCardView, { marginTop: 16, marginBottom: 16 }]}>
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
          </CardView>
          {offersAndPromotionsCard()}
          {/* {responsibleGamingCard()} */}
          <View style={styles.PaddingBottom} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
