import { getImage } from '@assets'
import { CustomFlatList, CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors, useTheme } from '@theme'
import { DATE_FORMAT, addCommasToNumber, getFormattedDate } from '@utils'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './ofc-all-cash-rewards.styles'
import { RewardListShimmer } from '../ofc-rewards/components/reward-list-shimmer'

export const ofcRewardStakesConfig = {
  micro: {
    backgroundColor: colors.palette.brownC7,
    textColor: colors.palette.brownA2
  },
  low: {
    backgroundColor: colors.palette.blueCDE,
    textColor: colors.palette.blueD8
  },
  mid: {
    backgroundColor: colors.palette.purple73,
    textColor: colors.palette.purpleA6
  },
  high: {
    backgroundColor: colors.palette.yellow208,
    textColor: colors.palette.brown966
  },
  vip: {
    backgroundColor: colors.palette.greyCD,
    textColor: colors.palette.grey53
  },
  nano: {
    backgroundColor: colors.palette.blueA7,
    textColor: colors.palette.blue276
  },
}

export const OfcAllCashRewards = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)
  const [ofcRewardData, setOfcRewardData] = useState([])
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [totalRecords, setTotalRecords] = useState(0)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const { data: result = [], totalRecords: totalNoOfRecords = totalRecords } = await store.OfcRewardsStore.getOfcRewardCashback(0)
      setOfcRewardData(result || [])
      setTotalRecords(totalNoOfRecords)
      setIsLoading(false)
    })()
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom) return
    if (ofcRewardData.length < totalRecords) {
      setIsRefreshingFromBottom(true)
      const { data: result = [], totalRecords: totalNoOfRecords = totalRecords } = await store.OfcRewardsStore.getOfcRewardCashback(1)
      setOfcRewardData([...ofcRewardData, ...result])
      setTotalRecords(totalNoOfRecords)
      setIsRefreshingFromBottom(false)
    }
  }

  const startPlayingAction = () => {
    navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
  }

  const ListEmptyComponent = () => {
    return (
      <CustomView style={styles.EmptyViewContainer}>
          <CustomView style={styles.NoDataDetails}>
            <CustomImage source={getImage('no_data')} height={180} width={180} />
            <CustomText style={styles.NoTransactionsHeading}>{'No Data Available Right Now'}</CustomText>
            <CustomText style={styles.NoTransactionsSubHeading}>{'Start Playing to see Earnings'}</CustomText>
          </CustomView>
          <CustomTouchableOpacity style={styles.GameCtaButton} onPress={startPlayingAction}>
            <CustomText style={styles.GameCtaText}>{'Play OFP Now'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
    )
  }

  const renderOfcRewardItem = ({ item, index }) => {
    const itemStakeConfig = ofcRewardStakesConfig[item.promotion_category?.toLowerCase()]
    const stakeTextStyle = {
      color: itemStakeConfig.textColor
    }
    const stakeContainerStyle = {
      backgroundColor: itemStakeConfig.backgroundColor
    }
    return (
      <CustomView style={styles.OfcRewardItem}>
        <CustomView style={styles.ItemDetailsContainer}>
            <CustomView style={[styles.StakeContainer, stakeContainerStyle]}>
                <CustomText style={[styles.OfcRewardsStakeText, stakeTextStyle]}>{item.promotion_category}</CustomText>
            </CustomView>
            <CustomView style={styles.RowCenter}>
                <CustomImage source={getImage('blinds_icon')} style={styles.BlindsIcon} />
                <CustomText style={styles.BlindsText}>{item.blinds.replaceAll(',','/')}</CustomText>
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
              <CustomImage source={getImage('cash_money')} style={styles.BlindsIcon} />
              <CustomText style={styles.AmountText}>{addCommasToNumber(item.amount || '')}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style = {styles.TimeContainer}>
          <CustomText style={styles.AmountSubText}>{'Cashback Earned'}</CustomText>
          <CustomText style={styles.DateTime}>{getFormattedDate(item.date, DATE_FORMAT.MMM_DD_H_MM_A)}</CustomText>
          </CustomView>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader title={'Lifetime Cashback'} />
      {!isLoading && ofcRewardData.length < 1 && ListEmptyComponent()}
      <CustomFlatList
        data={ofcRewardData}
        renderItem={renderOfcRewardItem}
        keyExtractor={item => item.txn_id}
        contentContainerStyle={styles.ListContainer}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
      />
      {isLoading && <CustomView style={styles.LoaderContainer}><RewardListShimmer cardHeight={104} /></CustomView>}
    </CustomView>
  )
}
