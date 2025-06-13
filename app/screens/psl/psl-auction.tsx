import React from 'react'
import { useStores } from '@models'
import { CustomImage, CustomScrollView, CustomText, CustomView } from '@components'
import { styles } from './psl-home.styles'
import { PSLAuctionItem } from './components/psl-auction-item'
import { RootNavigation } from '@utils'
import { getImage } from '@assets'

type TeamItemType = { name?: string; image: string }

const pslTeams: TeamItemType[] = [
  { name: 'Deccan Aces', image: 'psl_deccan' },
  { name: 'Bengaluru Allstars', image: 'psl_bengaluru' },
  { name: 'Mumbai Anchors', image: 'psl_mumbai' },
  { name: 'Gujarat Falcons', image: 'psl_gujarat' },
  { name: 'Lucknow Kings', image: 'psl_lucknow' },
  { name: 'Kolkata Wizards', image: 'psl_kolkata' },
  { image: 'psl_team_lock' },
  { image: 'psl_team_lock' }
]

export const PSLAuction = (): React.JSX.Element => {
  const store = useStores()
  const { pslHome } = store.AppStaticConfigStore.pslConfig ?? {}

  const navigateToinfo = (teamId: number): void => RootNavigation.navigate('PSLAuctionInfo', { teamId, team: pslTeams[teamId] })

  return (
    <CustomScrollView bounces={false} contentContainerStyle={styles.AutionContainer}>
      <CustomView style={styles.AutionHeadWrap}>
        <CustomImage style={styles.AuctionHeaderImage} source={getImage('psl_jiostar')}/>
        <CustomView style={[styles.QualifierHeadContainer, styles.Flex]}>
          <CustomText style={styles.QualifierHeadingText}>{pslHome?.auctionInfoTitle}</CustomText>
          <CustomText style={styles.QualifierDescriptionText}>{pslHome?.auctionInfoText}</CustomText>
        </CustomView>
      </CustomView>
      <CustomText style={styles.AuctionTeamTitle}>PSL Season 7 Teams</CustomText>
      <CustomView style={styles.AuctionItemContainer}>
        {pslTeams.map((team, index) => (
          <PSLAuctionItem key={`team${index}`} isLocked={!team?.name} imgUri={undefined} onPress={() => navigateToinfo(index)} team={team}/>
        ))}
      </CustomView>
    </CustomScrollView>
  )
}
