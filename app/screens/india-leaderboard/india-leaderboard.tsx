import { getImage } from '@assets'
import {
  CustomFlashList,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IUserData,
  LoadProgress,
  NpcItem
} from '@components'
import { useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { makeStyles } from './india-leaderboard.styles'
import { tabs } from '../../navigation/npc-navigator'

interface IIndiaLeaderboard {
  isStateLb?: boolean
}
export const IndiaLeaderboard: React.FC<IIndiaLeaderboard> = observer((props) => {
  const { isStateLb = false } = props
  const store = useStores()
  const isFocused = useIsFocused()

  const [reRenderCount, setReRenderCount] = useState(0)
  const updatedCount = () => setReRenderCount(reRenderCount + 1)

  useEffect(() => {
    if (!isFocused) {
      updatedCount()
    }
  }, [isFocused])

  const { updateScoreCalculationModal, fetchUserMedalsData, updateNpcRulesModal, stateLeaderboards, updateSelectedStateId } = store.NPCStore
  const { indiaLbUserList, selectedNpcState, stateWiseLbUserList, updateActiveTab, isLeaderboardEnded } = store.NPCStore

  const { currentUserState, currentUserIndia } = store.NPCStore
  const currentUser: IUserData = isStateLb ? currentUserState : currentUserIndia
  const isCurrentUserStateSelected = currentUser?.location?.toLowerCase() === selectedNpcState?.name?.toLowerCase()

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [sliderHeight, setSliderHeight] = useState(0)

  const data = isStateLb ? stateWiseLbUserList : indiaLbUserList

  const [isLoading, setLoading] = useState(isStateLb)

  const refreshUserList = useRef(async (npcStateLeaderboardId) => {
    setLoading(true)
    await store.NPCStore.fetchStateLeaderboardData(npcStateLeaderboardId)
    setLoading(false)
  }).current

  useEffect(() => {
    if (isStateLb && selectedNpcState.leaderboardId) {
      refreshUserList(selectedNpcState.leaderboardId)
    }
  }, [selectedNpcState.leaderboardId, isStateLb])

  const ListBottomPadding = {
    height: Math.max(sliderHeight - 15, 44)
  }

  const NoDataBottomPadding = {
    paddingBottom: sliderHeight + 40
  }
  const EmptyComponent = (): React.JSX.Element => (
    <CustomImageBackground source={getImage('image_npc_no_data_bg')} style={styles.EmptyViewContainer}>
      <CustomScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.ContentContainerStyle, NoDataBottomPadding]}
      >
        <CustomImage source={getImage('image_npc_no_data')} style={styles.NoDataIcon} resizeMode={'contain'} />
        <CustomText style={styles.EmptyViewHeading}>{'Leaderboard is Live'}</CustomText>
        <CustomText style={styles.EmptyViewSubHeading}>{isStateLb ? 'No player has earned a medal so far from this state' : 'Rankings coming soon'}</CustomText>
        <CustomTouchableOpacity onPress={() => updateNpcRulesModal(true)}>
          <CustomLinearGradient style={styles.EmptyViewInfoContainer} colors={['#28282E', '#1A1A1C']}>
            <CustomText style={styles.EmptyViewInfo}>{'Discover how your rank is calculated'}</CustomText>
            <Icon name={'header-question'} style={styles.IconQuestion} color={colors.palette.white} size={16} />
          </CustomLinearGradient>
        </CustomTouchableOpacity>
      </CustomScrollView>
    </CustomImageBackground>
  )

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
      <CustomView style={styles.RankContainer}>
        <CustomText style={styles.ListHeaderText} testID={'header-leaderboard-rank'}>
          {'Rank'}
        </CustomText>
      </CustomView>
      <CustomView style={styles.RowJustifyBetween}>
        <CustomText style={styles.ListHeaderText} testID={'header-player-name'}>
          {'Player'}
        </CustomText>
        <CustomTouchableOpacity
          style={styles.RowCenter}
          onPress={() => {
            updateScoreCalculationModal(true)
            trackEventCleverTap(TRACK_EVENTS.NPC_SCORE_INFO_CLICKED, store?.AuthStore, {
              screenName: isStateLb ? 'State Leaderboard' : 'India Leaderboard'
            })
          }}
        >
          <CustomText testID={'header-player-score'} style={styles.ListHeaderText}>
            {'Score'}
          </CustomText>
          <Icon testID={'header-info-icon'} name={'info-icon-big'} size={12} color={colors.palette.white} style={styles.InfoIcon} />
        </CustomTouchableOpacity>
      </CustomView>
    </CustomLinearGradient>
  )

  const onPressCardEventTrack = (userData: IUserData, cta: string): void => {
    const eventName = isStateLb ? TRACK_EVENTS.NPC_STATE_RANK_CARD_CLICKED : TRACK_EVENTS.NPC_PLAYER_CARD_CLICKED
    trackEventCleverTap(eventName, store?.AuthStore, {
      username: userData.username,
      total_score: userData.points,
      medals: userData.medals?.total,
      medals_bifurcation: JSON.stringify(userData.medals),
      state: userData.location,
      rank: userData.rank,
      cta: cta,
      screenName: isStateLb ? 'State Leaderboard' : 'India Leaderboard'
    })
  }

  const onUsernamePress = (userData: IUserData): void => {
    const currentRouteName = 'NpcLeaderboard'
    navigation.navigate('DrawerMyCareer', {
      initialCareerTab: 'nps',
      userId: userData.userId,
      userName: userData.username,
      from: currentRouteName,
      goBackRoute: currentRouteName
    })
    onPressCardEventTrack(userData, 'username')
  }

  const onStatePress = (userData: IUserData): void => {
    updateSelectedStateId(stateLeaderboards.find((item: { name: string }) => item?.name.toLowerCase() === userData.location.toLowerCase()))
    navigation.navigate('State Leaderboard')
    updateActiveTab(tabs[1].name)
    onPressCardEventTrack(userData, 'state')
  }
  const renderItem = ({ item }): React.JSX.Element => (
    <NpcItem
      isStateLb={isStateLb}
      onMedalPress={(userData: IUserData) => {
        fetchUserMedalsData(userData.userId)
        onPressCardEventTrack(userData, 'points')
      }}
      item={item}
      isCurrentUser={item.username === currentUser.username}
      onUsernamePress={onUsernamePress}
      onStatePress={onStatePress}
      isLeaderboardEnded={isLeaderboardEnded}
    />
  )

  const renderIndiaTopStrip = (
    <CustomView style={styles.HeaderLineContainerBorder}>
      <CustomLinearGradient
        colors={[colors.palette.yellow24, colors.palette.black05, colors.palette.yellow28]}
        start={{ x: 0.86, y: 0.13 }} // Corresponds to 286 degrees
        end={{ x: 0.1, y: 0.9 }}
        style={styles.HeaderLineContainer}
      >
        <CustomImage source={getImage('image_npc_flight_icon')} style={styles.FlightIcon} resizeMode={'contain'} />
        <CustomText style={styles.HeaderText}>{'Rise to the Top 12 and battle it out in Goa'}</CustomText>
      </CustomLinearGradient>
    </CustomView>
  )

  const renderStateTopStrip = (
    <CustomTouchableOpacity
      style={styles.StateHeaderLineContainerBorder}
      onPress={() => {
        navigation.navigate('NpcAllStateLeaderboard')
        trackEventCleverTap(TRACK_EVENTS.NPC_VIEW_ALL_STATE_RANKING_CLICKED, store?.AuthStore, { state: currentUser?.location })
      }}
    >
      <CustomView style={styles.StateHeaderLineTextBox}>
        <CustomText style={styles.StateHeaderText}>{'View All States Medal Tally'}</CustomText>
      </CustomView>
      <CustomLinearGradient
        colors={['#B68E4A', '#FFD599', '#B68E4A']}
        start={{ x: 0.1, y: 0.1 }} // Corresponds to 286 degrees
        end={{ x: 0.1, y: 0.9 }}
        style={styles.StateHeaderLineArrowBox}
      >
        <CustomImage
          source={getImage('image_npc_arrow_down')}
          style={styles.ArrowIcon}
          resizeMode={'contain'}
          tintColor={colors.palette.black212}
        />
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )

  const renderCompleteKyc = (
    <CustomTouchableOpacity
      style={styles.KycHeaderLineContainerBorder}
      onPress={() => {
        navigation.navigate('DrawerKycWrapper')
        trackEventCleverTap(TRACK_EVENTS.NPC_KYC_BUTTON_CLICKED, store?.AuthStore, { state: currentUser?.location })
      }}
    >
      <CustomView style={styles.StateHeaderLineTextBox}>
        <CustomImage source={getImage('image_npc_gold_info')} style={styles.KycInfoIcon} />
        <CustomText style={styles.KycHeaderText}>{'Complete your KYC to get ranked'}</CustomText>
      </CustomView>
      <CustomLinearGradient
        colors={['#B68E4A', '#FFD599', '#B68E4A']}
        start={{ x: 0.1, y: 0.1 }} // Corresponds to 286 degrees
        end={{ x: 0.1, y: 0.9 }}
        style={styles.KycStateHeaderLineArrowBox}
      >
        <CustomImage
          source={getImage('image_npc_arrow_down')}
          style={styles.KycArrowIcon}
          resizeMode={'contain'}
          tintColor={colors.palette.black212}
        />
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )

  const isKycVerified = currentUser?.isKycDone
  const showGoldenCardShadow = isStateLb || !isKycVerified || currentUser.isQualified
  const showWinAtLeast = isStateLb && isKycVerified && !currentUser.rank

  const showBottomCurrentUser = !isKycVerified || (isStateLb ? isCurrentUserStateSelected : !!data?.length && currentUser.rank)
  const renderCurrentUserTile = (
    <NpcItem
      isStateLb={isStateLb}
      onMedalPress={(userData: IUserData) => {
        fetchUserMedalsData(userData.userId)
        onPressCardEventTrack(userData, 'points')
      }}
      onUsernamePress={onUsernamePress}
      onStatePress={onStatePress}
      item={currentUser}
      isCurrentUser
      isRenderFromBottom
      isLeaderboardEnded={isLeaderboardEnded}
    />
  )

  return (
    <CustomView style={styles.Container}>
      {isStateLb ? renderStateTopStrip : renderIndiaTopStrip}
      {data?.length
        ? (
          <>
            <ListHeader />
            <CustomFlashList
              key={reRenderCount}
              drawDistance={3 * Device.screenHeight}
              ListEmptyComponent={EmptyComponent()}
              containerStyle={styles.containerStyle}
              data={data}
              getItemType={(item) => item.section}
              renderItem={renderItem}
              keyExtractor={(item, index) => `${item.username}-${index}`}
              estimatedItemSize={120}
              ListFooterComponent={() => <CustomView style={ListBottomPadding} />}
            />
          </>
        )
        : (
          <EmptyComponent />
        )}
      {showBottomCurrentUser && (
        <CustomLinearGradient
          colors={['rgba(0, 0, 0, 0)', showGoldenCardShadow ? '#2C2212' : '#4E4E4E']} // Colors in the gradient
          locations={[0, 0.3137]} // Corresponding locations for the colors
          start={{ x: 0.5, y: showGoldenCardShadow ? -0.1471 : -0.0171 }} // Start point (180deg is equivalent to bottom to top)
          end={{ x: 0.5, y: 1 }} // End point
          style={[styles.BottomRowGradient, showWinAtLeast && styles.BottomRowGradientWithWinText]}
          onLayout={({ nativeEvent }) => setSliderHeight(nativeEvent.layout.height)}
        >
          {showWinAtLeast && (
            <CustomView style={styles.WinAtLeastView}>
              <CustomText style={styles.WinAtLeastText}>Win at least 1 medal to get ranked..</CustomText>
            </CustomView>
          )}
          {isKycVerified ? renderCurrentUserTile : renderCompleteKyc}
        </CustomLinearGradient>
      )}
      {isLoading && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
    </CustomView>
  )
})
