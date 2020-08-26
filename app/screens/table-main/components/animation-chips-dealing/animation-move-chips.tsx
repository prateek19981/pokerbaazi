import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Image, Text } from 'react-native'
import { styles, BankPosition } from './chip.style'
import { colors } from '@theme'
import { convertNumberToCommasKLC } from '@utils'

const chipIcon = require('./assets/chip.png')

const BET_DURATION = 150
const COLLECTION_DURATION = 500
const COLLECTION_DELAY = 200
const BANK_ANIMATION_DURATION = 50

interface Props {
  ref?: Ref<{ betChips: any, collectChips: any }>
  userPositions?: Array<{ x: any, y: any }>
  chipPositions?: Array<{ x: any, y: any }>
  bankCoordinates?: { x: any, y: any }
  onChipsCollectStart?: () => void
  onCollectChipsFinished?: (value: number) => void
  onBankAnimationStart?: () => void
  onBankAnimationEnd?: (bankAmount: number) => number
  isBankComponent?: boolean
}

export const AnimationMoveChips: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const {
      userPositions = [],
      chipPositions = [],
      isBankComponent = false,
      bankCoordinates,
      onBankAnimationStart = () => {},
      onBankAnimationEnd = () => {},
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

    const [bankAmount, setBankAmount] = useState<number>(0)
    const { current: bankAnimate } = useRef<Animated.Value>(new Animated.Value(1))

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

    const startBankBumpAnimation = (amount) => {
      setBankAmount(amount + bankAmount)
      onBankAnimationStart()
      Animated.timing(bankAnimate, {
        toValue: 1.15,
        duration: BANK_ANIMATION_DURATION,
        useNativeDriver: true,
      }).start(endState => {
        if (endState.finished) {
          Animated.timing(bankAnimate, {
            toValue: 1,
            duration: BANK_ANIMATION_DURATION,
            useNativeDriver: true,
          }).start(endState => {
            endState.finished && onBankAnimationEnd(bankAmount)
          })
        }
      })
    }

    useImperativeHandle(ref, () => {
      return {
        betChips,
        collectChips,
        startBankBumpAnimation,
      }
    })

    if (isBankComponent) {
      return useMemo(() => (
        <Animated.View
          style={[
            styles.ChipDealingStart,
            styles.Chip,
            {
              backgroundColor: colors.palette.black25,
              alignSelf: 'center',
              minWidth: BankPosition.minWidth,
              transform: [...BankPosition.transform, { scale: bankAnimate }],
            },
          ]}
        >
          <Image source={chipIcon} style={styles.ChipsImage} />
          <Text
            style={[
              styles.ChipsText,
              {
                position: 'absolute',
                left: (64 * scale - styles.ChipsImage.width) / 2,
              },
              { width: (64 * scale) / 2 },
              { textAlign: 'center' },
            ]}
          >{`${convertNumberToCommasKLC(bankAmount, false, false, false)}  `}</Text>
        </Animated.View>
      ), [bankAmount])
    }

    return useMemo(() => (
      <Animated.View
        style={[
          styles.ChipDealingStart,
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
                  outputRange: [(x as any).__getValue(), bankCoordinates.x],
                })
              },
              {
                translateY: chipCollectionProgress.interpolate({
                  inputRange: [0, COLLECTION_DURATION],
                  outputRange: [(y as any).__getValue(), bankCoordinates.y],
                }),
              },
            ],
          }
        ]}
      >
        {/* BACKGROUND */}
        <Animated.View
          style={[
            styles.Chip,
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
            ...styles.ChipsText,
            width: MAX_SHIFT,
            position: 'absolute',
            left: styles.ChipsImage.width / 2,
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
            styles.ChipsImage,
            { opacity: chipBetProgress.interpolate({ inputRange: [0, BET_DURATION], outputRange: [0, 1] }) },
            {
              transform: [
                {
                  translateX: chipBetProgress.interpolate({
                    inputRange: [0, BET_DURATION],
                    outputRange: [chipWidth - styles.ChipsImage.width, 0],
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
