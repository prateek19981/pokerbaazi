import React, { FunctionComponent, memo } from 'react'

import { TourneyWinnerInfoDetailsProps } from './tourney-winner-info-details.props'
import { CustomImage, CustomText, IconAvatar } from '@components'
import { styles } from './tourney-winner-info-details.styles'
import { Image, View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { ACTIVE_AVATAR } from '@constants'

const TourneyWinnerInfoDetailsComponent: FunctionComponent<TourneyWinnerInfoDetailsProps> = (props) => {
  const { userNickname, avatarImage, activeAvatar = ACTIVE_AVATAR.INTERNAL, avatarExternalImage = '', subHeaderText, subHeaderTextStyle, tourneyDetailsStyle, bountyTextStyle, bounty = 0, infoImage } = props

  return (
    <View style={styles.TourneyWinnerInfoDetails}>
      {subHeaderText && <CustomImage style={styles.WinnerInfoBackground} source={infoImage} contentFit={'contain'}/>}
      <View style={[styles.TourneyWinnerContainer, !subHeaderText && styles.TourneyBustOut, tourneyDetailsStyle]}>
        {!!subHeaderText && <CustomText style={[styles.SubHeaderText, subHeaderTextStyle]}>
          {subHeaderText}
        </CustomText>}
        {!!bounty && <CustomText style={[styles.BountyText, bountyTextStyle]}>{`(Includes ₹${convertNumberToCommasKLC(bounty, false, false)} Bounty)`}</CustomText>}
        <View style={[styles.TourneyWinnerInfo, !bounty && styles.TourneyWithoutBounty]}>
          <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} showRing={true} />
          <CustomText style={styles.TourneyWinner}>{userNickname.toUpperCase()}</CustomText>
        </View>
      </View>
    </View>
  )
}

export const TourneyWinnerInfoDetails = memo(TourneyWinnerInfoDetailsComponent)
