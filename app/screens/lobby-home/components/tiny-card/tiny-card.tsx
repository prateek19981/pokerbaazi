import React, { memo, useEffect, useRef } from 'react'
import { Text, View, TouchableOpacity, Linking } from 'react-native'
import { DrawerActions, TabActions, useIsFocused, useNavigation, useFocusEffect } from '@react-navigation/native'

import { LottieView } from '../../../../components'

import { styles } from './tiny-card.styles'
import presets from './tiny-card.presets'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { deeplinkNavigate } from '@utils'

interface Props {
  preset: string
}

export const TinyCard: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const { preset } = props

    const lotties = presets[preset]
    const timer = useRef<any>()

    const navigation = useNavigation()

    const lottiesRef = lotties.map(() => ({
      // eslint-disable-next-line react-hooks/rules-of-hooks
      ref: useRef(null),
    }))

    const playLottie = (ref) => {
      timer.current = setTimeout(() => ref.play(), 5000)
    }

    // useEffect(() => {
    //   if (lottiesRef[0]) {
    //     lottiesRef[0].ref.current.play()
    //   }
    //
    //   return () => clearTimeout(timer.current)
    // }, [lottiesRef])

    return (
      <View style={styles.Container}>
        {lotties.map((lottie, index) => {
          return (
            <TouchableOpacity key={`lottie-${index}`} onPress={() => deeplinkNavigate(navigation, lottie)} activeOpacity={0.6}>
              <View key={index} style={styles.LottieView}>
                {/* <LottieView */}
                {/*  ref={lottiesRef[index].ref} */}
                {/*  onAnimationFinish={() => */}
                {/*    index < 2 */}
                {/*      ? playLottie(lottiesRef[index + 1].ref.current) */}
                {/*      : playLottie(lottiesRef[0].ref.current) */}
                {/*  } */}
                {/*  style={styles.LottieIcon} */}
                {/*  source={lottie.source} */}
                {/*  loop={false} */}
                {/* /> */}
                <CustomImage style={styles.TinyCarouselImage} source={lottie.imageSource} />
                <Text style={styles.LottieLabel}>{lottie.name}</Text>
              </View>
            </TouchableOpacity>
          )
        })}
      </View>
    )
  },
)
