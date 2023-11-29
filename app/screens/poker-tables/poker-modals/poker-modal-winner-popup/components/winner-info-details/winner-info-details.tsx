import React, { FunctionComponent, memo } from 'react'

import { WinnerInfoDetailsProps } from './winner-info-details.props'
import { CustomText, IconAvatar } from '@components'
import { styles } from './winner-info-details.styles'
import { View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'

const WinnerInfoDetailsComponent: FunctionComponent<WinnerInfoDetailsProps> = (props) => {
  const { userNickname, avatarImage, winnerData, subHeaderText1, subHeaderText2 } = props

  return (
    <View style={styles.WinnerInfoDetails}>
      <View style={styles.SubHeader}>
        <CustomText style={styles.SubHeaderText}>
          {subHeaderText1}
          {subHeaderText2 ? <CustomText style={styles.SubHeaderText2}>{` ${subHeaderText2}`}</CustomText> : null}
        </CustomText>
      </View>
      <View style={styles.WinnerContainer}>
        <IconAvatar style={styles.AvatarImage} icon={avatarImage} showRing={true} />
        <View style={styles.WinnerInfoContainer}>
          <CustomText style={[styles.FlexRow, styles.Winner]}>{userNickname}</CustomText>
          <CustomText style={[styles.FlexRow, styles.WinnerDetailsText, styles.WinnerBlind]}>Blinds: <CustomText style={styles.WinnerDetailsValue}>{convertNumberToCommasKLC(winnerData.smallBlind, true, false, false, false)}/{convertNumberToCommasKLC(winnerData.bigBlind, true, false, false, false)}</CustomText></CustomText>
          <CustomText style={[styles.FlexRow, styles.WinnerDetailsText]}>Pot: <CustomText style={styles.WinnerDetailsValue}>{convertNumberToCommasKLC(winnerData.potAmount, false, true, true, false)}</CustomText></CustomText>
        </View>
        <View style={[styles.GameTypeContainer, winnerData.gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeContainerSH, GameVariantColorPresets[winnerData.gameId]]}>
          <CustomText style={styles.GameTypeText}>{String(GameVariants[winnerData.gameId]).toUpperCase()}</CustomText>
        </View>
      </View>
    </View>
  )
}

export const WinnerInfoDetails = memo(WinnerInfoDetailsComponent)
