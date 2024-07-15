import { View } from 'react-native'
import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomFastText, CustomImage } from '@components'
import { images } from '@utils'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'

interface TableRankAndPaidPlacesProps {
  table:PokerTableViewNew
}
export interface TableRankAndPaidPlacesRef {
  showLeaderboardData: (data: ObjectType) => void
}

const DEFAULT_LEADERBOARD_DATA = {
  rank: '',
  promotion: '',
  paid: ''
}

export const TableRankAndPaidPlaces: React.FunctionComponent<any> = forwardRef((props: TableRankAndPaidPlacesProps, ref: Ref<TableRankAndPaidPlacesRef>) => {

  const [leaderboardData, setLeaderboardData] = useState(DEFAULT_LEADERBOARD_DATA)

  const showLeaderboardData = useCallback((data) => {

    const { userRank, paidPlaces, promotionName } = data || {}
    const paid = paidPlaces ? ` | ${paidPlaces} Paid` : ''
    const promotion = userRank ? String(promotionName?.toUpperCase()) || '' : ''
    const rank = userRank ? String(userRank) : ''

    setLeaderboardData({ promotion, rank, paid })
  }, [leaderboardData])

  useImperativeHandle(ref, () => ({ showLeaderboardData }))

  if (!leaderboardData.rank) {
    return null
  }

  return (
    <View style={styles.Center}>
      {leaderboardData.promotion
        ? <View style={styles.CashRoyaleBackground}>
            <CustomFastText style={styles.promotionName}>{leaderboardData.promotion}</CustomFastText>
          </View>
        : null
      }
      <View style={styles.RankAndTotalPaid}>
        <CustomFastText style={styles.RankAndTotalPaidText}>{`Rank `}</CustomFastText>
        <CustomImage style={styles.RankIcon} source={images['show_rank']} contentFit={'contain'} />
        <CustomFastText style={styles.Rank}>{leaderboardData.rank}</CustomFastText>
        {leaderboardData.paid ? <CustomFastText style={styles.RankAndTotalPaidText}>{leaderboardData.paid}</CustomFastText> : null}
      </View>
    </View>
  )
})
