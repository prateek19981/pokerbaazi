import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { styles } from './poker-modal-finding-opponents.style'
import { GameMessage } from '@components'
import { View } from 'react-native'

export interface PokerModalFindingOpponentsRef {
  show: () => void
  hide: () => void
}
interface PokerModalFindingOpponentsProps {
  ref: PokerModalFindingOpponentsRef
}

const FINDING_TEXT = 'Finding New Players'

const PokerModalFindingOpponentsComponent = memo(forwardRef((props: PokerModalFindingOpponentsProps, ref: Ref<PokerModalFindingOpponentsRef>) => {

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const show = useRef(() => { setIsVisible(true) }).current
  const hide = useRef(() => { setIsVisible(false) }).current
  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) { return null }

  return (
    <View style={styles.Container}>
      <GameMessage showLoader={true} message={FINDING_TEXT} />
    </View>
  )
}))

export const PokerModalFindingOpponents = memo(PokerModalFindingOpponentsComponent)

PokerModalFindingOpponents.displayName = 'PokerModalFindingOpponents'
