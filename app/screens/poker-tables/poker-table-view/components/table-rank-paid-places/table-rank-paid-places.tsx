import { View } from 'react-native'
import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { TableRankAndPaidPlacesProps, TableRankAndPaidPlacesRef } from './table-rank-paid-places.props'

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
            <CustomText style={styles.promotionName}>{leaderboardData.promotion}</CustomText>
          </View>
        : null
      }
      <View style={styles.RankAndTotalPaid}>
        <CustomText style={styles.RankAndTotalPaidText}>{`Rank `}</CustomText>
        <CustomImage style={styles.RankIcon} source={images['show_rank']} resizeMode={'contain'} />
        <CustomText style={styles.Rank}>{leaderboardData.rank}</CustomText>
        {leaderboardData.paid ? <CustomText style={styles.RankAndTotalPaidText}>{leaderboardData.paid}</CustomText> : null}
      </View>
    </View>
  )
})
