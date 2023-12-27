import React, { FunctionComponent, memo } from 'react'

import { TourneyWinnerInfoDetailsProps } from './tourney-winner-info-details.props'
import { CustomText, IconAvatar } from '@components'
import { styles } from './tourney-winner-info-details.styles'
import { Image, View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'

const TourneyWinnerInfoDetailsComponent: FunctionComponent<TourneyWinnerInfoDetailsProps> = (props) => {
  const { userNickname, avatarImage, subHeaderText, subHeaderTextStyle, tourneyDetailsStyle, bountyTextStyle, bounty = 0, infoImage } = props

  return (
    <View style={styles.TourneyWinnerInfoDetails}>
      {subHeaderText && <Image style={styles.WinnerInfoBackground} source={infoImage} />}
      <View style={[styles.TourneyWinnerContainer, !subHeaderText && styles.TourneyBustOut, tourneyDetailsStyle]}>
        {!!subHeaderText && <CustomText style={[styles.SubHeaderText, subHeaderTextStyle]}>
          {subHeaderText}
        </CustomText>}
        {!!bounty && <CustomText style={[styles.BountyText, bountyTextStyle]}>{`(Includes ₹${convertNumberToCommasKLC(bounty, false, false)} Bounty)`}</CustomText>}
        <View style={[styles.TourneyWinnerInfo, !bounty && styles.TourneyWithoutBounty]}>
          <IconAvatar style={styles.AvatarImage} icon={avatarImage} showRing={true} />
          <CustomText style={styles.TourneyWinner}>{userNickname.toUpperCase()}</CustomText>
        </View>
      </View>
    </View>
  )
}

export const TourneyWinnerInfoDetails = memo(TourneyWinnerInfoDetailsComponent)
