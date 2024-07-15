import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import Animated, { Easing, useSharedValue } from 'react-native-reanimated'
import { GameVariants } from '../../../../../constants'
import { colors } from '../../../../../theme'
import { animateTiming, convertNumberToCommasKLC } from '../../../../../utils'
import { styles } from './block-details.style'

export interface BlockDetailsRef {
  setData: (data: any, animate?: boolean) => Promise<void>
}

export interface BlockDetailsProps {
  ref?: Ref<BlockDetailsRef>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockDetails: React.FunctionComponent<BlockDetailsProps> = forwardRef((props, ref) => {
  const gameNameRef = useRef<any>(null)
  const rotateBackground = useSharedValue(0, true)

  const details = useRef({
    gameSmallBlind: 0,
    gameBigBlind: 0,
    gameRitAllowed: false,
    timerTournament: false,
    timerTournamentRemainingMinutes: 0,
    timerTournamentRemainingLevel: 0,
    gameId: 1,
    ante: 0
  })

  useImperativeHandle(ref, () => ({
    setData: async (data) => {
      details.current = { ...details.current, ...data }
      const { gameSmallBlind, gameBigBlind, gameRitAllowed, gameId, ante } = details.current
      const promises: any[] = []
      const smallBlind = convertNumberToCommasKLC(gameSmallBlind, false, false, false)
      const bigBlind = convertNumberToCommasKLC(gameBigBlind, false, false, false)

      let text = `${GameVariants[gameId]} - ${smallBlind}/${bigBlind}`
      if (ante > 0) {
        text = `${text} (${ante})`
      }

      if (gameRitAllowed) {
        text = `${text} (RIT)`
      }
      gameNameRef?.current?.setNativeProps({ text: `${text}` })
      await Promise.all(promises)
    },

    rotate: async (animate = true): Promise<void> => {
      const duration = 10000

      rotateBackground.value = 0

      await animateTiming(rotateBackground, 1, animate && { duration, easing: Easing.linear })
    },
  }))

  return (
    <View style={styles.Container}>
      <AnimatedTextInput ref={gameNameRef} editable={false} underlineColorAndroid={colors.palette.transparent} style={styles.TableName} />
    </View>
  )
})
