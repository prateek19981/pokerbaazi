import React, { FunctionComponent, memo } from 'react'
import { WinnerDataInterface } from '../../poker-modal-winner-popup.types'
import { ACTIVE_AVATAR } from '@constants'
import { CustomFastText, CustomView, IconAvatar } from '@components'

import { styles } from './mega-splash.styles'
import { addCommasToNumber } from '@services'
import { getAvatarIcon, getAvatarImage } from '@assets'
import { useStores } from '@models'

export interface MegaSplashProps {
  winnerData: WinnerDataInterface
}

export interface MegaSplashWinner {
  isSplashPotWinner: boolean
  userName: string
  avatarId: any
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
}

const MegaSplashComponent: FunctionComponent<MegaSplashProps> = (props) => {
  const { winInfo, winnerInfo } = props.winnerData

  return (
    <CustomView style={styles.MegaSplashPopupContainer}>
      <CustomView style={styles.MegaSplashPotAmountContainer}>
        <CustomFastText style={styles.MegaSplashPotAmount}>{addCommasToNumber(winInfo?.totalPotAmount)}</CustomFastText>
      </CustomView>
      <CustomView style={styles.MegaSplashWinningsContainer}>
        <CustomView>
          <CustomFastText style={styles.MegaSplashAmount}>{addCommasToNumber(winInfo?.potWithoutSplash)}</CustomFastText>
          <CustomFastText style={styles.MegaSplashAmountText}>Pot value</CustomFastText>
        </CustomView>
        <CustomView>
          <CustomFastText style={[styles.MegaSplashAmount, styles.SplashAmount]}>{addCommasToNumber(winInfo?.splashPotAmount)}</CustomFastText>
          <CustomFastText style={[styles.MegaSplashAmountText, styles.SplashAmount]}>Splash value</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.MegaSplashWinnerContainer}>
        {winnerInfo.map((winner: MegaSplashWinner) => {
          if (!winner.isSplashPotWinner) return null
          const avatarImage = getAvatarIcon(winner.avatarId)

          return <CustomView key={winner.userName} style={styles.MegaSplashWinnerInfo}>
            <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar={winner.activeAvatar} avatarExternalImage={winner.avatarExternalImage} showRing={true} />
            <CustomFastText style={styles.MegaSplashWinner}>{winner.userName.toUpperCase()}</CustomFastText>
          </CustomView>
        })}
      </CustomView>
    </CustomView>
  )
}

export const MegaSplash = memo(MegaSplashComponent)
