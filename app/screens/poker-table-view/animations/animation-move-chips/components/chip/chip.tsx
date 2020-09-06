import React, { memo, useMemo } from 'react'
import { Animated, Text, View } from 'react-native'
import { chipWidth, styles, textWidth } from './chip.style'
import { convertNumberToCommasKLC } from '@utils'
import ChipIcon from './assets/chip.svg'
import { AnimatedPoint } from '../../../../import/get-player-points'

const {
  add,
  divide,
  subtract,
  multiply,
} = Animated

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue

interface Props {
  position?: AnimatedPoint
  positionBank: AnimatedPoint
  animatedBet?: AnimatedValue // 0 - 2
  animatedBank?: AnimatedValue // 0 - 1
  animatedChipMoving?: AnimatedValue // 0 - 1
  amount: number | string
  isActive?: AnimatedValue // 0 - 1
  isBankComponent?: boolean
}

const interpolate = (animatedValue, {
  inputRange: [inputFirst, inputSecond],
  outputRange: [outputFirst, outputSecond],
}) => add(
  outputFirst,
  multiply(
    animatedValue,
    divide(
      subtract(
        outputSecond,
        outputFirst,
      ),
      inputSecond - inputFirst
    )
  )
)

export const Chip: React.FunctionComponent<Props> = memo((props: Props) => {
  const {
    position,
    positionBank,
    animatedBet,
    animatedBank,
    animatedChipMoving,
    amount,
    isActive,
    isBankComponent = false,
  } = props

  if (isBankComponent) {
    const animatedValue = multiply(
      isActive,
      animatedBank,
    )

    return (
      <Animated.View
        style={[
          styles.Container,
          styles.ChipContainer,
          {
            opacity: isActive,
            transform: [
              { translateX: positionBank.x },
              { translateY: positionBank.y },
              {
                scale: multiply(animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.2],
                }), isActive)
              },
            ],
          },
        ]}
      >
        <View style={styles.Image}>
          <ChipIcon />
        </View>
        <Text style={styles.Text}>
          {`${convertNumberToCommasKLC(amount)}  `}
        </Text>
      </Animated.View>
    )
  }
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const animatedCollectionStyles = useMemo(() => {
    const animatedValue = multiply(
      isActive,
      animatedChipMoving,
    )

    return ({
      opacity: animatedValue.interpolate({
        inputRange: [0, 0.7],
        outputRange: [1, 0],
      }),
      transform: [
        {
          translateX: interpolate(animatedValue, {
            inputRange: [0, 1],
            outputRange: [position.x, positionBank.x],
          })
        },
        {
          translateY: interpolate(animatedValue, {
            inputRange: [0, 1],
            outputRange: [position.y, positionBank.y],
          }),
        },
      ],
    })
  }, [animatedChipMoving, isActive, position.x, position.y, positionBank.x, positionBank.y])

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const animatedBetStyle = useMemo(() => {
    const animatedValue = multiply(
      isActive,
      animatedBet,
    )

    const opacity = animatedValue.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [0, 1, 0],
      extrapolate: 'clamp'
    })

    return ({
      background: {
        opacity,
        transform: [
          {
            translateX: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [textWidth, 0],
              extrapolate: 'clamp'
            }),
          },
        ],
      },
      image: {
        opacity,
        transform: [
          {
            translateX: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [textWidth, 0],
              extrapolate: 'clamp'
            }),
          },
          {
            rotate: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: ['180deg', '0deg'],
              extrapolate: 'clamp'
            }),
          },
        ],
      },
      text: {
        opacity: animatedValue.interpolate({
          inputRange: [0.5, 1, 2],
          outputRange: [0, 1, 0],
          extrapolate: 'clamp',
        }),
        transform: [
          {
            translateX: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [chipWidth / 2, 0],
              extrapolate: 'clamp'
            }),
          },
          {
            scale: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1],
              extrapolate: 'clamp'
            })
          },
        ],
      },
    })
  }, [animatedBet, isActive])

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const backgroundAndImage = useMemo(() => (
    <>
      <Animated.View
        style={[
          styles.ChipContainer,
          styles.Background,
          animatedBetStyle.background,
        ]}
      />
      <Animated.View
        style={[
          styles.Image,
          animatedBetStyle.image,
        ]}
      >
        <ChipIcon/>
      </Animated.View>
    </>
  ), [animatedBetStyle.background, animatedBetStyle.image])

  return (
    <Animated.View
      style={[styles.Container, animatedCollectionStyles]}
    >
      {backgroundAndImage}
      <Animated.Text
        style={[styles.Text, animatedBetStyle.text]}
      >
        {`${convertNumberToCommasKLC(amount)} `}
      </Animated.Text>
    </Animated.View>
  )
}, (prevProps, nextProps) => nextProps.amount === prevProps.amount)
