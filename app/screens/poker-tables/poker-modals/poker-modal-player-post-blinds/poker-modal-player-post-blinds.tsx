import { PokerTableType } from '@models'
import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'

import { CheckboxButtonGlow, CustomText, CustomView } from '@components'
import { translate } from '@translate'

import { styles } from './poker-modal-player-post-blinds.styles'

export interface PokerModalPlayerPostBlindsProps {
  ref?: Ref<{ show: any; hide: any }>
  table: PokerTableType
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}

const showStyle = { display: 'flex', pointerEvents: 'auto' }
const hideStyle = { display: 'none', pointerEvents: 'none' }

export const PokerModalPlayerPostBlinds: React.FunctionComponent<PokerModalPlayerPostBlindsProps> = memo(forwardRef((props, ref) => {
  const { table } = props

  const containerRef = useRef<CustomView>(null)
  const isVisible = useRef<boolean>(false)
  const [isChecked, setChecked] = useState<boolean>(false)

  const gameState = table?.c?.gameState

  const start = useRef((show: boolean) => {
    if (isVisible.current === show) return

    isVisible.current = show
    containerRef.current?.setNativeProps(isVisible.current ? showStyle : hideStyle)
    if (!isVisible.current) {
      setChecked(false)
    }
  }).current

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
    <CustomView ref={containerRef} style={styles.Container} pointerEvents={'none'}>
      <CustomView style={styles.ButtonContainer}>
        <CheckboxButtonGlow
          containerStyle={styles.Button}
          isChecked={isChecked}
          title={translate('pokerTable.postBlinds')}
          onPress={onPostBlindPress}
        />
        <CustomText style={styles.PostBlindText}>{isChecked ? translate('pokerTable.postBlindsChecked') : translate('pokerTable.postBlindsUnchecked')}</CustomText>
      </CustomView>
    </CustomView>
  )
}),
() => true)

PokerModalPlayerPostBlinds.displayName = 'PokerModalPlayerPostBlinds'
