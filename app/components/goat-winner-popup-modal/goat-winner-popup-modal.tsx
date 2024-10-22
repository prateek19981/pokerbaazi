import { Lotties } from '@assets'
import { Button, CustomLottieView, CustomView, SwipeModal } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './goat-winner-popup-modal.styles'

export const GoatWinnerPopupModal = observer(() => {
  const navigation = useNavigation()
  const [isVisible, setIsVisible] = useState(true)
  const store = useStores()

  const translateY = useSharedValue(0)
  const opacity = useSharedValue(0)

  const onPressCheckoutWinners = () => {
    hideModal()
    trackEventCleverTap(TRACK_EVENTS.GOAT_BOTTOM_SHEET_CLICKED, store.AuthStore)
    navigation.navigate('GoatWinners')
  }

  const hideModal = () => {
    store.TournamentWinnersStore.setGoatModalVisibility(false)
    setIsVisible(false)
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

  if (!store.TournamentWinnersStore.showGoatTournamentWinnersModal) {
    return null
  }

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
        <CustomLottieView resizeMode={'contain'} autoPlay={true} loop={false} style={styles.Lottie} source={Lotties.GoatBottomSheet} />
        <Animated.View style={[styles.ButtonContainer, animatedButtonStyle]}>
          <Button titleStyle={styles.Title} onPress={onPressCheckoutWinners} title={'Check them out'} buttonStyle={styles.Button} />
        </Animated.View>
      </CustomView>
    </SwipeModal>
  )
})
