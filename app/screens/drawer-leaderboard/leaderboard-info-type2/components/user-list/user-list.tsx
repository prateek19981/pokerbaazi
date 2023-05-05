import React, { forwardRef, memo, useCallback } from 'react'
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

// const badgesIndexImages = {
//   2: images.image_leaderboard_medal_1,
//   3: images.image_leaderboard_medal_2,
//   4: images.image_leaderboard_medal_3,
// }

const badgesIndexImages = {
  2: () => <GoldMedal height={30} width={30}/>,
  3: () => <SilverMedal height={30} width={30}/>,
  4: () => <BronzeMedal height={30} width={30}/>,
}

const ListItem = memo((props: ListItemProps) => {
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

const UserListComponent = forwardRef((props: UserListProps) => {
  const {
    gameType,
    selectedCashPromotion,
    isActive,
    leaderBoardFinished,
    startingIn,
    leaderboardTypeDetails,
    promotionType,
    stakesGroup,
    gameFormat,
  } = props

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { currentUser, leaderboardUserList, topUsers, isPodium, isDummyList, isErrorUserList, howItWorks, updateNote } =
    store.LeaderboardStore

  const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
  const promotionUri =
    leaderboardTypeDetails.promotionLink || (gameType === 'cash' ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS)
  const data = [
    ...(showEmptyComponentInList ? [{ section: 'emptyComponent' }] : []),
    ...(showEmptyComponentInList ? [{ section: 'prizeStructure' }] : []),
    ...(showEmptyComponentInList ? [] : [{ section: 'rank' }]),
    ...(leaderboardUserList.length > 0 || gameType === 'cash' ? [{ section: 'header' }] : []),
    ...leaderboardUserList,
  ]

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

  const ListEmptyComponent = () => (
    <GenericErrorLottie
      detail={isActive ? 'Leaderboard is live' : `Leaderboard ${leaderBoardFinished ? 'finished' : 'not started'}`}
      lottieSource={isActive ? images.image_is_live_in : images.image_leaderboard_not_started}
      style={styles.ErrorMessageImageSize}
      isLottie={false}
      isImage={true}
      info={
        isActive
          ? updateNote || (gameType !== 'cash' ? 'Rankings will be updated at 7 AM daily' : 'Rankings will be updated within 20 minutes')
          : `Leaderboard ${startingIn.toLowerCase()}. \n May the flops be with you!`
      }
      actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
      onPress={() => navigation.navigate('BrowserView', { uri: promotionUri, title: 'Promotions' })}
    />
  )

  const WinnersPodium = () => (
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

  const UserListHeader = () => (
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

  const PrizeListHeader = () => (
    <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
      <CustomText style={styles.PrizeListTitle}>Rank</CustomText>
      <CustomText style={styles.PrizeListTitle}>Prize</CustomText>
    </View>
  )

  const renderItem = useCallback(({ item, index }) => {
    if (item.section === 'emptyComponent') {
      return <ListEmptyComponent />
    } else if (item.section === 'rank' && !isPodium) {
      return null
    } else if (item.section === 'rank' && isPodium) {
      return <WinnersPodium />
    } else if (item.section === 'prizeStructure') {
      return (
        <View style={styles.PrizeStructureView}>
          <CustomText style={styles.PrizeStructureText}>PRIZE STRUCTURE</CustomText>
        </View>
      )
    } else if (item.section === 'header') {
      return showEmptyComponentInList ? <PrizeListHeader /> : <UserListHeader />
    } else {
      return (
        <ListItem
          username={item.username}
          points={item.points}
          prize={item.prize}
          index={index}
          rank={item.rank}
          showEmptyComponentInList={showEmptyComponentInList}
          isPodium={isPodium}
          isCurrentUser={item.username === currentUser.username}
          // onPress={() => onUserPress(item)}
        />
      )
    }
  }, [])

  const renderHeader = () => {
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
      />
    )
  }
  return (
    <>
      {data.length === 2 && gameType === 'cash' && <ListEmptyComponent />}
      {((gameType === 'cash' && data.length > 2) || gameType === 'tournament') && (
        <CustomFlashList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => `${item.section || item.rank}`}
          ListHeaderComponent={renderHeader}
          estimatedItemSize={60}
          stickyHeaderIndices={showEmptyComponentInList ? [2] : [1]}
          containerStyle={styles.ListContainer}
        />
      )}
    </>
  )
})

export const UserList = memo(UserListComponent)
