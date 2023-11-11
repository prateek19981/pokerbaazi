import React from 'react'
import { CustomText, CustomView, Divider, CustomLinearGradient, CustomFlatList, GenericErrorLottie } from '@components'
import { makeStyles } from './missions-rewards-won-tab.styles'
import { useStores } from '@models'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'

interface MissionsRewardsWonItemProps {
  creditDate: string,
  referenceNo: string,
  title: string,
  rewardType: string,
  rewardAmount: number,
}
const styles = makeStyles(colors)
const MissionRewardsWonItem = (props: MissionsRewardsWonItemProps) => {
  const { creditDate = '', referenceNo = '', title = '', rewardType, rewardAmount = 0 } = props
  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.DateAndRefContainer}>
        <CustomText style={styles.Text}>{formatDate(creditDate, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomText>
        <CustomText style={styles.Text}>{`Ref no: ${referenceNo}`}</CustomText>
      </CustomView>
      <Divider/>
      <CustomView style={styles.TitleContainer}>
        <CustomText numberOfLines={1} style={styles.Title}>{title}</CustomText>
      </CustomView>
      <CustomLinearGradient angle={90} useAngle={true} style={styles.RewardContainer} colors={[colors.palette.brown412, colors.palette.brown422, colors.palette.blue161]}>
        <CustomText style={styles.CashText}>{`${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}</CustomText>
        <CustomText style={styles.Amount}>{`+\u20B9${rewardAmount} `}</CustomText>
      </CustomLinearGradient>
    </CustomView>
  )
}

export const MissionsRewardsWonTab = () => {
  const store = useStores()
  const { rewardsWon = {} } = store.MissionsStore
  const earnedRewards = rewardsWon.earnedRewards

  const keyExtractor = (item, index) => `leaderboard-item-${item.title}-${index}`

  const renderItem = ({ item, index }) => {
    return (
      <MissionRewardsWonItem key={index} creditDate={item.creditDate}
        referenceNo={item.referenceNo}
        title={item.title}
        rewardType={item.rewardType}
        rewardAmount={item.rewardAmount}
      />
    )
  }

  const EmptyComponent = () => (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate("missions.noRewardsEarned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )

  return (
    <CustomFlatList
      data={earnedRewards}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
