import React, { FunctionComponent, memo, useMemo } from 'react'
import { View } from 'react-native'
import { TourneyBountyProps } from './tourney-bounty.props'
import { styles } from './tourney-bounty.styles'
import { HeaderContainer } from '../header-container/header-container'
import { CustomImage, CustomText } from '@components'
import { images } from '@utils'

const TourneyBountyComponent: FunctionComponent<TourneyBountyProps> = (props) => {
  const { participants = 0, bounty = 0 } = props

  const playersText = useMemo(() => participants === 1 ? `Player` : `Players`, [participants])

  return (
    <View style={styles.PopupContainer}>
      <HeaderContainer headerText={'Bounty won'} isTicket={true} />
      <View style={styles.BountyContainer}>
        <CustomImage style={styles.BountyAmount} source={images.image_tournament_bounty_amount} />
        <CustomText style={styles.BountyText}>{`₹${bounty}`}</CustomText>
      </View>
      <CustomImage style={styles.BountyImage} source={images.image_tournament_bounty_icon} />
      <CustomText style={styles.BountyParticipants}>{`${participants} ${playersText} Knocked Out`}</CustomText>
    </View>
  )
}

export const TourneyBounty = memo(TourneyBountyComponent)
