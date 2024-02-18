import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'
import { BlockSplashThePotProps, BlockSplashThePotRef, ShowSplashParams } from './block-splash-the-pot.props'
import { styles } from './block-splash-the-pot.styles'
import { CustomView } from '@components'
import { addCommasToNumber } from '@utils'
import { observer } from 'mobx-react-lite'
import { WinnerSplash } from './components'

export const BlockSplashThePot: React.FunctionComponent<BlockSplashThePotProps> = observer(forwardRef((props, ref: Ref<BlockSplashThePotRef>) => {
  const { points } = props

  const [disableSplash, setDisableSplash] = useState<boolean>(true)
  const [splashPotAmount, setSplashPotAmount] = useState<number>(0)
  const [isMegaSplash, setIsMegaSplash] = useState<boolean>(false)

  const show = (params: ShowSplashParams) => {
    setSplashPotAmount(params.splashDropAmount)
    setIsMegaSplash(params.isMegaSplash)
    setDisableSplash(false)
  }

  const hide = () => {
    setDisableSplash(true)
  }

  useImperativeHandle(ref, () => ({
    show,
    hide
  }))

  if (disableSplash) return null

  return (
    <>
      <CustomView pointerEvents='none' style={styles.Container}>
        <CustomView style={styles.SplashDropContainer}>
            <WinnerSplash
            isMegaSplash={isMegaSplash}
            onLoad={() => {}}
            splashPotValue={addCommasToNumber(splashPotAmount)}
            points={points}
            />
        </CustomView>
      </CustomView>
    </>
  )
}))
