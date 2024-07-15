import { FunctionComponent, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import React, { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity } from '@components'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { translate } from '@translate'
import { Device, images, trackEventCleverTap, TRACK_EVENTS, animateTiming, PLOTLINE_EVENTS, trackPlotlineEvent } from '@utils'
import { useStores } from '@models'

import mainArrowLottie from './assets/main-arrow.json'
import Circle1 from './assets/Circle1.svg'
import Circle2 from './assets/Circle2.svg'
import Arc from './assets/Arc.svg'

import { styles } from './welcome-user.styles'

interface WelcomeUserProps {}

export const WelcomeUser: FunctionComponent<WelcomeUserProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const proButtonTranslateX = useSharedValue(0, true)
  const begButtonTranslateX = useSharedValue(0, true)
  const proAvatarTranslateY = useSharedValue(0, true)
  const proAvatarOpacity = useSharedValue(0, true)
  const begAvatarTranslateY = useSharedValue(0, true)
  const begAvatarOpacity = useSharedValue(0, true)
  const proButtonScaleBackground = useSharedValue(1, true)
  const begButtonScaleBackground = useSharedValue(1, true)
  const buttonTextOpacity = useSharedValue(1, true)
  const begButtonContainerOpacity = useSharedValue(1, true)
  const circle1Translate = useSharedValue(-1, true)
  const circle2Translate = useSharedValue(-1, true)
  const arcTranslate = useSharedValue(-1, true)
  const lottieRef = useRef(null)
  const { setProPlayerStatus } = store.AppStateStore

  useFocusEffect(() => {
    return async () => {
      await animateTiming(buttonTextOpacity, 1, { duration: 3000 })
      animateTiming(begAvatarOpacity, 1, { duration: 1000 })
      animateTiming(begButtonContainerOpacity, 1, { duration: 1000 })
      animateTiming(proButtonScaleBackground, 1, { duration: 0 })
      animateTiming(begButtonScaleBackground, 1, { duration: 0 })
    }
  })

  const navigateTo = (isProPlayer: boolean) => {
    navigation.navigate('LoadingExperience', { isProPlayer })
  }

  useEffect(() => {
    animateTiming(circle1Translate, 1, { duration: 1500 })
    animateTiming(circle2Translate, 1, { duration: 1500 })
    animateTiming(arcTranslate, 1, { duration: 1200 })
    animateTiming(proButtonTranslateX, 1, { duration: 800 })
    animateTiming(begButtonTranslateX, 1, { duration: 800 }).then(() => {
      animateTiming(proAvatarTranslateY, 1, { duration: 200 })
      animateTiming(begAvatarTranslateY, 1, { duration: 200 })
      animateTiming(proAvatarOpacity, 1, { duration: 500 })
      animateTiming(begAvatarOpacity, 1, { duration: 500 })
    })
  }, [])

  const updateUserExperience = (isExperiencedUser: boolean) => {
    store.UserStore.postUpdateExperiencedUser({ isExperiencedUser })
  }

  const handleEvents = (level: string) => {
    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_POKER_LEVEL_SELECTED, store.AuthStore, {
      level,
    })
    trackPlotlineEvent(PLOTLINE_EVENTS.TUTORIAL_POKER_LEVEL_SELECTED, {
      level,
    })
  }

  const handleProUserStatus = async () => {
    updateUserExperience(true)
    handleEvents('pro')
    animateTiming(buttonTextOpacity, 0, { duration: 100 })
    animateTiming(begAvatarOpacity, 0, { duration: 100 })
    animateTiming(begButtonContainerOpacity, 0, { duration: 100 })
    await animateTiming(proButtonScaleBackground, 8, { duration: 500 })
    setProPlayerStatus(true)
    navigateTo(true)
  }

  const handleBegUserStatus = async () => {
    setProPlayerStatus(false)
    updateUserExperience(false)
    handleEvents('new')

    animateTiming(buttonTextOpacity, 0, { duration: 100 })
    await animateTiming(begButtonScaleBackground, 8, { duration: 500 })
    navigateTo(false)
  }

  const ProButtonContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: interpolate(proButtonTranslateX.value, [0, 1], [-Device.screenWidth / 1.8, 0]),
        },
      ],
    }
  })

  const BegButtonContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: interpolate(begButtonTranslateX.value, [0, 1], [Device.screenWidth / 1.8, 0]),
        },
      ],
      opacity: begButtonContainerOpacity.value,
    }
  })

  const ProAvatarStyle = useAnimatedStyle(() => {
    return {
      opacity: proAvatarOpacity.value,
      transform: [{ translateY: interpolate(proAvatarTranslateY.value, [0, 1], [100, 0]) }],
    }
  })

  const BegAvatarStyle = useAnimatedStyle(() => {
    return {
      opacity: begAvatarOpacity.value,
      transform: [{ translateY: interpolate(begAvatarTranslateY.value, [0, 1], [100, 0]) }],
    }
  })

  const BegButtonScaleBgStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(begButtonScaleBackground.value, [0, 1], [Device.tableHeight / 6.5, 0]) },
        {
          scale: begButtonScaleBackground.value,
        },
      ],
    }
  })

  const ProButtonScaleBgStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(proButtonScaleBackground.value, [0, 1], [Device.tableHeight / 6.5, 0]) },
        {
          scale: proButtonScaleBackground.value,
        },
      ],
    }
  })

  const ButtonTextOpacity = useAnimatedStyle(() => {
    return {
      opacity: buttonTextOpacity.value,
    }
  })

  const Circle1Style = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(circle1Translate.value, [-1, 0, 1], [-Device.tableHeight / 5, 10, 0]) },
        { translateX: interpolate(circle1Translate.value, [-1, 0, 1], [50, -10, 0]) },
      ],
    }
  })

  const Circle2Style = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: interpolate(circle2Translate.value, [-1, 0, 1], [50, -10, 0]) },
        { translateX: interpolate(circle2Translate.value, [-1, 0, 1], [Device.screenWidth / 1.2, -10, 0]) },
      ],
    }
  })

  const ArcStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${interpolate(arcTranslate.value, [-1, 0, 1], [-180, -90, 0])}deg` }],
    }
  })

  useEffect(() => {
    if (!store.isAppMinimized) {
      lottieRef?.current?.play()
    }
  }, [store.isAppMinimized])

  return (
    <View style={styles.Container}>
      <Animated.View style={Circle1Style}>
        <Circle1 style={styles.Circle1} height={40} width={40} />
      </Animated.View>
      <Animated.View style={Circle2Style}>
        <Circle2 style={styles.Circle2} height={40} width={40} />
      </Animated.View>
      <Animated.View style={ArcStyle}>
        <Arc style={styles.Arc} height={250} width={250} />
      </Animated.View>
      <View style={styles.Center}>
        <CustomText style={styles.WelcomeText}>{translate('tutorial.welcome')}</CustomText>
        <CustomImage source={images['image_pokerbaazi']} style={styles.PokerbaaziImage} contentFit={'contain'} />
        <View style={styles.Divider} />
        <CustomText style={styles.BiggestPlatformText}>{translate('tutorial.biggestPlatform')}</CustomText>
        <CustomText style={styles.UnderstandPokerText}>{translate('tutorial.understandPoker')}</CustomText>
        <CustomLottieView
          ref={lottieRef}
          style={styles.MainArrowLottie}
          source={mainArrowLottie}
          resizeMode={'contain'}
          loop={true}
          autoPlay={false}
        />

        <View style={styles.Flex}>
          <View>
            <Animated.View style={ProAvatarStyle}>
              <CustomImage source={images['pro_player_avatar']} style={styles.ProPlayerAvatar} contentFit={'contain'} />
            </Animated.View>
            <CustomTouchableOpacity style={styles.ZIndex} activeOpacity={1} onPress={handleProUserStatus}>
              <Animated.View style={[ProButtonContainerStyle, ProButtonScaleBgStyle]}>
                <CustomImageBackground source={images['pro_player_button']} style={styles.ProPlayerButton} contentFit={'contain'}>
                  <Animated.View style={[styles.Center, ButtonTextOpacity]}>
                    <CustomText style={styles.ButtonText}>{translate('tutorial.pro')}</CustomText>
                    <CustomText style={styles.ButtonSubtitleText}>{translate('tutorial.takeMeToGames').toUpperCase()}</CustomText>
                    <CustomImage source={images['arrow_select']} style={styles.ArrowNext} contentFit={'contain'} />
                  </Animated.View>
                </CustomImageBackground>
              </Animated.View>
            </CustomTouchableOpacity>
          </View>
          <View>
            <Animated.View style={BegAvatarStyle}>
              <CustomImage source={images['beg_player_avatar']} style={styles.BegPlayerAvatar} contentFit={'contain'} />
            </Animated.View>
            <CustomTouchableOpacity style={styles.ZIndex} activeOpacity={1} onPress={handleBegUserStatus}>
              <Animated.View style={[BegButtonContainerStyle, BegButtonScaleBgStyle]}>
                <CustomImageBackground source={images['beg_player_button']} style={styles.BegPlayerButton} contentFit={'contain'}>
                  <Animated.View style={[styles.Center, ButtonTextOpacity]}>
                    <CustomText style={styles.ButtonText}>{translate('tutorial.beg')}</CustomText>
                    <CustomText style={styles.ButtonSubtitleText}>{translate('tutorial.startMyTutorial').toUpperCase()}</CustomText>
                    <CustomImage source={images['arrow_select']} style={styles.ArrowNext} contentFit={'contain'} />
                  </Animated.View>
                </CustomImageBackground>
              </Animated.View>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )
})
