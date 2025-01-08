import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon, PoyLeaderboardUpdateTile } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React from 'react'
import { ThreeDaysUpdateTitle } from '../three-days-update-tile'
import { makeStyles } from './my-performance.styles'

const backendKeyMap = {
  'roi': 'penalizeRoiPercentile',
  'itm': 'penalizeItmPercentile',
  'tournamentsPlay': 'tPlayedPercentile',
  'winnings': 'totalAmountWonPercentile',
  'finalTable': 'ftCountPercentile',
  '1stRank': 'rank1Percentile',
  'biggestScore': 'biggestAmountWonPercentile'
}
export interface ISkillPoint {
  imageUri: string
  title: string
  subTitle?: string
  weight: number
  description: string
  key: string
}

export interface MyPerformanceProps {
  title: string
  subTitle: string
  gameStatsTitle: string
  gameStatsDesc: string
  points: ISkillPoint[]
  pointsOrder: string[]
  user3DayData: any
  currentUser: any
  showPoyButton: boolean
  scrollToWhatElement: FunctionType
}

export const MyPerformance: React.FC<MyPerformanceProps> = (props) => {
  const { title, gameStatsTitle, gameStatsDesc, points, pointsOrder, user3DayData, currentUser, showPoyButton, scrollToWhatElement } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { homeScreenModal } = poyLeaderboardConfig
  const { motivationalMessage } = homeScreenModal

  const pointsList = (pointsOrder || []).map((key) => points.find((el) => el.key === key))

  const firstThree = pointsList.slice(0, 3).map((point) => ({ ...point, value: user3DayData[backendKeyMap[point.key]] }))
  const nextFour = pointsList.slice(3).map((point) => ({ ...point, value: user3DayData[backendKeyMap[point.key]] }))

  const isInItm = currentUser?.prize != '' && currentUser?.prize != '0'
  return (
    <CustomView style={styles.MyPerformance}>
      <CustomText style={styles.TitleText}>{title}</CustomText>
      <CustomImage source={getImage('image_rank_up_bg')} style={styles.ArrowImages} />
      <CustomView style={styles.StatsTile}>
        <ThreeDaysUpdateTitle
          {...user3DayData}
          avatarImage={user3DayData.img}
          userName={user3DayData?.username}
          state={user3DayData?.location}
          points={user3DayData?.skillScore}
          rank={user3DayData?.skillScoreRank}
          prizeAmount={String(currentUser?.prize)}
          rankJump={user3DayData?.rankJump}
          scoreJump={user3DayData?.scoreJump}
          isInItm={isInItm}
          showPoyButton={showPoyButton}
          itmMessage={
            currentUser?.rank === 1
              ? motivationalMessage?.rankFirst.message
              : user3DayData?.rankJump > 0
                ? motivationalMessage?.rankUpItm.message
                : motivationalMessage?.rankDownItm.message
          }
          motivationalMsg={motivationalMessage?.rankNoChange.message}
        />
      </CustomView>

      <CustomView style={styles.TitleTextView}>
        <CustomText style={styles.TitleText2}>{gameStatsTitle}</CustomText>
        <CustomTouchableOpacity style={styles.IconStyle} onPress={scrollToWhatElement} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.palette.black212} size={14} />
        </CustomTouchableOpacity>
      </CustomView>
      <CustomView style={styles.FlexRowStyle}>
        <CustomView style={[styles.CardsColumn, styles.MarginRight]}>
          {firstThree.map((el, index) => (
            <CustomView key={index} style={[styles.CardsStyle, styles.ExtraPadding]}>
              <CustomView style={styles.TextBoxStyle}>
                <CustomText style={styles.RuleCardTitle}>{`${el?.title} ${el?.subTitle}`}</CustomText>
                <CustomText style={styles.RuleCardSubTitle}>{el?.value}</CustomText>
              </CustomView>
              <CustomImage style={styles.RuleCardImg} source={{ uri: el?.imageUri }} />
            </CustomView>
          ))}
        </CustomView>
        <CustomView style={styles.CardsColumn}>
          {nextFour.map((el, index) => (
            <CustomView key={index} style={styles.CardsStyle}>
              <CustomView style={styles.TextBoxStyle}>
                <CustomText style={styles.RuleCardTitle}>{`${el?.title} ${el?.subTitle}`}</CustomText>
                <CustomText style={styles.RuleCardSubTitle}>{el?.value}</CustomText>
              </CustomView>
              <CustomImage style={styles.RuleCardImg} source={{ uri: el?.imageUri }} />
            </CustomView>
          ))}
        </CustomView>
      </CustomView>
      <CustomView>
        <CustomText style={styles.RuleCardDesc}>{gameStatsDesc}</CustomText>
      </CustomView>
    </CustomView>
  )
}
