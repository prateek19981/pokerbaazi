import { CareerStatsFilterType, CareerStatsFilterTypeYear } from '@baazi-games/js-api-services'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import React, { FC, memo, useEffect, useRef } from 'react'
import { View } from 'react-native'
import Reanimated, { SlideInDown } from 'react-native-reanimated'

import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  LoadProgressV2,
  NPSSkillCard,
  PoyLeaderboardHomeTile,
  SkillCard,
  TrophyCabinetCTA
} from '@components'
import { getImage } from '@assets'
import { CAREER_TAB_ITEMS } from '@constants'
import { UserCareerStatsData } from '@services'
import { useTheme } from '@theme'
import { images } from '@utils'
import { MSITE_PAGES } from '../../../m-site/m-site-pages'

import { TournamentScore } from '../tournament-scores/tournament-scores'
import { ITEM_HEIGHT } from '../top-scores-cash/top-scores-cash.styles'
import { makeStyles } from './career.styles'

interface ICareerProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isCareerDataLoading: boolean
  isSelf: boolean
  loadedCareerTabs: CAREER_TAB_ITEMS[]
  from: string
  userId?: number
  isActiveStatus?: boolean
  isNPS?: boolean
  selectedNPSYear: string
  selectedTopFilter: string
}

const Loader: FC = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.LoaderContainer}>
      <LoadProgressV2 />
    </View>
  )
}

const CareerComponent: FC<ICareerProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { careerData, selfCareerData, isSelf, isCareerDataLoading, loadedCareerTabs, from = '', userId, isActiveStatus = false, isNPS = false, selectedTopFilter, selectedNPSYear } = props

  const store = useStores()
  const { currentUser } = store.PoyLeaderboardStore
  const navigation = useNavigation()
  const { enabled } = store.AppStaticConfigStore?.trophyCabinetConfig || {}

  const renderItem = useRef(({ item }) => (
    <TournamentScore
      rank={item.rank}
      tournamentName={item.tournamentName}
      prizeCoinTypeId={item.prizeCoinTypeId}
      prize={item.prize}
      date={item.date}
    />
  )).current

  const onSkillScoreHelperPress = useRef(() => {
    navigation.navigate('MSite', {
      title: 'What Is Skill Score?',
      mSiteFileName: MSITE_PAGES.POY_POINTS_HTP
    })
  }).current

  useEffect(
    () => (): void => {
      if (!loadedCareerTabs.includes(CAREER_TAB_ITEMS.TourCareer)) {
        loadedCareerTabs.push(CAREER_TAB_ITEMS.TourCareer)
      }
    },
    [loadedCareerTabs]
  )

  if (isCareerDataLoading) {
    return <Loader />
  }

  const enteringEffect = loadedCareerTabs.includes(CAREER_TAB_ITEMS.TourCareer) ? undefined : SlideInDown.springify().mass(0.42)

  return (
    <Reanimated.View style={styles.Container} entering={enteringEffect}>
      {(enabled && selectedTopFilter === CareerStatsFilterType.ALL_TIME) ? <TrophyCabinetCTA isSelf={isSelf} userId={userId} userName={careerData?.userName} /> : null}
      {!!currentUser?.rank && isSelf && (selectedTopFilter === CareerStatsFilterType.POY25) &&  <PoyLeaderboardHomeTile
        userName={currentUser?.username}
        state={currentUser?.location}
        points={currentUser?.points}
        rank={currentUser?.rank}
        scoreJump={currentUser?.scoreJump}
        rankJump={currentUser?.rankJump}
        avatarImage={currentUser?.img}
        winning={String(currentUser?.prize)}
      /> }
      {isNPS
        ? (
          <NPSSkillCard
            selfCareerData={selfCareerData}
            careerData={careerData}
            isSelf={isSelf}
            from={from}
            isActiveStatus={isActiveStatus}
            isNPS={isNPS}
            selectedNPSYear={selectedNPSYear}
          />
        )
        : (
          <SkillCard
            selfCareerData={selfCareerData}
            careerData={careerData}
            isSelf={isSelf}
            isTutorialShown={store.AppStateStore.showSkillCardTutorial}
            from={from}
            onSkillScoreHelperPress={onSkillScoreHelperPress}
          />
        )}
      {!!currentUser?.rank && isSelf && (selectedTopFilter === CareerStatsFilterType.ALL_TIME) &&  <PoyLeaderboardHomeTile
        userName={currentUser?.username}
        state={currentUser?.location}
        points={currentUser?.points}
        rank={currentUser?.rank}
        scoreJump={currentUser?.scoreJump}
        rankJump={currentUser?.rankJump}
        avatarImage={currentUser?.img}
        winning={String(currentUser?.prize)}
        containerStyle={styles.POYHomeTileContainer}
      /> }
      {((isNPS && (isActiveStatus || !isSelf)) || !isNPS) &&
        <View style={styles.ScoreContainer}>
          <View style={styles.ScoreTitleContainer}>
            <CustomImage source={getImage('top_score_yellow')} style={styles.ImageIcon} resizeMode={'contain'} />
            <CustomFastText style={styles.ScoreTitle}>
              Top Scores
              <CustomFastText key={selectedNPSYear} style={[styles.ScoreTitle, styles.ScoreSubText]}>{isNPS ? ` (${selectedNPSYear})` : ' (Lifetime)'}</CustomFastText>
            </CustomFastText>
          </View>
          <CustomFlashList
            key={`top-scores-${(careerData?.topScores || []).length}`}
            data={careerData?.topScores || []}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            keyExtractor={(item) => `top-${String(item.date)}-${item.prize}-${item.rank}`}
            containerStyle={styles.ListContainer}
            contentContainerStyle={styles.FlashListContentContainer}
            emptyListMessage={'No top scores available'}
            emptyListImage={images.image_no_leaderboard}
            horizontal={!!careerData?.topScores?.length}
          />
        </View>
      }
      {((isNPS && (selectedNPSYear === CareerStatsFilterTypeYear.ALL || (parseInt(selectedNPSYear) >= Number(CareerStatsFilterTypeYear.YEAR_2025))) && (isActiveStatus || !isSelf)) || !isNPS) && (
        <View style={styles.ScoreContainer}>
          <View style={styles.ScoreTitleContainer}>
            <CustomImage source={getImage('history_yellow')} style={styles.ImageIcon} resizeMode={'contain'} />
            <CustomFastText style={styles.ScoreTitle}>Recent Scores</CustomFastText>
          </View>
          <CustomFlashList
            key={`recent-scores-${(careerData?.recentActivities || []).length}`}
            data={careerData?.recentActivities || []}
            renderItem={renderItem}
            estimatedItemSize={ITEM_HEIGHT}
            keyExtractor={(item) => `recent-${String(item.date)}-${item.prize}-${item.rank}`}
            containerStyle={[styles.ListContainer, (careerData?.recentActivities || []).length === 0 && styles.EmptyListContainer]}
            contentContainerStyle={styles.FlashListContentContainer}
            emptyListMessage={'No recent scores available'}
            emptyListImage={images.image_no_leaderboard}
            horizontal={!!careerData?.topScores?.length}
          />
        </View>
      )}
    </Reanimated.View>
  )
}

export const Career = memo(CareerComponent)
