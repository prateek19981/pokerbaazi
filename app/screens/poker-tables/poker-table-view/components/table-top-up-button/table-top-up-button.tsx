import { Lotties } from '@assets'

import { CustomFastText, CustomLottieView, CustomView } from '@components'
import { PokerTableType } from '@models'
import MaskedView from '@react-native-masked-view/masked-view'
import { convertNumberToCommasKLC } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { forwardRef, JSX, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, TextStyle } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { TableTopUpIconRef, TopUpIcon } from './components/top-up-icon'
import { ANIMATION_DURATION, CHIPS_OFFLOAD_AMOUNT_RANGE, CHIPS_OFFLOAD_INPUT_RANGE } from './table-top-up-button.constants'
import { styles } from './table-top-up-button.styles'

interface TableTopUpButtonProps {
  table: PokerTableType
  sharedComponents: SharedComponentsRef
}

export interface TableTopUpButtonRef {
  topUpSuccess?: () => void
}

interface IGradientText {
  children: string
  style: StyleProp<TextStyle>
}

const GradientText = (props: IGradientText): JSX.Element => (
  <MaskedView maskElement={<CustomFastText {...props} />}>
    <LinearGradient colors={['#FDED47', '#FFE988', '#FFD366', '#FAE34D']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
      <CustomFastText {...props} style={[props.style, styles.GradientText]} />
    </LinearGradient>
  </MaskedView>
)

export const TableTopUpButton = observer(forwardRef((props: TableTopUpButtonProps, ref: Ref<TableTopUpButtonRef>) => {

  const { table, sharedComponents } = props

  const [transferredChips, setTransferredChips] = useState<number>(0)
  const chipsOffloadValue = useSharedValue(0, true)
  const topUpIconRef = useRef<TableTopUpIconRef | null>(null)

  const topUpSuccess = useRef(() => {
    topUpIconRef.current?.topUpSuccess()
  }).current

  const onAnimationLoaded = useRef((): void => {
    chipsOffloadValue.value = withTiming(1, { duration: ANIMATION_DURATION }, (finished) => {
      if (finished) {
        chipsOffloadValue.value = withDelay(
          ANIMATION_DURATION,
          withTiming(2, { duration: ANIMATION_DURATION }, (finishedTwice) => {
            if (finishedTwice) {
              chipsOffloadValue.value = withSpring(3, { duration: ANIMATION_DURATION })
            }
          })
        )
      }
    })
  }).current

  const offloadAmountContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(chipsOffloadValue.value, CHIPS_OFFLOAD_INPUT_RANGE, CHIPS_OFFLOAD_AMOUNT_RANGE)
    return {
      transform: [{ scale }]
    }
  }, [])

  const chipsOffloadSuccess = useRef((offloadedChips: number) => {
    setTransferredChips(offloadedChips)
    topUpIconRef.current?.setShowOffloadAnimation(true)
  }).current

  const setArrow = (showAnimation: boolean, stack: number): void => {
    topUpIconRef.current?.setOffloadTopup(showAnimation, stack)
  }

  const onAnimationFinish = useRef(() => {
    chipsOffloadValue.value = 0
    setTransferredChips(0)
    topUpIconRef.current?.setShowOffloadAnimation(false)
  }).current

  const showRippleAnimation = useRef(() => {
    topUpIconRef.current?.setShowOffloadAnimation(true)
    onAnimationLoaded()
  }).current

  useImperativeHandle(ref, () => ({ topUpSuccess, setArrow, chipsOffloadSuccess, showRippleAnimation, onAnimationFinish }))

  const OffloadChipsAnimation = useMemo(() => {
    if (transferredChips > 0) {
      const offloadAmount: string = `${convertNumberToCommasKLC(transferredChips)}`
      return (
        <CustomView pointerEvents={'none'} style={styles.OffloadContainer}>
          <CustomLottieView
            source={Lotties.ChipsOffload}
            style={styles.OffloadLottie}
            autoPlay={true}
            loop={false}
            onAnimationFinish={onAnimationFinish}
            onAnimationLoaded={onAnimationLoaded}
          />
          <Reanimated.View style={[styles.OffloadInfoContainer, offloadAmountContainerStyle]}>
            <GradientText style={styles.OffloadAmount}>{offloadAmount}</GradientText>
            <CustomFastText style={styles.OffloadText}>Offloaded to wallet</CustomFastText>
          </Reanimated.View>
        </CustomView>
      )
    }
    return null
  }, [transferredChips])

  if (table?.isTableClosed || table?.isTourney || table?.isTutorial || !table?.userSeated || table?.isTableAllInFold) {
    return null
  }

  return (
    <>
      {OffloadChipsAnimation}
      <TopUpIcon ref={topUpIconRef} table={table} sharedComponents={sharedComponents} chipsOffloadValue={chipsOffloadValue} />
    </>
  )
}))
