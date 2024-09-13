import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { Pressable } from 'react-native'

import { CustomFastText, CustomImage, CustomView } from '@components'
import { useStores } from '@models'

import { styles } from './total-pot.styles'
import { getImage } from '@assets'

export interface TotalPotRef {
  animateSplashPot: (duration?: number) => void
  updateTotalPotAmount: (amount: string, splashAmount: string, isBombPot: boolean) => void
  reset: () => void
}

// export interface TotalPotProps {
// }

const InitialBankData = {
  isBombPot: false,
  bankAmount: '',
  splashPotAmount: '',
  isBB: false
}

const ANGLE_INPUT = [0, 0.5, 1, 1.5, 2]
const ANGLE_OUTPUT = [0, 7.5, 0, -7.5, 0]
const ANIMATION_DURATION = 1400

const SplashPotPlus = memo(() => (
  <CustomView style={styles.SplashPotPlusContainer}>
    <CustomFastText style={styles.SplashPotPlusText}>+</CustomFastText>
  </CustomView>
))

const TotalPotComponent = forwardRef((_, ref: Ref<TotalPotRef>) => {

  const store = useStores()

  const [bank, setBank] = useState(InitialBankData)
  const splashAnimatedValue = useSharedValue(0)

  const splashPotContainerStyle = useAnimatedStyle(() => {
    const angle = interpolate(splashAnimatedValue.value % 2, ANGLE_INPUT, ANGLE_OUTPUT)
    return {
      transform: [
        { scale: interpolate(splashAnimatedValue.value, [0, 4, 8], [1, 1.08, 1]) },
        { rotate: `${angle}deg` }
      ]
    }
  })

  const updateTotalPotAmount = useRef((amount: string, splashAmount: string, isBombPot: boolean = false) => {
    const isBB = String(amount).includes('BB')
    const bankAmount = String(amount).replace('BB', '')
    const splashPotAmount = String(splashAmount).replace('BB', '')
    setBank({ isBombPot, bankAmount, splashPotAmount, isBB })
  }).current

  const reset = useRef(() => {
    updateTotalPotAmount('', '')
    splashAnimatedValue.value = withTiming(0, { duration: 10 })
  }).current

  const animateSplashPot = useCallback((duration: number = ANIMATION_DURATION): void => {
    if (bank.splashPotAmount) {
      splashAnimatedValue.value = 0
      splashAnimatedValue.value = withDelay(1000, withTiming(8, { duration }, () => {
        splashAnimatedValue.value = 0
      }))
    }
  }, [bank.splashPotAmount])

  useEffect(() => {
    if (bank.splashPotAmount) {
      animateSplashPot()
    }
  }, [bank.splashPotAmount])

  useImperativeHandle(ref, () => ({ animateSplashPot, updateTotalPotAmount, reset }))

  if (!bank.bankAmount || bank.bankAmount === '0') {
    return null
  }

  return (
    <Pressable style={styles.CombinedPotContainer} onPress={store.PokerTables.formatBalance}>
      <CustomView key={'total-pot-amount'} style={[styles.TotalPotContainer, bank.isBombPot && styles.TotalBombPotContainer]}>
        {bank.isBombPot
          ? <CustomView style={styles.BombPotIconContainer}>
            <CustomImage contentFit={'contain'} source={getImage('bomb_pot_bomb_icon')} style={styles.BombPotIcon} />
          </CustomView>
          : null}
        <CustomFastText style={styles.Pot}>Pot</CustomFastText>
        <CustomFastText style={styles.TotalPot}>
          {bank.bankAmount}
          {bank.isBB ? <CustomFastText style={[styles.TotalPot, styles.AmountBB]}>BB</CustomFastText> : null}
        </CustomFastText>
      </CustomView>
      {(bank.splashPotAmount && bank.splashPotAmount !== '0')
        ? (
          <CustomView style={styles.SplashPotParentContainer}>
            <SplashPotPlus />
            <Reanimated.View key={'splash-pot-amount'} style={[styles.TotalPotContainer, styles.SplashPotContainer, splashPotContainerStyle]}>
              <CustomFastText style={[styles.Pot, styles.SplashPot]}>Splash</CustomFastText>
              <CustomFastText style={styles.TotalPot}>
                {bank.splashPotAmount}
                {bank.isBB ? <CustomFastText style={[styles.TotalPot, styles.AmountBB]}>BB</CustomFastText> : null}
              </CustomFastText>
            </Reanimated.View>
          </CustomView>
        )
        : null
      }
    </Pressable>
  )
})

export const TotalPot = memo(TotalPotComponent)
