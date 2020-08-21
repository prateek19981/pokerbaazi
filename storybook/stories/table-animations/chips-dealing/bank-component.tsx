import React, { useRef, Ref, forwardRef, useImperativeHandle, memo, useState } from 'react'
import { Animated, Text, Image } from 'react-native'
import { styles, bankPosition } from './chip.style'
import { colors } from '../../../../app/theme'
import { convertNumberToCommasKLC } from '../../../../app/utils/format'

const ANIMATION_DURATION = 50
const chipIcon = require('./images/chip.png')

interface Props {
  ref?: Ref<{ startBankBumpAnimation: any }>
}
export const BankComponent: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const [bankAmount, setBankAmount] = useState<number>(0)
    const { current: bankAnimate } = useRef<Animated.Value>(new Animated.Value(1))

    const scale = 1

    const startBankBumpAnimation = () => {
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
          }).start()
        }
      })
    }

    useImperativeHandle(ref, () => {
      return { startBankBumpAnimation }
    })

    return (
      <Animated.View
        style={[
          styles.chipDealingStart,
          styles.chip,
          {
            backgroundColor: colors.palette.black25,
            alignSelf: 'center',
            minWidth: bankPosition.minWidth,
            transform: [...bankPosition.transform, { scale: bankAnimate }],
            left: (40 * scale) / 2, // 40 - with without image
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
    )
  }),
)
