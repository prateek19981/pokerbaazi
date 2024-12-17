import { Lotties } from '@assets'
import { Button, CustomImageBackground, CustomLottieView, CustomView, SwipeModal } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './wpt-winner-popup-modal.styles'
import {images} from '@utils'

export const WPTWinnerPopupModal = observer(() => {
  const navigation = useNavigation()
  // const [isVisible, setIsVisible] = useState(true)
  const store = useStores()

  const translateY = useSharedValue(0)
  const opacity = useSharedValue(0)

  const hideModal = () => {
    store.TournamentWinnersStore.setWPTModalVisibility(false)
    // setIsVisible(false)
  }

  const onPressCheckoutWinners = () => {
    navigation.navigate('WPTWinners')
    trackEventCleverTap(TRACK_EVENTS.WPT_BOTTOM_SHEET_CLICKED, store.AuthStore)
  }

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value
  }))

  const startButtonAnimation = () => {
    translateY.value = withTiming(1, { duration: 500 })
    opacity.value = withTiming(1, { duration: 500 })
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      startButtonAnimation()
    }, 100)

    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={store.TournamentWinnersStore.showWPTTournamentWinnersModal}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.LottieContainer}>
        <CustomLottieView resizeMode={'contain'} autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.WPTBottomSheet} />
        <Animated.View style={[styles.ButtonContainer, animatedButtonStyle]}>
          <Button titleStyle={styles.Title} onPress={onPressCheckoutWinners} title={'Checkout Winners'} buttonStyle={styles.Button} />
        </Animated.View>
      </CustomView>
    </SwipeModal>
  )
})
