import React, { forwardRef, JSX, memo, Ref, useImperativeHandle, useState } from 'react'
import Reanimated, { ZoomInUp } from 'react-native-reanimated'
import { styles } from './ev-cashout-type.styles'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { getImage } from '@assets'

export enum EvCashout {
  None,
  Accepted,
  Rejected
}

export interface EvCashoutTypeRef {
  showEvCashoutType: (type?: EvCashout) => void
}

export const EvCashoutTypeComponent = forwardRef((_, ref: Ref<EvCashoutTypeRef>): JSX.Element | null => {
  const [evCashoutType, setEvCashoutType] = useState<EvCashout>(EvCashout.None)

  const showEvCashoutType = (type = EvCashout.Rejected): void => {
    setEvCashoutType(type)
  }

  useImperativeHandle(ref, () => ({ showEvCashoutType }))

  if (evCashoutType === EvCashout.None) {
    return null
  }

  const isAccepted = evCashoutType === EvCashout.Accepted
  return (
    <Reanimated.View style={styles.TypesContainer} entering={ZoomInUp.withInitialValues(styles.TypesContainerInitialValue)}>
      <CustomImage style={styles.TypesBackground} contentFit={'contain'} source={getImage(isAccepted ? 'ev_cashout_background' : 'ev_rejected_background')} />
      {isAccepted
        ? <CustomView style={styles.EvCashoutContainer}>
          <CustomImage source={getImage('ev_cashout')} contentFit={'contain'} style={styles.EvCashoutIcon} />
          <CustomFastText style={styles.EvTypeText}>EV Cashout</CustomFastText>
        </CustomView>
        : <CustomFastText style={styles.EvTypeText}>EV Rejected</CustomFastText>}
    </Reanimated.View>
  )
})

export const EvCashoutType = memo(EvCashoutTypeComponent)
