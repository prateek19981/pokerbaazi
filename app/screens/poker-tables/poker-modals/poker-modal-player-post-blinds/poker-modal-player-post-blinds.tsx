import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CheckboxButtonGlow, CustomText } from '@components'

import { PokerModalPlayerPostBlindsProps } from './poker-modal-player-post-blinds.props'
import { styles } from './poker-modal-player-post-blinds.styles'
import { translate } from '@translate'

const showStyle = { display: 'flex', pointerEvents: 'auto' }
const hideStyle = { display: 'none', pointerEvents: 'none' }

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const containerRef = useRef(null)
  const isVisible = useRef(false)
  const [isChecked, setChecked] = useState(false)

  const gameState = table?.c?.gameState

  const start = useCallback((show: boolean) => {
    isVisible.current = show
    containerRef.current?.setNativeProps(isVisible.current ? showStyle : hideStyle)
    if (!isVisible.current) {
      setChecked(false)
    }
  }, [])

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
      <View style={styles.ButtonContainer}>
        <CheckboxButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={translate('pokerTable.postBlinds')}
          onPress={onPostBlindPress}
        />
        <CustomText style={styles.PostBlindText}>{isChecked ? translate('pokerTable.postBlindsChecked') : translate('pokerTable.postBlindsUnchecked')}</CustomText>
      </View>
    </View>
  )
}),
() => true)
