import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
import { styles, _bankPosition } from './chip.style'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@utils'

const chipIcon = require('./assets/chip.png')

const BET_DURATION = 150
const COLLECTION_DURATION = 500
const COLLECTION_DELAY = 200

interface Props {
  ref?: Ref<{ betChips: any, collectChips: any }>
  userPositions?: Array<{ x: any, y: any }>
  chipPositions?: Array<{ x: any, y: any }>
  bankPosition?: { x: any, y: any }
  onChipsCollectStart?: () => void
  onCollectChipsFinished?: (value: number) => void
}

export const AnimationMoveChips: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const {
      userPositions = [],
      chipPositions = [],
      bankPosition = { x: 100, y: 100 },
      onChipsCollectStart = () => {},
      onCollectChipsFinished = () => {},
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
      onCollectChipsFinished(amount)
      chipBetProgress.setValue(0)
      chipCollectionProgress.setValue(0)
    }

    const betChips = (time, userPositionId, amount) => {
      const correctionTime = time === null ? BET_DURATION : time
      setAmount(amount)
      x.setValue(chipPositions[userPositionId].x)
      y.setValue(chipPositions[userPositionId].y)
      chipBetProgress.setValue(correctionTime)
      Animated.timing(chipBetProgress, {
        toValue: BET_DURATION,
        duration: BET_DURATION - correctionTime,
        useNativeDriver: true,
      }).start()
    }

    const collectChips = (time) => {
      const correctionTime = time === null ? COLLECTION_DURATION : time
      chipCollectionProgress.setValue(correctionTime)
      Animated.timing(chipCollectionProgress, {
        toValue: COLLECTION_DURATION,
        duration: COLLECTION_DURATION - correctionTime,
        delay: COLLECTION_DELAY - correctionTime,
        useNativeDriver: true,
      }).start(endState => {
        endState.finished && resetAnimation()
      })
    }

    useImperativeHandle(ref, () => {
      return {
        betChips,
        collectChips,
      }
    })

    return useMemo(() => (
      <Animated.View
        style={[
          styles.chipDealingStart,
          {
            opacity: chipCollectionProgress.interpolate({
              inputRange: [0, (COLLECTION_DURATION / 2), COLLECTION_DURATION],
              outputRange: [1, 0, 0],
            }),
            width: widthOfView + 20,
          },
          {
            transform: [
              {
                translateX: chipCollectionProgress.interpolate({
                  inputRange: [0, COLLECTION_DURATION],
                  outputRange: [(x as any).__getValue(), bankPosition.x],
                })
              },
              {
                translateY: chipCollectionProgress.interpolate({
                  inputRange: [0, COLLECTION_DURATION],
                  outputRange: [(y as any).__getValue(), bankPosition.y],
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
              opacity: chipBetProgress.interpolate({ inputRange: [0, BET_DURATION], outputRange: [0, 1] }),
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
              inputRange: [0, (BET_DURATION / 2), BET_DURATION],
              outputRange: [0, 0, 1],
            }),
            transform: [
              {
                translateX: chipBetProgress.interpolate({
                  inputRange: [0, BET_DURATION],
                  outputRange: [chipWidth / 2, 0],
                }),
              },
              { scale: chipBetProgress.interpolate({ inputRange: [0, BET_DURATION], outputRange: [0.8, 1] }) },
            ],
          }}
        >
          {`${convertNumberToCommasKLC(amount, false, false, false)} `}
        </Animated.Text>
        <Animated.Image
          source={chipIcon}
          style={[
            styles.chipsImage,
            { opacity: chipBetProgress.interpolate({ inputRange: [0, BET_DURATION], outputRange: [0, 1] }) },
            {
              transform: [
                {
                  translateX: chipBetProgress.interpolate({
                    inputRange: [0, BET_DURATION],
                    outputRange: [chipWidth - styles.chipsImage.width, 0],
                  }),
                },
                {
                  rotate: chipBetProgress.interpolate({
                    inputRange: [0, BET_DURATION],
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
