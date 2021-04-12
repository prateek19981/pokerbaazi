import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Text, View } from 'react-native'
import { styles } from './poker-modal-player-post-blinds.styles'
import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { useStores } from '@models'
import { CheckboxButtonGlow } from '@components'
import { useGameState } from '../poker-table-main/poker-table-main-state'

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table, onCloseModal } = props

  const store = useStores()
  const containerRef = useRef(null)
  const isVisible = useRef(false)
  const opacity = useRef(new Animated.Value(0)).current
  const [isChecked, setChecked] = useState(false)

  const gameState = useGameState(table.roomId)

  const start = useCallback(
    (show: boolean) => {
      isVisible.current = show
      if (isVisible.current) {
        containerRef.current && containerRef.current.setNativeProps({ display: 'flex', pointerEvents: 'auto' })
      }

      Animated.timing(opacity, {
        toValue: isVisible.current ? 1 : 0,
        duration: 50,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        if (!isVisible.current) {
          containerRef.current && containerRef.current.setNativeProps({ display: 'none', pointerEvents: 'none' })
          setChecked(false)
        }
      })
    },
    [opacity],
  )
  const show = useRef((data) => {
    setChecked(data?.gamePostBlind)
    start(true)
  }).current

  const hide = useRef(() => {
    start(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onPostBlindPress = useCallback(async () => {
    await table.c.setWaitForBigBlindState(!isChecked, gameState.state?.userSeatId)
    setChecked(!isChecked)
  }, [isChecked, gameState.state])

  return (
    <View ref={containerRef} style={styles.Container} pointerEvents={'none'}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        <CheckboxButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={'Post Blinds'}
          onPress={onPostBlindPress}
        />
        <Text style={styles.PostBlindText}>Waiting for blinds</Text>
      </Animated.View>
    </View>
  )
}),
() => true)
