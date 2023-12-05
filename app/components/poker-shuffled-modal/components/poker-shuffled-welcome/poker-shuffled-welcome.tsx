import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-welcome.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { CustomLottieView, CustomText, RadialGradientBackground } from '@components'
import { LineExpanding } from '../line-expanding'
import WelcomeLottie from '../../assets/lotties/welcome-shuffled.json'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'
import Animated, {
  FadeInLeft,
  FlipInEasyY,
  SlideInLeft,
} from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

// lottie used
export const PokerShuffledWelcome = observer((props: any) => {
  const store = useStores()
  const { lottieRef } = useLottieReinit(false)

  const { userNickname = '' } = store.AuthStore
  const isPrivate: boolean = props.isPrivate
  const preText = isPrivate
    ? '2023 was filled with action \nand you totally amped up the vibe.'
    : '2023 was as action-packed for us\n as it was for you \n\n Let us show you how'

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
      </View>
      <View style={styles.ContentContainer}>
        <Animated.View entering={SlideInLeft} style={styles.DescriptionContainer}>
          <CustomText style={styles.DescriptionWhiteSmallRegular}>{preText}</CustomText>
        </Animated.View>
        <View style={styles.TitleWithLottieContainer}>
          <View>
            <Animated.View entering={FlipInEasyY.duration(300)} style={styles.PokerbaaziTitleContainer}>
              <View style={styles.FlexGap} />
              <CustomText style={[styles.WelcomePokerbaazi, styles.WidthGap]}>{'PokerBaazi'}</CustomText>
            </Animated.View>
            <Animated.View entering={SlideInLeft.duration(500)}>
              <CustomText style={styles.WelcomeShuffled}>{'Shuffled 2023'}</CustomText>
            </Animated.View>
          </View>
          <Animated.View entering={FadeInLeft.delay(500)} style={styles.WelcomeLottie}>
            <CustomLottieView ref={lottieRef} autoPlay loop={false} source={WelcomeLottie} style={styles.AbsoluteFill} />
          </Animated.View>
        </View>
        <LineExpanding doubleSuits containerStyle={styles.LineContainer} delay={0} duration={1000} />

        {isPrivate ? (
          <Animated.View entering={SlideInLeft.duration(500)} style={styles.UsernameContainer}>
            <CustomText style={styles.DescriptionWhite}>{'Welcome'}</CustomText>
            <CustomText style={styles.DescriptionOrangeBoldBig} numberOfLines={1}>{userNickname}</CustomText>
          </Animated.View>
        ) : null}
      </View>
      {/* corner images */}
      <PokerShuffledWelcomeCorner />
    </View>
  )
})
