import React from 'react'
import { CustomView, } from '@components'
import { styles } from './poker-tv-series-group-footer-component.styles'
import { PokerTvPlayers } from '../../../poker-tv-home/components/poker-tv-players-section'
import { PokerTvFeaturedCategory } from '../../../poker-tv-home/components/poker-tv-featured-category'
import { DiscoverByTag } from '../../../poker-tv-home/components/discover-by-tag'
import { PokerTvLearnCategory } from '../../../poker-tv-home/components/poker-tv-learn-category'

interface FooterComponentProps {
  from: 'poker_tv'|'learn'
  groupData: ObjectType
  groupType: 'category'|'tag'|'player'
  groupId: number
}

export const FooterComponent: React.FC<FooterComponentProps> = React.memo(({ from, groupData, groupType, groupId }) => {
  const title = groupType === 'category'
    ? 'Meet The Players'
    : groupType === 'player'
      ? 'Players to Watch Next'
      : 'Discover by Players'
  const showPlayers = !!groupData?.players?.length
  return (
    <CustomView style={styles.FooterContainer} >
      { showPlayers && <CustomView style={styles.PlayerContainer}>
        <PokerTvPlayers groupId={groupId} groupType={groupType} testID={`series-group-${from}-${groupType}-players`} playersData={groupData?.players || []} title={title} screenName='PokerTvSeriesGroup'/>
      </CustomView>
      }
      {from === 'learn'
        ? <PokerTvLearnCategory tab={`${from}-${groupType}`} category={groupData?.categories || []} title={'Learn In Detail'} configData={{ count: 4 }} isFromSeriesGroup={true} screenName='PokerTvSeriesGroup'/>
        : <PokerTvFeaturedCategory tab={`${from}-${groupType}`} category={groupData?.categories || []} title={'Featured Categories'} configData={{ count: 4 }} screenName='PokerTvSeriesGroup'/>}
      <CustomView style={styles.MarginOffset}>
        <DiscoverByTag testID={`series-group-${from}-${groupType}-tags`} tags={groupData?.tags || []} sectionTitle={'Discover by Tags'} screenName='PokerTvSeriesGroup'/>
      </CustomView>
    </CustomView>
  )
}, () => true)