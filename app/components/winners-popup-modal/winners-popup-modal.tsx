import { Lotties } from '@assets'
import { Button, CustomLottieView, CustomView, SwipeModal } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './winners-popup-modal.styles'
import { TRACK_EVENTS } from '../../screens/winners/Events/events'
import { popupModalConfig } from '../../screens/winners/Config/winners-config'

export const WinnersPopupModal = observer(() => {
  const navigation = useNavigation()
  const [isVisible, setIsVisible] = useState(true)
  const store = useStores()

  const translateY = useSharedValue(0)
  const opacity = useSharedValue(0)

  const hideModal = (): void => {
    store.TournamentWinnersStore.setConfigModalVisibility(false)
    setIsVisible(false)
  }

  const onPressCheckoutWinners = (): void => {
    navigation.navigate('Winners')
    hideModal()
    trackEventCleverTap(TRACK_EVENTS.WINNERS_BOTTOM_SHEET_CLICKED, store.AuthStore)
  }

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value
  }))

  const startButtonAnimation = (): void => {
    translateY.value = withTiming(1, { duration: 500 })
    opacity.value = withTiming(1, { duration: 500 })
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      startButtonAnimation()
    }, 100)

    return (): void  => clearTimeout(timeoutId)
  }, [])

  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.LottieContainer}>
        <CustomLottieView resizeMode={'contain'} autoPlay={true} loop={false} style={styles.Lottie} source={Lotties[popupModalConfig.lottie]} />
        <Animated.View style={[styles.ButtonContainer, animatedButtonStyle]}>
          <Button titleStyle={[styles.Title, {color: popupModalConfig.buttonTextColor}]} onPress={onPressCheckoutWinners} title={'Checkout Winners'} buttonStyle={[styles.Button, {backgroundColor: popupModalConfig.buttonColor}]} />
        </Animated.View>
      </CustomView>
    </SwipeModal>
  )
})
