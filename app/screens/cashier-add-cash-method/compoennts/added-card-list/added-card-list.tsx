import React, { useEffect, useRef, useState } from 'react'
import { getCardType, images } from '@utils'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './added-card-list.styles'
import { colors, Icon } from '@theme'
import RadioButtonCheck from '../../assets/radio-button-check.svg'
import { useStores } from '@models'
import { SNACKBAR_STATUS } from '@constants'
import { AMEX, DINERS, DISCOVER, JCB, MAESTRO, MASTER, RUPAY, VISA } from '../../assets/cards'
import { CustomImage, ScrollableItem } from '@components'
import { config } from '@config'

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
            <TextInput autoFocus underlineColorAndroid={colors.palette.transparent} secureTextEntry={true} maxLength={4} keyboardType={'number-pad'} value={cvv} placeholder={'CVV'} style={styles.CVVText} onChangeText={setCvv}/>
          </View>
          <TouchableOpacity onPressIn={onPay} style={styles.PayButton}>
            <Text style={styles.PayButtonText}>PAY</Text>
          </TouchableOpacity>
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
        return (
          <ScrollableItem
            key={`card-${index}`}
            optionElement={
              <TouchableOpacity
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                onPress={() => { onDeleteCard(card) }}
                style={styles.DeleteButton}
              >
                <CustomImage style={styles.DeleteIcon} source={images['image_delete_icon']} />
              </TouchableOpacity>
            }
            onTouch={() => { onTouch(card.cardNo) }}
          >
            <View style={styles.AddedCardContainer}>
              <View style={styles.AddedCardInfoContainer}>
                <View style={styles.CardNumberCntainer}>
                  <View style={styles.CardImageContainer}><SVG style={styles.MasterCardImage}/></View>
                  <Text style={styles.CardNumberText}>{card.cardNo}</Text>
                </View>
                <View
                  style={[
                    styles.RadioButton,
                    {
                      backgroundColor: colors.palette[card.cardNo === selectedCard ? 'green22' : 'white'],
                      borderColor: colors.palette[card.cardNo === selectedCard ? 'green22' : 'greyBB'],
                    }
                  ]}
                >
                  {card.cardNo === selectedCard ? <RadioButtonCheck/> : <View/>}
                </View>
              </View>
              <AnimatedCVVInputBox
                onPayPress={(cvv) => {
                  isPayPressed.current = true
                  if (cvv) {
                    onPayPress({ ...card, cvv })
                  }
                }}
                shouldShow={card.cardNo === selectedCard}
              />
            </View>
          </ScrollableItem>
        )
      })}
    </>
  )
}
