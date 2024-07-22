import { memo } from 'react'
import { CustomImage, CustomView } from '@components'
import { styles } from './tourney-highlights-item.styles'
import { TourneyHighlightsList } from './components/tourney-highlights-list'

export interface ITourneyHighlightsList {
  tournamentId: number
  serverId: number
  gameType: number
  serverURL: string
  listType: string
  tournamentName: string
  tournamentShortName: string
  startTime: string
  tournamentWinAmount: number
  isPrizeTicket: boolean
  firstRankPrize: number
  isEntryTicket: boolean
  buyIn: number
  status: number
}

export interface ITourneyHighlights {
  position: number
  headerBannerPath: string
  logoPath: string
  isViewAll: boolean
  destinationPath: string
  tournaments: ITourneyHighlightsList[]
}

export interface ITourneyHighlightItemProps {
  tourney: ITourneyHighlights
}

const TourneyHighlightItemComponent = (props:ITourneyHighlightItemProps) => {
  const { tourney } = props

  if (!tourney.tournaments?.length) {
    return null
  }

  return (
    <CustomView style={styles.HighlightsItemContainer}>
      <CustomImage source={{ uri: tourney.headerBannerPath }} resizeMode='contain' style={styles.HighlightsItemBanner} />
      <TourneyHighlightsList tourney={tourney} />
    </CustomView>
  )
}

export const TourneyHighlightItem = memo(TourneyHighlightItemComponent)
