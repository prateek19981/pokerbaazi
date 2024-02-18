import React, { memo, useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import { Icon } from '../icon'
import { CustomFastText } from '../custom-native-components'
import { colors } from '@theme'
import { isNumber } from '@baazi-games/js-common-utils'

import { styles } from './reanimated-slots.styles'

interface ReanimatedSlotProps {
  value: string
  totalSlots: number
  position: number
  charSet: string[]
  size: number
  onAnimationFinish: () => void
}

const defaultCharSet = [ 'S', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'S']

const Icons = {
  S: 'spade'
}

const ReanimatedSlot: React.FunctionComponent<ReanimatedSlotProps> = memo((props) => {
  const { value,totalSlots, position,charSet,  size, onAnimationFinish } = props

  const charSetLength = charSet.length - 1

  const reverse = position % 2 !== 1
  const rotations = totalSlots - position

  const valueNum = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => {
    const translate = -(valueNum.value % charSetLength) * size
    const reverseTranslate = (charSetLength - (valueNum.value % charSetLength)) * size

    return {
      height: size,
      transform: [{ translateY: reverse ? reverseTranslate : translate }]
    }
  }, [])

  useEffect(() => {
    valueNum.value = withSpring(
      charSet.indexOf(value) + rotations * charSetLength,
      { mass: rotations, restSpeedThreshold: 10 },
      (finished) => finished && runOnJS(onAnimationFinish)()
    )
  }, [value])

  return (
    <View style={[styles.AnimatedSplashAmountTextContainer, { height: size, width: size }]}>
      <Reanimated.View style={[reverse && { top: -charSetLength * size }, animatedStyle]}>
        {charSet.map((number: string, index) => (
          <View key={`${number}-${index}`} style={[styles.AnimatedItemContainer, { height: size }]}>
            {
              isNumber(number) ? (
                <CustomFastText key={`${index}`} style={[styles.AnimatedSplashAmountText, {fontSize: size * 0.6}]}>{number}</CustomFastText>
              ) : (
                <Icon key={`${index}`} name={Icons[number]} size={size * 0.7} style={styles.AnimatedSplashAmountText} color={colors.palette.yellowF7} />
              )
            }
          </View>
        ))}
      </Reanimated.View>
    </View>
  )
})

interface ReanimatedSlotsProps {
  value: string
  size?: number
  minSlots?: number
  prefixChar?: string
  charSet?: string[]
  onAnimationEnd?: () => void
}

const ReanimatedSlotsComponent = (props: ReanimatedSlotsProps) => {
  const { value, size = 30, minSlots = 4, prefixChar = 'S', charSet = defaultCharSet, onAnimationEnd } = props

  const animationCount = useRef<number>(0)

  const formattedValue = useMemo(() => {
    const splashValue = `${value || prefixChar}`
    if (splashValue.length < minSlots) {
      return `${prefixChar.repeat(minSlots - splashValue.length)}${splashValue}`
    } else {
      return `${splashValue}`
    }
  }, [value])

  const onAnimationFinish = useRef(() => {
    animationCount.current += 1
    if (animationCount.current === `${formattedValue}`.length) {
      onAnimationEnd?.()
    }
  }).current

  if (!formattedValue) {
    return null
  }

  return (
    <View style={styles.AnimatedSplashAmountContainer}>
      {formattedValue.split('').map((slotNum: string, index) => (
        <ReanimatedSlot
          key={`${index}`}
          position={index}
          value={slotNum}
          size={size}
          totalSlots={formattedValue.length}
          charSet={charSet}
          onAnimationFinish={onAnimationFinish}
        />
      ))}
    </View>
  )
}

export const ReanimatedSlots = memo(ReanimatedSlotsComponent)
