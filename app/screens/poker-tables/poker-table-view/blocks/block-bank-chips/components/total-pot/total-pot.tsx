import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomText } from '@components'
import { styles } from './total-pot.styles'
import { useStores } from '@models'
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Pressable, TextInput, TextInputProps } from 'react-native'

export interface TotalPotRef {
  updateTotalPotAmount: (animate: boolean, totalPotAmount: number, hidePot?: boolean) => void
  reset: () => void
}

export interface TotalPotProps {
  ref: Ref<TotalPotRef>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

const TotalPotComponent = forwardRef((props: TotalPotProps, ref: Ref<TotalPotRef>) => {

  const store = useStores()

  const [isBB, setIsBB] = useState(false)
  const potDataRef = useRef({
    potAmount: '',
    isBB: false
  })

  const amountText = useSharedValue<string>('', true)
  const visibility = useSharedValue<number>(0, true)

  const textAnimatedProps = useAnimatedProps(() => {
    return { text: amountText.value } as TextInputProps
  })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value
    }
  })

  const setTotalPotAmount = useRef((amount) => {

    const reset = ['', '0BB', 0, '0'].includes(amount)

    if (reset) {
      visibility.value = 0
      potDataRef.current.potAmount = amount
      amountText.value = ''
    } else {
      const isBB = String(amount).includes('BB')

      if (potDataRef.current.potAmount !== amount) {
        potDataRef.current.potAmount = amount
        amountText.value = String(amount).replace('BB', '')
      }

      if (potDataRef.current.isBB !== isBB) {
        potDataRef.current.isBB = isBB
        setIsBB(isBB)
      }
      visibility.value = 1
    }

  }).current

  useImperativeHandle(ref, () => ({
    updateTotalPotAmount: (animate, amount, hidePot) => {
      if (!amount) return null
      setTotalPotAmount(amount)
    },

    reset: () => {
      setTotalPotAmount('')
    },

  }))

  console.log('Re-Render Total Pot')

  return (
    <AnimatedPressable key={'total-pot-amount'} style={[styles.TotalPotContainer, animatedStyle]} onPress={store.PokerTables.formatBalance}>
      <CustomText style={styles.Pot}>Pot</CustomText>
      <AnimatedTextInput pointerEvents={'none'} animatedProps={textAnimatedProps} style={styles.TotalPot} editable={false} underlineColorAndroid={null}>
        {isBB ? <CustomText style={styles.AmountBB}>BB</CustomText> : null}
      </AnimatedTextInput>
    </AnimatedPressable>
  )
})

export const TotalPot = memo(TotalPotComponent)
