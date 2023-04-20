import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CustomImage, CustomText, CustomTextInput, CustomTouchableOpacity, Icon, ScrollableItem } from '@components'
import { getCardType, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { SNACKBAR_STATUS } from '@constants'

import { AMEX, DINERS, DISCOVER, JCB, MAESTRO, MASTER, RUPAY, VISA } from '../../assets/cards'

import { makeStyles } from './added-card-list.styles'

const cardTypeImage = (type) => {
  switch (type) {
    case 'visa': return VISA
    case 'mastercard': return MASTER
    case 'american-express': return AMEX
    case 'discover': return DISCOVER
    case 'jcb': return JCB
    case 'maestro': return AMEX
    case 'rupay': return RUPAY
    case 'diners': return DINERS
    default: return MAESTRO
  }
}

const AnimatedCVVInputBox = ({ shouldShow, onPayPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(0)).current
  const [cvv, setCvv] = useState('')
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: shouldShow ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [shouldShow])

  const onPay = () => {
    if (/^[0-9]{3,4}$/.test(cvv)) {
      onPayPress(cvv)
    } else {
      onPayPress()
      showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
    }
  }

  return (
    <Animated.View style={[
      styles.AddedCardCVVContainer,
      { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 50] }) },
      { opacity: animatedValue },
    ]}>
      {shouldShow && (
        <>
          <View style={styles.CVVTextContainer}>
            <CustomTextInput
              autoFocus={true}
              underlineColorAndroid={colors.palette.transparent}
              secureTextEntry={true}
              maxLength={4}
              keyboardType={'number-pad'}
              value={cvv}
              placeholder={'CVV'}
              style={styles.CVVText}
              onChangeText={setCvv}
              placeholderTextColor={colors.palette.greyBF}
            />
          </View>
          <CustomTouchableOpacity style={styles.PayButton} onPressIn={onPay}>
            <CustomText style={styles.PayButtonText}>PAY</CustomText>
          </CustomTouchableOpacity>
        </>
      )}
    </Animated.View>
  )
}

interface AddedCardListProps {
  cards: any
  onPayPress: (info) => void
  onDeleteCard: (info) => void
}

export const AddedCardList: React.FunctionComponent<AddedCardListProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { cards, onPayPress, onDeleteCard } = props
  const [selectedCard, setSelectedCard] = useState('')
  const expendedCard = useRef('')
  const isPayPressed = useRef(false)
  const onTouch = (cardNumber) => {
    if (!isPayPressed.current) {
      expendedCard.current = expendedCard.current === cardNumber ? '' : cardNumber
      setSelectedCard(expendedCard.current)
    }
    isPayPressed.current = false
  }

  return (
    <>
      {(cards || []).map((card, index) => {
        const typeOfCard = getCardType(card.cardNo)
        const SVG = cardTypeImage(typeOfCard)
        let shouldShow = false
        if (card.cardNo !== "" && card.cardNo === selectedCard) {
          shouldShow = true
        }
        return (
          <View key={`card-${index}`}>
            <ScrollableItem
              optionElement={
                <CustomTouchableOpacity
                  style={styles.DeleteButton}
                  onPress={() => {
                    onDeleteCard(card)
                  }}
                >
                  <CustomImage style={styles.DeleteIcon} source={images['image_delete_icon']} />
                </CustomTouchableOpacity>
              }
              onTouch={() => {
                onTouch(card.cardNo)
              }}
            >
              <View style={styles.AddedCardContainer}>
                <View style={styles.AddedCardInfoContainer}>
                  <View style={styles.CardNumberContainer}>
                    <View style={styles.RecommendedIconContainer}>
                      <SVG style={styles.MasterCardImage} />
                    </View>
                    <View style={styles.Flex}>
                      <CustomText style={styles.CardNumberText}>{card.cardNo.replace(/^.{4}/g, 'XXXX')}</CustomText>
                    </View>
                  </View>
                </View>
                <AnimatedCVVInputBox
                  onPayPress={(cvv) => {
                    isPayPressed.current = true
                    if (cvv) {
                      onPayPress({ ...card, cvv })
                    }
                  }}
                  shouldShow={shouldShow}
                />
              </View>
            </ScrollableItem>
            <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DashedBorder}>
              - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
              - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
              - -
            </CustomText>
          </View>
        )
      })}
    </>
  )
}
