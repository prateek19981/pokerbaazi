import { getImage } from '@assets'
import { CustomFlatList, CustomImage, CustomText, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { DATE_FORMAT, addCommasToNumber, getFormattedDate } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './ofc-leaderboard-coin-balance.styles'
import { RewardListShimmer } from '../ofc-rewards/components/reward-list-shimmer'

export const ofcGameTypeConfig = {
  'regular': {
    backgroundColor: colors.palette.blue04
  },
  'ultimate': {
    backgroundColor: colors.palette.green35
  },
  'progressive': {
    backgroundColor: colors.palette.redA80
  },
}

export const OfcRewardsCoinBalance = observer((props: { route }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { category } = props.route.params || {}

  const [isLoading, setIsLoading] = useState(true)
  const [ofcRewardData, setOfcRewardData] = useState([])
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [totalRecords, setTotalRecords] = useState(0)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const { data: result = [], totalRecords: totalNoOfRecords = totalRecords } = await store.OfcRewardsStore.getOfcRewardCoinsGenerated(category, 0)
      setOfcRewardData(result || [])
      setTotalRecords(totalNoOfRecords)
      setIsLoading(false)
    })()
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom) return
    if (ofcRewardData.length < totalRecords) {
      setIsRefreshingFromBottom(true)
      const { data: result = [], totalRecords: totalNoOfRecords = totalRecords } = await store.OfcRewardsStore.getOfcRewardCoinsGenerated(category, 1)
      setOfcRewardData([...ofcRewardData, ...result])
      setTotalRecords(totalNoOfRecords)
      setIsRefreshingFromBottom(false)
    }
  }

  const renderOfcRewardItem = ({ item }) => {
    const fantasyGroup = item.game_type?.toLowerCase()
    const fantasyGroupContainerStyle = ofcGameTypeConfig[fantasyGroup]
    return (
      <CustomView style={styles.OfcRewardItem}>
        <CustomView style={styles.ItemDetailsContainer}>
            <CustomView style={styles.StakeContainer}>
                <CustomText style={styles.OfcRewardsStakeText}>{'OFP'}</CustomText>
            </CustomView>
            <CustomView style={styles.RowCenter}>
                <CustomImage source={getImage('blinds_icon')} style={styles.BlindsIcon} />
                <CustomText style={styles.BlindsText}>{item.point_value}</CustomText>
                {!!fantasyGroupContainerStyle && <CustomView style={[styles.GameTypeBadge, fantasyGroupContainerStyle]}>
                  <CustomText style={styles.GameTypeBadgeText}>{fantasyGroup}</CustomText>
                </CustomView>}
            </CustomView>
        </CustomView>
        <CustomView style={styles.DashContainer}>
          {Array(50)
            .fill(0)
            .map((_, i) => (
              <CustomView key={`dash-${i}`} style={styles.Dash} />
            ))}
        </CustomView>
        <CustomView style={styles.AmountDetailContainer}>
          <CustomView>
            <CustomView style={styles.RowCenter}>
              <CustomImage source={getImage('coin_balance')} style={styles.BlindsIcon} />
              <CustomText style={styles.AmountText}>{addCommasToNumber(item.amount)}</CustomText>
            </CustomView>
            <CustomText style={styles.AmountSubText}>{'Coins Earned'}</CustomText>
          </CustomView>
          <CustomText style={styles.DateTime}>{getFormattedDate(item.date, DATE_FORMAT.Do_MMM) + ", " + getFormattedDate(item.date, DATE_FORMAT.hh_mm_A)}</CustomText>
        </CustomView>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader title={'Coin Balance'} />
      <CustomFlatList
        data={ofcRewardData}
        renderItem={renderOfcRewardItem}
        keyExtractor={(item, index) => `${item.date}-${index}`}
        contentContainerStyle={styles.ListContainer}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
      />
      {isLoading && <CustomView style={styles.LoaderContainer}><RewardListShimmer cardHeight={104} /></CustomView>}

    </CustomView>
  )
})
