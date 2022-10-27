import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CheckboxButtonGlow, CustomText } from '@components'

import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { styles } from './poker-modal-player-post-blinds.styles'
import { translate } from '@translate'

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const containerRef = useRef(null)
  const isVisible = useRef(false)
  const opacity = useRef(new Animated.Value(0)).current
  const [isChecked, setChecked] = useState(false)

  const gameState = table?.c?.gameState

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
  const show = useRef(async (data) => {
    setChecked(data?.gamePostBlind)
    start(true)
    if (data?.forceEnable) {
      await table.c.setWaitForBigBlindState(!isChecked, gameState?.userSeatId)
    }
  }).current

  const hide = useRef(() => {
    start(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onPostBlindPress = useCallback(async () => {
    await table.c.setWaitForBigBlindState(!isChecked, gameState?.userSeatId)
    setChecked(!isChecked)
  }, [isChecked, gameState])

  return (
    <View ref={containerRef} style={styles.Container} pointerEvents={'none'}>
      <Animated.View style={[styles.ButtonContainer, { opacity }]}>
        <CheckboxButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={translate('pokerTable.postBlinds')}
          onPress={onPostBlindPress}
        />
        <CustomText style={styles.PostBlindText}>{isChecked ? translate('pokerTable.postBlindsChecked') : translate('pokerTable.postBlindsUnchecked')}</CustomText>
      </Animated.View>
    </View>
  )
}),
() => true)
