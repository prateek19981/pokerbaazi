import React, { useRef, memo, useCallback } from 'react'
import { CustomFastText, CustomView, Divider, CustomLinearGradient, CustomFlatList, GenericErrorLottie } from '@components'
import { makeStyles } from './missions-rewards-won-tab.styles'
import { useStores } from '@models'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'

interface MissionsRewardsWonItem {
  creditDate: string,
  referenceNo: string,
  title: string,
  rewardType: string,
  rewardAmount: number,
}
const styles = makeStyles(colors)

const MissionRewardsWonItem = memo((props: MissionsRewardsWonItem) => {
  const { creditDate = '', referenceNo = '', title = '', rewardType, rewardAmount = 0 } = props
  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.DateAndRefContainer}>
        <CustomFastText style={styles.Text}>{formatDate(creditDate, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomFastText>
        <CustomFastText style={styles.Text}>{`Ref no: ${referenceNo}`}</CustomFastText>
      </CustomView>
      <Divider/>
      <CustomView style={styles.TitleContainer}>
        <CustomFastText numberOfLines={1} style={styles.Title}>{title}</CustomFastText>
      </CustomView>
      <CustomLinearGradient angle={90} useAngle={true} style={styles.RewardContainer} colors={[colors.palette.brown412, colors.palette.brown422, colors.palette.blue161]}>
        <CustomFastText style={styles.CashText}>{`${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}</CustomFastText>
        <CustomFastText style={styles.Amount}>{`+\u20B9${rewardAmount} `}</CustomFastText>
      </CustomLinearGradient>
    </CustomView>
  )
})

export const MissionsRewardsWonTab = () => {
  const store = useStores()
  const { rewardsWon = {} } = store.MissionsStore
  const earnedRewards = rewardsWon.earnedRewards

  const keyExtractor = (item: MissionsRewardsWonItem, index: number) => `missions-reward-item-${item.title}-${index}`

  const renderItem = useCallback(({ item, index }) => {
    return (
      <MissionRewardsWonItem key={index} creditDate={item.creditDate}
        referenceNo={item.referenceNo}
        title={item.title}
        rewardType={item.rewardType}
        rewardAmount={item.rewardAmount}
      />
    )
  }, [])

  const EmptyComponent = useRef(() => (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate("missions.noRewardsEarned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )).current

  return (
    <CustomFlatList
      data={earnedRewards}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
