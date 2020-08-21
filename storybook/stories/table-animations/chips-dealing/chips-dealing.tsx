import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
import { _bankPosition, styles } from './chip.style'
import { colors } from '../../../../app/theme'
import { convertNumberToCommasKLC } from '../../../../app/utils/format'

const chipIcon = require('./assets/chip.png')

const COLLECTION_ANIMATION_DURATION = 500
const COLLECTION_ANIMATION_DELAY = 200

interface Props {
  ref?: Ref<{
    showChip: any
    resetAnimation: any
    chipBettingAnimation: any
    chipCollectionAnimation: any
  }>
  onChipsCollectStart?: () => void
  onChipsCollectEnd?: (value: number) => void
}

export const ChipDealing: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const {
      onChipsCollectStart = () => {},
      onChipsCollectEnd = () => {},
    } = props

    const scale = 1

    const chipWidth = 64 * scale
    const widthOfView = 44 * scale
    const MAX_SHIFT = 64 * scale
    const [amount, setAmount] = useState<number>(0)

    const { current: chipBetProgress } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: x } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: y } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: chipCollectionProgress } = useRef<Animated.Value>(new Animated.Value(0))

    const resetAnimation = () => {
      onChipsCollectEnd(amount)
      chipBetProgress.setValue(0)
      chipCollectionProgress.setValue(0)
    }

    const chipBettingAnimation = (amount, position) => {
      setAmount(amount)
      x.setValue(position.x)
      y.setValue(position.y)
      Animated.parallel([
        Animated.timing(chipBetProgress, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start()
    }

    const showChip = amount => {
      setAmount(amount)
      chipBetProgress.setValue(1)
    }

    const chipCollectionAnimation = (delay = 0) => {
      Animated.parallel([
        Animated.timing(chipCollectionProgress, {
          toValue: 1,
          duration: COLLECTION_ANIMATION_DURATION,
          delay: COLLECTION_ANIMATION_DELAY,
          useNativeDriver: true,
        }),
      ]).start(endState => {
        endState.finished && resetAnimation()
      })
    }

    useImperativeHandle(ref, () => {
      return {
        showChip,
        resetAnimation,
        chipBettingAnimation,
        chipCollectionAnimation,
      }
    })

    return useMemo(() => (
      <Animated.View
        style={[
          styles.chipDealingStart,
          {
            opacity: chipCollectionProgress.interpolate({
              inputRange: [0, 0.25, 1],
              outputRange: [1, 0, 0],
            }),
            width: widthOfView + 20,
          },
          {
            transform: [
              {
                translateX: chipCollectionProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [(x as any).__getValue(), _bankPosition.x],
                })
              },
              {
                translateY: chipCollectionProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [(y as any).__getValue(), _bankPosition.y],
                }),
              },
            ],
          }
        ]}
      >
        {/* BACKGROUND */}
        <Animated.View
          style={[
            styles.chip,
            {
              position: 'absolute',
              width: chipWidth,
              backgroundColor: colors.palette.black25,
              opacity: chipBetProgress.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }),
            },
          ]}
        />
        <Animated.Text
          style={{
            ...styles.chipsText,
            width: MAX_SHIFT,
            position: 'absolute',
            left: styles.chipsImage.width / 2,
            textAlign: 'center',
            backgroundColor: colors.palette.transparent,
            borderRadius: chipWidth / 2,
            alignItems: 'center',
            opacity: chipBetProgress.interpolate({
              inputRange: [0, 0.25, 1],
              outputRange: [0, 0, 1],
            }),
            transform: [
              {
                translateX: chipBetProgress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [chipWidth / 2, 0],
                }),
              },
              { scale: chipBetProgress.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) },
            ],
          }}
        >
          {`${convertNumberToCommasKLC(amount, false, false, false)} `}
        </Animated.Text>
        <Animated.Image
          source={chipIcon}
          style={[
            styles.chipsImage,
            { opacity: chipBetProgress.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) },
            {
              transform: [
                {
                  translateX: chipBetProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [chipWidth - styles.chipsImage.width, 0],
                  }),
                },
                {
                  rotate: chipBetProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['180deg', '0deg'],
                  }),
                },
              ],
            },
          ]}
        />
      </Animated.View>
    ), [amount])
  }),
)
