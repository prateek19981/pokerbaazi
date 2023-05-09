import React, { memo, useMemo } from 'react'
import { ImageBackground, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFlashList, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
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

import { translate } from '@translate'
import { LeaderboardGameType } from '@constants'

enum LIST_SECTIONS {
  EMPTY_VIEW = 'EMPTY_VIEW',
  PRIZE_STRUCTURE = 'PRIZE_STRUCTURE',
  HEADER = 'HEADER',
  RANK = 'RANK'
}

const Badge = ({ rank }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  switch (rank) {
    case 1 : return <GoldMedal height={30} width={30}/>
    case 2 : return <SilverMedal height={30} width={30}/>
    case 3 : return <BronzeMedal height={30} width={30}/>
    default: return <CustomText style={styles.TextParagraph}>{rank}</CustomText>
  }

}

const PrizeListHeader = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
      <CustomText style={styles.PrizeListTitle}>Rank</CustomText>
      <CustomText style={styles.PrizeListTitle}>Prize</CustomText>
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
        <CustomText style={styles.TextCaption}>Rank</CustomText>
      </View>
      <View style={styles.PlayerColumn}>
        <CustomText style={styles.PlayerColumnHeader}>Player</CustomText>
      </View>
      <View style={styles.CoinsColumn}>
        {promotionType === 'lic' ? (
          <View style={styles.ScoreBlock}>
            <CustomText style={styles.LicTextCaption}>Score</CustomText>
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
          <CustomText style={styles.TextCaption}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
        )}
      </View>
      <View style={styles.PrizeColumn}>
        <CustomText style={styles.PrizeColumnHeader}>Prize</CustomText>
      </View>
    </View>
  )
}

const WinnersPodium = ({ onUserPress, topUsers, showEmptyComponentInList, leaderboardTypeDetails }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <ImageBackground source={images.image_nps_bg} resizeMode={'cover'} style={styles.PodiumBackground}>
      <View style={styles.PodiumContainer}>
        <View style={styles.BadgeInnerView}>
          <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank2?.username}
          </CustomText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank2)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_silver_icon} />
            {topUsers?.rank2?.prize === '' ? (
              <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.PodiumPrize, { color: colors.palette.grey58 }]}>
                {'\u20B9'}
                {topUsers?.rank2?.prize}
              </CustomText>
            )}
            {!showEmptyComponentInList && (
              <CustomText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank2?.points, true, false)}
              </CustomText>
            )}
          </CustomTouchableOpacity>
        </View>
        <View style={styles.BadgeTopWinner}>
          <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank1?.username}
          </CustomText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank1)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_gold_icon} />
            {topUsers?.rank1?.prize === '' ? (
              <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.PodiumPrize, { color: colors.palette.yellowA6 }]}>
                {'\u20B9'}
                {topUsers?.rank1?.prize}
              </CustomText>
            )}
            {!showEmptyComponentInList && (
              <CustomText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank1?.points, true, false)}
              </CustomText>
            )}
          </CustomTouchableOpacity>
        </View>
        <View style={styles.BadgeInnerView}>
          <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank3?.username}
          </CustomText>
          <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
            <CustomImage style={styles.PodiumMedal} source={images.image_nps_bronze_icon} />
            {topUsers?.rank3?.prize === '' ? (
              <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.PodiumPrize, { color: colors.palette.brown99 }]}>
                {'\u20B9'}
                {topUsers?.rank3?.prize}
              </CustomText>
            )}
            {!showEmptyComponentInList && (
              <CustomText style={styles.PodiumPoint}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                {convertNumberToCommasKLC(topUsers?.rank3?.points, true, false)}
              </CustomText>
            )}
          </CustomTouchableOpacity>
        </View>
      </View>
    </ImageBackground>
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

const badgesIndexImages = {
  2: () => <GoldMedal height={30} width={30}/>,
  3: () => <SilverMedal height={30} width={30}/>,
  4: () => <BronzeMedal height={30} width={30}/>,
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

const badgesIndexImages = {
  2: () => <GoldMedal height={30} width={30}/>,
  3: () => <SilverMedal height={30} width={30}/>,
  4: () => <BronzeMedal height={30} width={30}/>,
}

const ListItem = memo((props: ListItemProps) => {
  const { username, rank, points, prize, isPodium, index } = props
  const { username, rank, points, prize, isPodium, index } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const UserView = () => (
    <>
      <View style={styles.CardContainer}>
        <View style={styles.RankColumn}>
          {
            badgesIndexImages[index]?.() ||
            <CustomText style={styles.TextParagraph}>{rank}</CustomText>
          }
          {
            badgesIndexImages[index]?.() ||
            <CustomText style={styles.TextParagraph}>{rank}</CustomText>
          }
        </View>
        <View style={styles.PlayerColumn}>
          <CustomText style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>{username || '-'}</CustomText>
        </View>
        <View style={styles.CoinsColumn}>
          <CustomText style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</CustomText>
        </View>
        <View style={styles.PrizeColumn}>
          <CustomImage source={images.image_buyIn_icon} style={styles.PrizeIcon} />
          <CustomText style={styles.TextPrimaryLevel}>
            {translate('common.rupee')}{isPodium ? (prize || 0) : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
          </CustomText>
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
      <CustomText style={styles.PrizeStructureText}>PRIZE STRUCTURE</CustomText>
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

  const store = useStores()
  const { cashLeaderboardData, currentUser, leaderboardUserList, topUsers, isPodium, isDummyList, isErrorUserList, howItWorks, updateNote } =
    store.LeaderboardStore
  const { cashLeaderboardData, currentUser, leaderboardUserList, topUsers, isPodium, isDummyList, isErrorUserList, howItWorks, updateNote } =
    store.LeaderboardStore

  const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
  const promotionUri =
    leaderboardTypeDetails.promotionLink || (gameType === 'cash' ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS)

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
      const selectedPromotionIndex = promotionList.findIndex((item) => item.promotionType === leaderboardTypeDetails?.promotionType)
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


    const onLeaderboardButtonPress = async() => {
      const { gameType, groupId, promotionType, overrideParams } = props

      let selectedPromotionIndex = 0
      if (!cashLeaderboardData.length) {
        const { promotionList } = await store.LeaderboardStore.fetchLeaderboardData(gameType === 'cash' ? LeaderboardGameType.CashLeaderboard : LeaderboardGameType.TournamentLeaderboard)
        selectedPromotionIndex = promotionList.findIndex((item) => item.promotionType === leaderboardTypeDetails?.promotionType)
      }

      props.closeModal()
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
        onLeaderboardButtonPress={onLeaderboardButtonPress}
      />
    )
  }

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
          />
        )}
    </>
  )
}
export const UserList = memo(UserListComponent)
