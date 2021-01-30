import React, { memo, useEffect, useRef } from 'react'
import { Text, View, TouchableOpacity, Linking } from 'react-native'
import { DrawerActions, TabActions, useIsFocused, useNavigation, useFocusEffect } from '@react-navigation/native'

import { LottieView } from '../../../../components'

import { styles } from './tiny-card.styles'
import presets from './tiny-card.presets'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { GameListType } from '../../../../models/constants'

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

    const handleRedirection = (lottie) => {
      if (lottie.redirectionType && lottie.redirectionType === 'screen') {
        navigation.navigate(lottie.redirectionUrl)
      } else if (lottie.redirectionType && lottie.redirectionType === 'browser') {
        if (lottie.redirectionParams && lottie.redirectionParams.browserRedirection && lottie.redirectionParams.browserRedirection === 'internal') {
          navigation.navigate('BrowserView', {
            uri: lottie.redirectionUrl,
            title: lottie.name,
          })
        } else {
          Linking.openURL(lottie.redirectionUrl).then()
        }
      } else if (lottie.redirectionType && lottie.redirectionType === 'game-listing') {
        if (lottie.redirectionParams && lottie.redirectionParams.gameType) {
          if (lottie.redirectionParams.gameType === 'CASH') {
            navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
          } else if (lottie.redirectionParams.gameType === 'TOURNAMENT' && lottie.redirectionParams.subGameType) {
            navigation.navigate('HomeTourney', { 'tab': lottie.redirectionParams.subGameType })
          } else if (lottie.redirectionParams.gameType === 'FREEROLL' && lottie.redirectionParams.subGameType) {
            navigation.navigate('HomePracticeGames', { 'tab': lottie.redirectionParams.subGameType })
          }
        }
      }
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
            <TouchableOpacity key={`lottie-${index}`} onPress={() => handleRedirection(lottie)} activeOpacity={0.6}>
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
