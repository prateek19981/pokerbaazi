import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { styles } from './game-mid-hand-royalties.styles'
import { CustomFastText } from '@components'
import { MidHandRoyalties } from '@services'
import { View } from 'react-native'

const DefaultMidHandRoyalties: MidHandRoyalties = {
  show: false,
  totalMidHandRoyaltyPoints: 0,
  isMidHandFoul: false
}

export interface GameMidHandRoyaltiesRef {
  show(data: MidHandRoyalties): void
  hide(): void
}

export interface GameMidHandRoyaltiesProps {
  ref: Ref<GameMidHandRoyaltiesRef>
}

const GameMidHandRoyaltiesComponent = forwardRef((props: GameMidHandRoyaltiesProps, ref: Ref<GameMidHandRoyaltiesRef>) => {

  const [midHandRoyalties, setMidHandRoyalties] = useState<MidHandRoyalties>(DefaultMidHandRoyalties)

  const show = useRef((data: MidHandRoyalties) => {
    setMidHandRoyalties(data)
  }).current

  const hide = useRef(() => {
    setMidHandRoyalties(DefaultMidHandRoyalties)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!midHandRoyalties.show) return null

  return (
    <View style={styles.Container}>
      <CustomFastText style={[styles.RoyaltyText, midHandRoyalties.isMidHandFoul && styles.RoyaltyTextFoul]}>{`Royalties: ${midHandRoyalties.isMidHandFoul ? 0 : midHandRoyalties.totalMidHandRoyaltyPoints}`}</CustomFastText>
    </View>
  )
})

export const GameMidHandRoyalties = memo(GameMidHandRoyaltiesComponent)
