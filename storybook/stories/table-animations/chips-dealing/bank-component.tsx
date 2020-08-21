import React, { useRef, Ref, forwardRef, useImperativeHandle, memo, useState, useMemo } from 'react'
import { Animated, Text, Image, View } from 'react-native'
import { styles, bankPosition } from './chip.style'
import { colors } from '../../../../app/theme'
import { convertNumberToCommasKLC } from '../../../../app/utils/format'

const ANIMATION_DURATION = 50
const chipIcon = require('./assets/chip.png')

interface Props {
  ref?: Ref<{ startBankBumpAnimation: any }>
  onAnimationStart?: () => void
  onAnimationEnd?: (bankAmount: number) => number
}
export const BankComponent: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const { onAnimationStart = () => {}, onAnimationEnd = () => {} } = props

    const [bankAmount, setBankAmount] = useState<number>(0)
    const { current: bankAnimate } = useRef<Animated.Value>(new Animated.Value(1))

    const scale = 1

    const startBankBumpAnimation = (amount) => {
      setBankAmount(amount + bankAmount)
      onAnimationStart()
      Animated.timing(bankAnimate, {
        toValue: 1.15,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start(endState => {
        if (endState.finished) {
          Animated.timing(bankAnimate, {
            toValue: 1,
            duration: ANIMATION_DURATION,
            useNativeDriver: true,
          }).start(endState => {
            endState.finished && onAnimationEnd(bankAmount)
          })
        }
      })
    }

    useImperativeHandle(ref, () => {
      return { startBankBumpAnimation }
    })

    return useMemo(() => (
      <Animated.View
        style={[
          styles.chipDealingStart,
          styles.chip,
          {
            backgroundColor: colors.palette.black25,
            alignSelf: 'center',
            minWidth: bankPosition.minWidth,
            transform: [...bankPosition.transform, { scale: bankAnimate }],
          },
        ]}
      >
        <Image source={chipIcon} style={styles.chipsImage} />
        <Text
          style={[
            styles.chipsText,
            {
              position: 'absolute',
              left: (64 * scale - styles.chipsImage.width) / 2,
            },
            { width: (64 * scale) / 2 },
            { textAlign: 'center' },
          ]}
        >{`${convertNumberToCommasKLC(bankAmount, false, false, false)}  `}</Text>
      </Animated.View>
    ), [bankAmount])
  }),
)
