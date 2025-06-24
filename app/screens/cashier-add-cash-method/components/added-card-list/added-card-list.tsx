import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Animated, Easing, View } from 'react-native'

import { BetterInput, CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScrollableItem } from '@components'
import { getCardImage, getCardType, getCardTypeFormLogo } from '@utils'
import { TransactionSuccessRate, PaymentMethodSections } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { getImage, SVGS } from '@assets'

import { makeStyles } from './added-card-list.styles'

const MaintenanceIcon = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return <CustomImage style={styles.LowSuccessRateImage} source={getImage('warning-white-border')} contentFit={'contain'} />
}

export const BetterCVVInput = ({ shouldShowCVV, updateCvv }: { shouldShowCVV: boolean; updateCvv: (cvv: string) => void }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [cvv, setCvv] = useState('')
  const animatedValue = useRef(new Animated.Value(0)).current
  const [focused, setFocused] = useState(false)
  const onBlur = () => setFocused(false)
  const onFocus = () => setFocused(true)

  const handleCvv = (cvv: string) => {
    setCvv(cvv)
    updateCvv(cvv)
  }
  useEffect(() => {
    if (!shouldShowCVV) { setCvv('') }
    Animated.timing(animatedValue, {
      toValue: shouldShowCVV ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false
    }).start()
  }, [shouldShowCVV])

  return <Animated.View
    style={[
      styles.AddedCardCVVContainer,
      { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 60] }) },
      { opacity: animatedValue }
    ]}
  >
    {
      shouldShowCVV
        ? <BetterInput
          containerStyle={[styles.BetterContainer, styles.CvvBetterContainer, !(focused || cvv.length > 0) && styles.NotFocusedBorderColor]}
          placeholder={'Enter CVV'}
          placeholderStyle={(focused || cvv.length > 0) ? styles.BetterPlaceholderStyleSelected : styles.BetterPlaceholderStyle}
          style={styles.BetterInputStyle}
          isUnderline={false}
          keyboardType={'number-pad'}
          value={cvv}
          returnKeyType={'done'}
          secureTextEntry={true}
          rightIcon={<></>}
          onChangeText={handleCvv}
          autoFocus={false}
          maxLength={4}
          contextMenuHidden={true}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        : null
    }
  </Animated.View >
}
const DashLine = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.DashContainer}>
      {Array(50).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.Dash} />)}
    </View>
  )
}

interface AddedCardListProps {
  cards: any
  onCardCvvChange: (card) => void
  onPayPress: (card) => void
  onDeleteCard: (card) => void
  deletingCard?: string | number
  selectedCashMethod: any
}

export const AddedCardList: React.FunctionComponent<AddedCardListProps> = (props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { cards, selectedCashMethod, onPayPress, onCardCvvChange, onDeleteCard, deletingCard } = props
  const [selectedCard, setSelectedCard] = useState('')
  const paymentModesLowSuccessRate = store.AppStaticConfigStore.cashierConfig?.paymentModesLowSuccessRate || ''

  const updateCvv = (card, cvv) => {
    onCardCvvChange({ ...card, cvv })
  }
  const onTouch = (card) => {
    setSelectedCard(card?.cardNo)
    onPayPress({ ...card, cvv: '' })
  }

  return (
    <>
      {(cards || []).map((card, index) => {
        const SVG = getCardImage(getCardType(card.cardNo) || getCardTypeFormLogo(card.logo))

        const isSelected = selectedCashMethod?.cardNo === card?.cardNo
        const shouldShowCVV = (isSelected && card.cardNo !== '' && card.cardNo === selectedCard)
        const showLoader = deletingCard === card?.paymentOptionId
        const isFluctuating = card?.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
        const isDown = card?.transactionSuccessRate === TransactionSuccessRate.DOWN || paymentModesLowSuccessRate?.includes(PaymentMethodSections.CARD)

        return (
          <View key={`card-${card?.cardNo}`}>
            {index !== 0 ? <DashLine /> : null}
            <ScrollableItem
              optionElement={
                <CustomTouchableOpacity style={styles.DeleteButton} onPress={() => onDeleteCard(card)}>
                  {showLoader
                    ? <ActivityIndicator
                      animating={true}
                      hidesWhenStopped={true}
                      color={colors.palette.white}
                      size="small"
                    />
                    : <CustomImage style={styles.DeleteIcon} source={getImage('image_delete_icon')} />
                  }
                </CustomTouchableOpacity>
              }
              onTouch={() => !isDown && onTouch(card)}
            >
              <View style={[
                isSelected ? styles.AddedCardContainerSelected : styles.AddedCardContainerNotSelected,
                isDown ? styles.disabledMethodStyle : {}
              ]}>
                <View style={styles.AddedCardInfoContainer}>
                  <View style={styles.CardNumberContainer}>
                    <View style={styles.RecommendedIconContainer}>
                      <SVG style={styles.MasterCardImage} />
                      {(isDown || isFluctuating) ? <MaintenanceIcon /> : null}
                    </View>
                    <View style={styles.Flex}>
                      <CustomText style={styles.CardNumberText}>{card.cardNo}</CustomText>
                      {(isDown || isFluctuating) && (
                        <CustomText style={styles.LowSuccessStyle}>
                          {isDown ? 'Currently unavailable' : 'Low success rate'}
                        </CustomText>
                      )}
                      {card?.cvvLessSupport && (
                        <>
                          <CustomView style={styles.VerticalLine} />
                          <CustomText style={styles.SecuredStyle}>Secured</CustomText>
                        </>
                      )}
                    </View>
                    {isSelected ? <SVGS.CheckedIcon /> : null}
                  </View>
                </View>
                <BetterCVVInput shouldShowCVV={shouldShowCVV && !card?.cvvLessSupport} updateCvv={(cvv) => updateCvv(card, cvv)} />
              </View>
            </ScrollableItem>
          </View>
        )
      })}
    </>
  )
}
