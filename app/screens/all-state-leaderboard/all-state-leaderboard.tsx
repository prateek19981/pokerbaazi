import { getImage } from '@assets'
import {
  CustomFlashList,
  CustomImage,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ReanimatedScrollView,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableOverflow
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { useAnimatedRef, useScrollViewOffset, useSharedValue } from 'react-native-reanimated'
import NpcHeader from '../npc-screen/components/npc-header/npc-header'
import { NpcRulesModal } from '../npc-screen/components/npc-rules-modal/npc-rules-modal'
import { ScoreCalculationModal } from '../npc-screen/components/score-calculation-modal/score-calculation-modal'
import { VideoModal } from '../npc-screen/components/video-banner/video-modal'
import { makeStyles } from './all-state-leaderboard.styles'

interface IStateLB {
  name: string
  leaderboardId: number
  rank: number
  medals: ObjectTypeNumber
  icons: ObjectTypeString
  isWinnerState: boolean
}
interface NpcItemProps {
  containerStyle?: ObjectType
  item: IStateLB
  onCardPress: FunctionType
}

export const NpcItem = React.memo((props: NpcItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { item, onCardPress } = props

  const gradientColors = ['rgba(182, 142, 74, 0.24)', 'rgba(0, 0, 0, 0.05)', 'rgba(182, 142, 74, 0.28)']

  return (
    <CustomTouchableOpacity onPress={() => onCardPress(item)}>
      <CustomLinearGradient colors={gradientColors} style={styles.ListItemContainer} start={{ x: 0.974, y: 0 }} end={{ x: 0, y: 1 }}>
        <CustomView style={styles.Row}>
          <CustomView style={styles.RankContainer}>
            <CustomText style={styles.Rank} testID={'actual-leaderboard-rank'}>
              {item?.rank}
            </CustomText>
          </CustomView>
          <CustomView style={styles.RowJustifyBetween}>
            <CustomView style={styles.TrophyIconView}>
              <CustomText style={styles.StateText} numberOfLines={1} testID={'state-name'}>
                {item?.name}
              </CustomText>
              {!!item?.isWinnerState && (
                <CustomImage source={getImage('image_npc_trophy_icon')} style={styles.MedalIcon} resizeMode={'contain'} />
              )}
            </CustomView>

            <CustomView style={styles.RowCenter} testID={'player-medals'}>
              <CustomImage source={getImage('image_npc_medal_gold')} style={styles.MedalIcon} resizeMode={'contain'} />
              <CustomText style={styles.IndividualScoreText}>{item?.medals?.gold}</CustomText>
              <CustomImage source={getImage('image_npc_medal_silver')} style={styles.MedalIcon} resizeMode={'contain'} />
              <CustomText style={styles.IndividualScoreText}>{item?.medals?.silver}</CustomText>
              <CustomImage source={getImage('image_npc_medal_bronze')} style={styles.MedalIcon} resizeMode={'contain'} />
              <CustomText style={styles.IndividualScoreText}>{item?.medals?.bronze}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )
})

export const AllStateLeaderboard = observer(() => {
  const [scoreCalculationModalVisible, updateScoreCalculationModal] = useState(false)
  const [npcRulesModalVisible, updateNpcRulesModal] = useState(false)
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)
  const translateX = useSharedValue(0)

  const { stateLeaderboards, updateSelectedStateId } = store.NPCStore
  const [videoUrl, updateVideoUrl] = useState('')

  const navigation = useNavigation()

  const onBackButtonPress = (): void => {
    navigation.goBack()
  }
  const onCardPress = (stateId: number): void => {
    navigation.goBack()
    updateSelectedStateId(stateId)
  }

  const ListHeader = (): React.JSX.Element => (
    <CustomLinearGradient
      colors={['#151515', '#000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0.061, 0.9]}
      useAngle={true}
      angle={180}
      style={styles.ListHeader}
    >
      <CustomView style={[styles.RankContainer, styles.RankContainerHeader]}>
        <CustomText style={styles.ListHeaderText} testID={'header-leaderboard-rank'}>
          {'Rank'}
        </CustomText>
      </CustomView>
      <CustomView style={styles.RowJustifyBetween}>
        <CustomText style={styles.ListHeaderText} testID={'header-player-name'}>
          {'State'}
        </CustomText>
        <CustomTouchableOpacity
          style={styles.RowCenter}
          onPress={() => {
            updateScoreCalculationModal(true)
            trackEventCleverTap(TRACK_EVENTS.NPC_SCORE_INFO_CLICKED, store?.AuthStore, { screenName: 'All State Ranking' })
          }}
        >
          <CustomText style={styles.ListHeaderText} testID={'header-player-score'}>
            {'Medals'}
          </CustomText>
          <Icon testID={'header-info-icon'} name={'info-icon-big'} size={12} color={colors.palette.white} style={styles.InfoIcon} />
        </CustomTouchableOpacity>
      </CustomView>
    </CustomLinearGradient>
  )

  const renderItem = ({ item }): React.JSX.Element => <NpcItem item={item} onCardPress={onCardPress} />

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity
      testID={'top-detailed-info-icon'}
      style={styles.SearchContainer}
      onPress={() => {
        updateNpcRulesModal(true)
        trackEventCleverTap(TRACK_EVENTS.NPC_QUESTION_MARK_CLICKED, store?.AuthStore, { screenName: 'All State Ranking' })
      }}
    >
      <Icon name="header-question" color={colors.palette.white} size={20} />
    </CustomTouchableOpacity>
  )

  const EmptyComponent = (): React.JSX.Element => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomImage source={getImage('image_npc_no_data')} style={styles.NoDataIcon} resizeMode={'contain'} />
      <CustomText style={styles.EmptyViewHeading}>{'Leaderboard is Live'}</CustomText>
      <CustomText style={styles.EmptyViewSubHeading}>{'Rankings coming soon'}</CustomText>
      <CustomTouchableOpacity onPress={() => updateNpcRulesModal(true)}>
        <CustomLinearGradient style={styles.EmptyViewInfoContainer} colors={['#28282E', '#1A1A1C']}>
          <CustomText style={styles.EmptyViewInfo}>{'Discover how your rank is calculated'}</CustomText>
          <Icon name={'header-question'} style={styles.IconQuestion} color={colors.palette.white} size={16} />
        </CustomLinearGradient>
      </CustomTouchableOpacity>
    </CustomView>
  )

  return (
    <View style={styles.Container}>
      <CustomView style={styles.Container}>
        <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
        <ReanimatedScrollView ref={scrollRef} scrollEventThrottle={16}>
          <NpcHeader scrollOffset={scrollOffset} updateVideoUrl={updateVideoUrl} isFromAllStatesLeaderboard />
          <Reanimated.View style={{ transform: [{ translateX }], backgroundColor: colors.palette.black00 }}>
            {stateLeaderboards?.length
              ? (
                <>
                  <ListHeader />
                  <CustomFlashList
                    drawDistance={3 * Device.screenHeight}
                    data={stateLeaderboards}
                    getItemType={(item) => item.section}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => `${item.username}-${index}`}
                    initialScrollIndex={0}
                    estimatedItemSize={120}
                  />
                </>
              )
              : (
                <EmptyComponent />
              )}
          </Reanimated.View>
        </ReanimatedScrollView>
        <ScoreCalculationModal
          scoreCalculationModalVisible={scoreCalculationModalVisible}
          updateScoreCalculationModal={updateScoreCalculationModal}
          isFromAllStateLeaderbaord={true}
        />
        <NpcRulesModal npcRulesModalVisible={npcRulesModalVisible} updateNpcRulesModal={updateNpcRulesModal} />
        <VideoModal playBannerVideoUrl={videoUrl} updatePlayBannerVideoUrl={updateVideoUrl} />
        <ScreenHeaderScrollable
          scrollY={scrollOffset}
          titleStyle={styles.HeaderTitle}
          title={''}
          dividerOffset={50}
          rightComponent={rightComponent()}
          onBackButtonPress={onBackButtonPress}
        />
      </CustomView>
    </View>
  )
})
