import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { styles } from './poker-modal-player-post-blinds.styles'
import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { useStores } from '@models'
import { CheckButtonGlow } from '@components'

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table, state, onCloseModal } = props
  const store = useStores()
  const containerRef = useRef(null)
  const isVisible = useRef(false)
  const opacity = useRef(new Animated.Value(0)).current
  const [isChecked, setChecked] = useState(false)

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
  const show = useRef(() => {
    start(true)
  }).current

  const hide = useRef(() => {
    start(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, setChecked }))

  const onPostBlindPress = useCallback(async () => {
    await table.c.setWaitForBigBlindState(!isChecked, table.userSeatId)
    setChecked(!isChecked)
    state.setState({ gamePostBlind: !isChecked })
  }, [isChecked])

  return (
    <View ref={containerRef} style={styles.Container} pointerEvents={'none'} >
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        <CheckButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={'Post Blinds'}
          onPress={onPostBlindPress} />
      </Animated.View>
    </View>
  )
}),
() => true)
