import React, { memo, useMemo, useRef, useState } from 'react'
import {  View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomFlashList, CustomImage, CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { config } from '@config'

import WinnersDefault from './winners-default'

import GoldMedal from '../../../assets/gold-medal.svg'
import SilverMedal from '../../../assets/silver-medal.svg'
import BronzeMedal from '../../../assets/bronze-medal.svg'

import { ListItemProps, UserListProps } from './user-list.props'
import { makeStyles } from './user-list.styles'
import { translate } from '@translate'
import { LeaderboardGameType } from '@constants'

enum LIST_SECTIONS {
  EMPTY_VIEW = 'EMPTY_VIEW',
  PRIZE_STRUCTURE = 'PRIZE_STRUCTURE',
  HEADER = 'HEADER',
  RANK = 'RANK'
}

const Badge = ({ rank, isCurrentUser = false }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  switch (rank) {
    case 1 : return <GoldMedal height={30} width={30}/>
    case 2 : return <SilverMedal height={30} width={30}/>
    case 3 : return <BronzeMedal height={30} width={30}/>
    default: return <CustomFastText style={[styles.TextParagraph, isCurrentUser && styles.TextSelf]}>{rank}</CustomFastText>
  }

}

const PrizeListHeader = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
      <CustomFastText style={styles.PrizeListTitle}>Rank</CustomFastText>
      <CustomFastText style={styles.PrizeListTitle}>Prize</CustomFastText>
    </View>
  )
}

const UserListHeader = ({ howItWorks, promotionType, leaderboardTypeDetails }) => {

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.HeaderContentContainer}>
      <View style={styles.RankColumn}>
        <CustomFastText style={styles.TextCaption}>Rank</CustomFastText>
      </View>
      <View style={styles.PlayerColumn}>
        <CustomFastText style={styles.PlayerColumnHeader}>Player</CustomFastText>
      </View>
      <View style={styles.CoinsColumn}>
        {promotionType === 'lic' ? (
          <View style={styles.ScoreBlock}>
            <CustomFastText style={styles.LicTextCaption}>Score</CustomFastText>
            {howItWorks && (
              <CustomTouchableOpacity
                onPress={() => {
                  navigation.navigate('SpecialSeriesLeaderboardDetails', {
                    name: leaderboardTypeDetails?.name,
                    description: howItWorks,
                    title: 'How it Works?',
                  })
                }}
                hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
              >
                <CustomImage source={images.image_question_circle} style={styles.QuestionImage} />
              </CustomTouchableOpacity>
            )}
          </View>
        ) : (
          <CustomFastText style={styles.TextCaption}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomFastText>
        )}
      </View>
      <View style={styles.PrizeColumn}>
        <CustomFastText style={styles.PrizeColumnHeader}>Prize</CustomFastText>
      </View>
    </View>
  )
}

const WinnersPodium = ({ onUserPress, topUsers, showEmptyComponentInList, leaderboardTypeDetails }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomImageBackground source={images.image_nps_bg} contentFit={'cover'} style={styles.PodiumBackground}>
      <View style={styles.PodiumContainer}>
        <View style={styles.BadgeInnerView}>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank2?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank2)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_silver_icon} />
            {topUsers?.rank2?.prize === '' ? (
              <CustomFastText style={styles.PrizeText}>{'\u20B9'} 0</CustomFastText>
            ) : (
              <CustomFastText style={[styles.PodiumPrize, { color: colors.palette.grey58 }]}>
                {'\u20B9'}
                {topUsers?.rank2?.prize}
              </CustomFastText>
            )}
            {!showEmptyComponentInList && (
              <CustomFastText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank2?.points, true, false)}
              </CustomFastText>
            )}
          </CustomTouchableOpacity>
        </View>
        <View style={styles.BadgeTopWinner}>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank1?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank1)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_gold_icon} />
            {topUsers?.rank1?.prize === '' ? (
              <CustomFastText style={styles.PrizeText}>{'\u20B9'} 0</CustomFastText>
            ) : (
              <CustomFastText style={[styles.PodiumPrize, { color: colors.palette.yellowA6 }]}>
                {'\u20B9'}
                {topUsers?.rank1?.prize}
              </CustomFastText>
            )}
            {!showEmptyComponentInList && (
              <CustomFastText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank1?.points, true, false)}
              </CustomFastText>
            )}
          </CustomTouchableOpacity>
        </View>
        <View style={styles.BadgeInnerView}>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank3?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_bronze_icon} />
            {topUsers?.rank3?.prize === '' ? (
              <CustomFastText style={styles.PrizeText}>{'\u20B9'} 0</CustomFastText>
            ) : (
              <CustomFastText style={[styles.PodiumPrize, { color: colors.palette.brown99 }]}>
                {'\u20B9'}
                {topUsers?.rank3?.prize}
              </CustomFastText>
            )}
            {!showEmptyComponentInList && (
              <CustomFastText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank3?.points, true, false)}
              </CustomFastText>
            )}
          </CustomTouchableOpacity>
        </View>
      </View>
    </CustomImageBackground>
  )
}

const ListEmptyComponent = ({ gameType, isActive, updateNote, promotionUri }) => {

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <GenericErrorLottie
    detail={'Leaderboard is live'}
    lottieSource={isActive ? images.image_is_live_in : images.image_leaderboard_not_started}
    style={styles.ErrorMessageImageSize}
    isLottie={false}
    isImage={true}
    info={updateNote || (gameType !== 'cash' ? 'Rankings will be updated at 7 AM daily' : 'Rankings will be updated within 20 minutes')}
    actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
    onPress={async() => {
      navigation.navigate('BrowserView', { uri: promotionUri, title: 'Promotions' })
    }}
  />
  )
}

const ListItem = memo((props: ListItemProps) => {
  const { username, rank, points, prize, isPodium, isCurrentUser } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const UserView = () => (
    <>
      <View style={[styles.CardContainer, isCurrentUser && styles.CardContainerSelfHighlight]}>
        <View style={styles.RankColumn}>
          <Badge rank={rank} isCurrentUser={isCurrentUser} />
        </View>
        <View style={styles.PlayerColumn}>
          <CustomFastText style={[styles.TextPrimary, isCurrentUser && styles.TextSelf]} numberOfLines={1} ellipsizeMode={'tail'}>{username || '-'}</CustomFastText>
        </View>
        <View style={styles.CoinsColumn}>
          <CustomFastText style={[styles.TextPrimaryBlack, isCurrentUser && styles.TextSelf]}>{convertNumberToCommasKLC(points, true, false)}</CustomFastText>
        </View>
        <View style={styles.PrizeColumn}>
          <CustomImage source={images.image_games_tournament_entry} style={styles.PrizeIcon} />
          <CustomFastText style={[styles.TextPrimaryLevel, isCurrentUser && styles.TextSelf]}>
            {translate('common.rupee')}{isPodium ? (prize || 0) : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
          </CustomFastText>
        </View>
      </View>
    </>
  )

  return <UserView />
})

const PrizeStructure = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.PrizeStructureView}>
      <CustomFastText style={styles.PrizeStructureText}>PRIZE STRUCTURE</CustomFastText>
    </View>
  )
}

const UserListComponent = (props: UserListProps) => {
  const {
    gameType,
    selectedCashPromotion,
    isActive,
    leaderboardTypeDetails,
    promotionType,
    stakesGroup,
    gameFormat,
  } = props

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [floatView, setFloatView] = useState(true)

  const store = useStores()
  const { currentUser, leaderboardUserList, topUsers, isPodium, isDummyList, isErrorUserList, howItWorks, updateNote } =
    store.LeaderboardStore

  const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
  const promotionUri =
    leaderboardTypeDetails?.promotionLink || (gameType === 'cash' ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS)

  const listItems = useMemo(() => {
    const data = []
    if (showEmptyComponentInList) {
      data.push({ section: LIST_SECTIONS.EMPTY_VIEW })
      data.push({ section: LIST_SECTIONS.PRIZE_STRUCTURE })
    } else {
      data.push({ section: LIST_SECTIONS.RANK })
    }
    if (leaderboardUserList.length || gameType === 'cash') {
      data.push({ section: LIST_SECTIONS.HEADER })
      data.push(...leaderboardUserList)
    }

    return data

  }, [leaderboardUserList, showEmptyComponentInList])

  const onUserPress = (userData) => {
    navigation.navigate('LeaderboardUserModal', {
      userData,
      gameType,
      promotionType,
      leaderboardTypeDetails,
      isPodium,
      selectedCashPromotion,
    })
  }

  const renderItem = ({ item, index }) => {

    switch (item.section) {

      case LIST_SECTIONS.PRIZE_STRUCTURE : return <PrizeStructure/>

      case LIST_SECTIONS.HEADER : return showEmptyComponentInList ? <PrizeListHeader /> : <UserListHeader howItWorks={howItWorks} promotionType={promotionType} leaderboardTypeDetails={leaderboardTypeDetails}/>

      case LIST_SECTIONS.RANK : return isPodium ? <WinnersPodium leaderboardTypeDetails={leaderboardTypeDetails} onUserPress={onUserPress} showEmptyComponentInList={showEmptyComponentInList} topUsers={topUsers} /> : null

      case LIST_SECTIONS.EMPTY_VIEW : return (
        <ListEmptyComponent
          isActive={isActive}
          gameType={gameType}
          promotionUri={promotionUri}
          updateNote={updateNote}
        />
      )

      default : return (
        <ListItem
          username={item.username}
          points={item.points}
          prize={item.prize}
          index={index}
          rank={item.rank}
          showEmptyComponentInList={showEmptyComponentInList}
          isPodium={isPodium}
          isCurrentUser={item.username === currentUser.username}
        />
      )
    }
  }

  const renderHeader = () => {

    const onLeaderboardButtonPress = async() => {
      const { gameType, groupId, promotionType, overrideParams } = props

      const { promotionList } = await store.LeaderboardStore.fetchLeaderboardData(gameType === 'cash' ? LeaderboardGameType.CashLeaderboard : LeaderboardGameType.TournamentLeaderboard)
      const selectedPromotionIndex = promotionList.findIndex((item) => formatDate(item?.promotionEndDate, DATE_FORMAT.YYYY_MM_DD) === formatDate(leaderboardTypeDetails?.endDate, DATE_FORMAT.YYYY_MM_DD))
      props.closeModal()
      if (selectedPromotionIndex >= 0) {
        navigation.navigate('LeaderboardInfo', {
          gameType,
          startingIn: 'Active Now',
          isIntervalActive: true,
          isAfterStartTime: true,
          leaderBoardFinished: false,
          goBackRoute: "PokerTableMain",
          groupId,
          promotionType,
          selectedPromotionIndex: selectedPromotionIndex < 0 ? 0 : selectedPromotionIndex,
          overrideParams,
          stakesGroup,
          gameFormat
        })
      }
    }

    return (
      <WinnersDefault
        {...props}
        promotion={selectedCashPromotion}
        isPodium={isPodium}
        leaderboardTypeDetails={leaderboardTypeDetails}
        onUserPress={onUserPress}
        showEmptyComponentInList={showEmptyComponentInList}
        topUsers={topUsers}
        currentUser={currentUser}
        stakesGroup={stakesGroup}
        gameFormat={gameFormat}
        onLeaderboardButtonPress={onLeaderboardButtonPress}
      />
    )
  }

  const StickySelfRow = useMemo(() => {
    if (floatView && currentUser?.username) {
      return (
        <View style={styles.StickyContainer}>
          <ListItem
            username={currentUser.username}
            points={currentUser.points || '0'}
            prize={currentUser.prize || 0}
            index={3456}
            rank={currentUser.rank || '-'}
            showEmptyComponentInList={showEmptyComponentInList}
            isPodium={isPodium}
            isCurrentUser={true}
          />
        </View>
      )
    }
    return null
  }, [floatView])

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item) => item.item.rank === currentUser.rank)
    if (currentIndex > -1) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  }).current

  const showEmptyView = listItems.length === 2 && gameType === 'cash'

  return (
    <>
      {
        showEmptyView ? (
          <ListEmptyComponent
            isActive={isActive}
            gameType={gameType}
            promotionUri={promotionUri}
            updateNote={updateNote}
          />
        ) : (
          <CustomFlashList
            data={listItems}
            keyExtractor={(item) => `${item.section || item.rank}`}
            ListHeaderComponent={renderHeader}
            renderItem={renderItem}
            estimatedItemSize={60}
            stickyHeaderIndices={showEmptyComponentInList ? [2] : [1]}
            containerStyle={styles.ListContainer}
            onViewableItemsChanged={onViewableItemsChanged}
          />
        )}
      {StickySelfRow}
    </>
  )
}
export const UserList = memo(UserListComponent)
