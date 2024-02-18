import React, { memo } from 'react'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { styles } from './winner-splash.styles'
import { getImage } from '@assets'
import { PlayerPoints } from '../../../../import/use-game-points'

interface WinnerSplashProps {
  splashPotValue: string
  winnerSeatId?: number
  points?: PlayerPoints
  onLoad?: FunctionType
  isMegaSplash?: boolean
}

const WinnerSplashComponent: React.FunctionComponent<WinnerSplashProps> = (props) => {
  const { splashPotValue, onLoad, isMegaSplash } = props

  return (
    <CustomView style={styles.SplashDropContainer}>
      <CustomImage onLoad={onLoad} resizeMode='contain' style={styles.SplashPot} source={getImage('splash_pot')} />
      <CustomView style={[styles.SplashAmountContainer, isMegaSplash && styles.MegaSplashAmountContainer]}>
        <CustomFastText style={styles.SplashAmount}>{splashPotValue}</CustomFastText>
      </CustomView>
    </CustomView>
  )
}

export const WinnerSplash = memo(WinnerSplashComponent)
