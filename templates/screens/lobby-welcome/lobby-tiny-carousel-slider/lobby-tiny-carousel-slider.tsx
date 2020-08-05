import React, { memo } from 'react'
import { Text, View } from 'react-native'
import LottieView from 'lottie-react-native'
import { lobbyTinyCarouselStyles as styles } from './lobby-tiny-carousel.styles'

interface Props {
  lotties: any
}

export const LobbyTinyCarouselSlide: React.FunctionComponent<Props> = memo(
  (props: Props) => {
    const { lotties } = props

    const lottiesRef = lotties.map(() => ({
      ref: React.useRef(null),
    }))

    let setTimeOutId

    const playLottie = ref => {
      setTimeOutId = setTimeout(() => ref.play(), 5000)
    }

    React.useEffect(() => {
      lottiesRef[0].ref.current.play()
      return () => clearTimeout(setTimeOutId)
    }, [])

    return (
      <View style={styles.LottieWrapper}>
        {lotties.map((lottie, index) => {
          return (
            <View key={index} style={styles.LottieView}>
              <LottieView
                ref={lottiesRef[index].ref}
                onAnimationFinish={() =>
                  index < 2
                    ? playLottie(lottiesRef[index + 1].ref.current)
                    : playLottie(lottiesRef[0].ref.current)
                }
                style={styles.LottieIcon}
                source={lottie.source}
                loop={false}
              />
              <Text style={styles.LottieLabel}>{lottie.name}</Text>
            </View>
          )
        })}
      </View>
    )
  },
)
