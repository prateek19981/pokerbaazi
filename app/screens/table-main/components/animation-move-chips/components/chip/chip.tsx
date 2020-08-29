import React, { memo, useMemo } from 'react'
import { Animated, Image, Text } from 'react-native'
import {
  styles,
  chipWidth,
  textWidth,
} from './chip.style'
import { convertNumberToCommasKLC } from '@utils'

const chipIcon = require('./assets/chip.png')

const {
  add,
  divide,
  subtract,
  multiply,
} = Animated

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue

interface Position {
  x: AnimatedValue,
  y: AnimatedValue
}

interface Props {
  position?: Position
  positionBank: Position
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
        <Image source={chipIcon} style={styles.Image} />
        <Text style={styles.Text}>
          {`${convertNumberToCommasKLC(amount)}  `}
        </Text>
      </Animated.View>
    )
  }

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
  }, [])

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
  }, [])

  const backgroundAndImage = useMemo(() => (
    <>
      <Animated.View
        style={[
          styles.ChipContainer,
          styles.Background,
          animatedBetStyle.background,
        ]}
      />
      <Animated.Image
        source={chipIcon}
        style={[
          styles.Image,
          animatedBetStyle.image,
        ]}
      />
    </>
  ), [])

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
