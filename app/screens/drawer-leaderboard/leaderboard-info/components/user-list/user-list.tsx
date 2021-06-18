import React, { forwardRef, memo, Ref, useCallback } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { CardView, CustomImage, GenericErrorLottie } from '@components'
import { styles } from './user-list.styles'
import { FlatList, ImageBackground, Text, TouchableOpacity, View } from 'react-native'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { URL } from '../../../../static-screen-urls'
import { ListItemProps, UserListProps } from './user-list.props'
import LeaderBoardTwo from '../../../assets/winner-two-icon.svg'
import LeaderBoardOne from '../../../assets/winner-one-icon.svg'
import LeaderBoardThree from '../../../assets/winner-three-icon.svg'
import { UserRank } from '../user-rank/user-rank'

const ITEM_HEIGHT = 50
const badegesIndexImages = {
  3: images['image_leaderboard_badge_one'],
  4: images['image_leaderboard_badge_two'],
  5: images['image_leaderboard_badge_three'],
}
const badgesIndex = [3, 4, 5]
const ListItem = memo(({ username, rank, points, prize, index, gameType, showEmptyComponentInList }: ListItemProps) => {
  const rootStore = useStores()
  const { currentUser, setSelectedLeaderboardListIndex, isPodium } = rootStore.LeaderBoardStore
  const currentUserName = rootStore.AuthDetails?.userNickname
  const navigation = useNavigation()
  const onPressSelected = () => {
    // To correctly map the data from leaderboarduserlist as Rank section and header are added in the FlatList
    const _index = showEmptyComponentInList ? index - 3 : index - 2
    setSelectedLeaderboardListIndex(_index)
    navigation.navigate('LeaderboardUserModal', { gameType: gameType })
  }

  const userData = () => (
    <>
      {username === (currentUser.username || currentUserName) ? (
        <CardView isTouchable={true} style={styles.CardContainer} onPress={onPressSelected}>
          <UserRank rank={rank} username={username} points={points} prize={prize} isPodium={isPodium} />
        </CardView>
      ) : (
        <CardView isTouchable={true} style={styles.CardContainer} onPress={onPressSelected}>
          <View style={styles.FistItemRowContent}>
            <Text style={styles.TextParagraph}>{rank}</Text>
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
              {username || '-'}
            </Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Text style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</Text>
          </View>
          <View style={styles.FourthItemRowContent}>
            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <Text style={styles.TextPrimaryLevel}>{'\u20B9'} 0</Text>
            ) : (
              <Text style={styles.TextPrimaryLevel}>
                {'\u20B9'}
                {isPodium ? Number(prize) : convertNumberToCommasKLC(Number(prize?.split(' ')[0]), true, false)}
              </Text>
            )}
          </View>
        </CardView>
      )}
    </>
  )

  const prizeData = () => (
    <CardView
      style={[styles.CardContainer, styles.PrizeCardContainer]}
    >
      <View>
        {badgesIndex.includes(index) ? (
          <CustomImage style={styles.LeaderboardBadgeIcon} source={badegesIndexImages[index]} />
        ) : (
          <Text style={[styles.TextParagraph, styles.PrizeRankText]}>#{rank}</Text>
        )}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
        <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
        {prize === '' ? (
          <Text style={styles.TextPrimaryLevel}>{'\u20B9'} 0</Text>
        ) : (
          <Text style={styles.TextPrimaryLevel}>
            {'\u20B9'}
            {isPodium ? Number(prize) : convertNumberToCommasKLC(Number(prize?.split(' ')[0]), true, false)}
          </Text>
        )}
      </View>
    </CardView>
  )

  return <>{showEmptyComponentInList ? prizeData() : userData()}</>
})

const UserListComponent = forwardRef(
  (
    { floatView, setFloatView, gameType, isActive, leaderBoardFinished, startingIn }: UserListProps,
    ref: Ref<FlatList>,
  ) => {
    const navigation = useNavigation()
    const rootStore = useStores()
    const {
      currentUser,
      leaderboarduserlist,
      leaderboardTypeDetails,
      topUsers,
      isPodium,
      isDummyList,
      isErrorUserList,
    } = rootStore.LeaderBoardStore
    const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
    const promotionUri =
      leaderboardTypeDetails.promotionLink ||
      (gameType === 'cash' ? URL.CASH_PROMOTIONS_OFFERS : URL.TOURNAMENT_PROMOTIONS_OFFERS)

    const data = [
      ...(showEmptyComponentInList ? [{ section: 'emptyComponent' }] : []),
      ...(showEmptyComponentInList ? [{ section: 'prizeStructure' }] : []),
      ...(showEmptyComponentInList ? [] : [{ section: 'rank' }]),
      ...(leaderboarduserlist.length > 0 || gameType === 'cash' ? [{ section: 'header' }] : []),
      ...leaderboarduserlist,
    ]

    const listEmptyComponent = () => (
      <View style={gameType === 'cash' ? styles.CashEmptyComponent : styles.TournamentEmptyComponent}>
        <GenericErrorLottie
          detail={isActive ? 'Leaderboard is live' : `Leaderboard ${leaderBoardFinished ? 'finished' : 'not started'}`}
          lottieSource={isActive ? images['image_is_live_in'] : images['image_leaderboard_not_started']}
          style={styles.ErrorMessageImageSize}
          isLottie={false}
          isImage={true}
          info={
            isActive
              ? gameType !== 'cash'
                ? 'Rankings will be updated at 7 AM daily'
                : 'Rankings will be updated within 20 minutes'
              : `Leaderboard ${startingIn.toLowerCase()}. \n May the flops be with you!`
          }
          actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: promotionUri,
              title: 'Promotions',
            })
          }}
        />
      </View>
    )

    const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 })

    const onViewRef = React.useRef(({ viewableItems }) => {
      const currentIndex = viewableItems.findIndex(item => {
        return item.item.rank === currentUser.rank
      })
      if (currentIndex > -1 && floatView) {
        setFloatView(false)
      } else if (currentIndex < 0) {
        setFloatView(true)
      }
    })

    const winnersDefault = () => (
      <View style={styles.WinnerTopContainer}>
        <View style={styles.TopWinnerView}>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank2'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType })
              }}
            >
              <LeaderBoardTwo style={styles.Badge} />
              {topUsers['rank2'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers['rank2'].prize
                    : convertNumberToCommasKLC(topUsers['rank2'].prize.split(' ')[0], true, false)}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <Text style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers['rank2'].points, true, false) ?? '-'}
                  </Text>
                  <Text style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.BadgeTopWinner}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank1'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType })
              }}
            >
              <LeaderBoardOne style={styles.Badge} />
              {topUsers['rank1'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers['rank1'].prize
                    : convertNumberToCommasKLC(topUsers['rank1'].prize.split(' ')[0], true, false)}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <Text style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers['rank1'].points, true, false) ?? '-'}
                  </Text>
                  <Text style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank3'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType })
              }}
            >
              <LeaderBoardThree style={styles.Badge} />
              {topUsers['rank3'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers['rank3'].prize
                    : convertNumberToCommasKLC(topUsers['rank3'].prize.split(' ')[0], true, false)}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <Text style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers['rank3'].points, true, false) ?? '-'}
                  </Text>
                  <Text style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )

    const winnersPodium = () => (
      <ImageBackground source={images['image_nps_bg']} resizeMode={'cover'} style={styles.PodiumBackground}>
        <View style={styles.PodiumContainer}>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank2'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_silver_icon']} />
              {topUsers['rank2'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={[styles.PodiumPrize, { color: colors.palette.grey58 }]}>
                  {'\u20B9'}
                  {topUsers['rank2'].prize}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <Text style={styles.PodiumPoint}>
                  {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                  {convertNumberToCommasKLC(topUsers['rank2'].points, true, false)}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.BadgeTopWinner}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank1'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_gold_icon']} />
              {topUsers['rank1'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={[styles.PodiumPrize, { color: colors.palette.yellowA6 }]}>
                  {'\u20B9'}
                  {topUsers['rank1'].prize}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <Text style={styles.PodiumPoint}>
                  {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                  {convertNumberToCommasKLC(topUsers['rank1'].points, true, false)}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers['rank3'].username}
            </Text>
            <TouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_bronze_icon']} />
              {topUsers['rank3'].prize === '' ? (
                <Text style={styles.PrizeText}>{'\u20B9'} 0</Text>
              ) : (
                <Text style={[styles.PodiumPrize, { color: colors.palette.brown99 }]}>
                  {'\u20B9'}
                  {topUsers['rank3'].prize}
                </Text>
              )}
              {!showEmptyComponentInList && (
                <Text style={styles.PodiumPoint}>
                  {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points - ' : 'Coins - '}
                  {convertNumberToCommasKLC(topUsers['rank3'].points, true, false)}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    )

    const headerForUserList = () => (
      <View style={styles.HeaderContentContainer}>
        <View style={styles.RankContainer}>
          <Text style={styles.TextCaption}>Rank</Text>
        </View>
        <View style={[styles.RankContainer, styles.PlayerHeader]}>
          <Text style={styles.TextCaption}>Player</Text>
        </View>
        <View style={[styles.RankContainer, styles.ML20]}>
          <Text style={styles.TextCaption}>
            {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
          </Text>
        </View>
        <View style={styles.RankContainer}>
          <Text style={[styles.TextCaption, styles.MR10]}>Prize</Text>
        </View>
      </View>
    )

    const headerForPrizeList = () => (
      <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
        <Text style={styles.PrizeListTitle}>Rank</Text>
        <Text style={styles.PrizeListTitle}>Prize</Text>
      </View>
    )

    const renderItem = useCallback(({ item, index }) => {
      if (item.section === 'emptyComponent') {
        return listEmptyComponent()
      } else if (item.section === 'rank' && !isPodium) {
        return winnersDefault()
      } else if (item.section === 'rank' && isPodium) {
        return winnersPodium()
      } else if (item.section === 'prizeStructure') {
        return (
          <View style={styles.PrizeStructureView}>
            <Text style={styles.PrizeStructureText}>PRIZE STRUCTURE</Text>
          </View>
        )
      } else if (item.section === 'header') {
        return showEmptyComponentInList ? headerForPrizeList() : headerForUserList()
      } else {
        return (
          <ListItem
            username={item.username}
            points={item.points}
            prize={item.prize}
            index={index}
            rank={item.rank}
            gameType={gameType}
            showEmptyComponentInList={showEmptyComponentInList}
          />
        )
      }
    }, [])

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }
    return (
      <>
        {data.length === 2 && gameType === 'cash' && <>{listEmptyComponent()}</>}
        {((gameType === 'cash' && data.length > 2) || gameType === 'tournament') && (
          <FlatList
            viewabilityConfig={viewConfigRef.current}
            onViewableItemsChanged={onViewRef.current}
            ref={ref}
            data={data}
            renderItem={renderItem}
            // getItemLayout prop in this particular case causing this issue - https://github.com/facebook/react-native/issues/27576 in Android only
            // getItemLayout={getItemLayout}
            keyExtractor={item => `${item.section || item.rank}`}
            contentContainerStyle={styles.FlatListContentContainer}
            stickyHeaderIndices={showEmptyComponentInList ? [2] : [1]}
          />
        )}
      </>
    )
  },
)

const UserList = memo(UserListComponent)

export { UserList }
