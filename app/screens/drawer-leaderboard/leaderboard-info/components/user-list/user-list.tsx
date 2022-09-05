import React, { forwardRef, memo, Ref, useCallback } from 'react'
import { FlatList, ImageBackground, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { config } from '@config'

import LeaderboardTwo from '../../../assets/winner-two-icon.svg'
import LeaderboardOne from '../../../assets/winner-one-icon.svg'
import LeaderboardThree from '../../../assets/winner-three-icon.svg'
import { UserRank } from '../user-rank/user-rank'

import { ListItemProps, UserListProps } from './user-list.props'
import { makeStyles } from './user-list.styles'

const badgesIndexImages = {
  3: images['image_leaderboard_badge_one'],
  4: images['image_leaderboard_badge_two'],
  5: images['image_leaderboard_badge_three'],
}
const badgesIndex = [3, 4, 5]
const ListItem = memo(({ username, rank, points, prize, index, gameType, showEmptyComponentInList }: ListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { currentUser, setSelectedLeaderboardListIndex, isPodium, selectedCashPromotion } = store.LeaderboardStore
  const currentUserName = store.AuthStore?.userNickname
  const cashPromotionType = selectedCashPromotion?.promotionType ?? ''
  const navigation = useNavigation()
  const onPressSelected = () => {
    // To correctly map the data from leaderboardUserList as Rank section and header are added in the FlatList
    const _index = showEmptyComponentInList || !!cashPromotionType ? index - 3 : index - 2
    setSelectedLeaderboardListIndex(_index)
    navigation.navigate('LeaderboardUserModal', { gameType })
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
            <CustomText style={styles.TextParagraph}>{rank}</CustomText>
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
              {username || '-'}
            </CustomText>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <CustomText style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</CustomText>
          </View>
          <View style={styles.FourthItemRowContent}>
            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <CustomText style={styles.TextPrimaryLevel}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={styles.TextPrimaryLevel}>
                {'\u20B9'}
                {isPodium ? prize : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
              </CustomText>
            )}
          </View>
        </CardView>
      )}
    </>
  )

  const prizeData = () => (
    <CardView style={[styles.CardContainer, styles.PrizeCardContainer]}>
      <View>
        {badgesIndex.includes(index) ? (
          <CustomImage style={styles.LeaderboardBadgeIcon} source={badgesIndexImages[index]} />
        ) : (
          <CustomText style={[styles.TextParagraph, styles.PrizeRankText]}>#{rank}</CustomText>
        )}
      </View>
      <View style={styles.PrizeContainer}>
        <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
        {prize === '' ? (
          <CustomText style={styles.TextPrimaryLevel}>{'\u20B9'} 0</CustomText>
        ) : (
          <CustomText style={styles.TextPrimaryLevel}>
            {'\u20B9'}
            {isPodium ? prize : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
          </CustomText>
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
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const navigation = useNavigation()
    const store = useStores()
    const {
      currentUser,
      leaderboardUserList,
      leaderboardTypeDetails,
      topUsers,
      isPodium,
      isDummyList,
      isErrorUserList,
      selectedCashPromotion,
      howItWorks,
      updateNote
    } = store.LeaderboardStore
    const cashPromotionType = selectedCashPromotion?.promotionType ?? ''
    const [cashBannerText = '', cashBannerSubText = ''] = selectedCashPromotion?.promotionInfo.split('\n') ?? []
    const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
    const promotionUri =
      leaderboardTypeDetails.promotionLink ||
      (gameType === 'cash'
        ? config.CASH_PROMOTIONS_OFFERS
        : config.TOURNAMENT_PROMOTIONS_OFFERS)
    const data = [
      ...(!!cashPromotionType && (leaderboardUserList.length > 0 || !!topUsers?.rank1?.username) ? [{ section: 'licComponent' }] : []),
      ...(showEmptyComponentInList ? [{ section: 'emptyComponent' }] : []),
      ...(showEmptyComponentInList ? [{ section: 'prizeStructure' }] : []),
      ...(showEmptyComponentInList ? [] : [{ section: 'rank' }]),
      ...(leaderboardUserList.length > 0 || gameType === 'cash' ? [{ section: 'header' }] : []),
      ...leaderboardUserList,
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
              ? updateNote || (gameType !== 'cash'
                ? 'Rankings will be updated at 7 AM daily'
                : 'Rankings will be updated within 20 minutes')
              : `Leaderboard ${startingIn.toLowerCase()}. \n May the flops be with you!`
          }
          actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
          onPress={() => {
            navigation.navigate('BrowserView', { uri: promotionUri, title: 'Promotions' })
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
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.['rank2']?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => { navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType }) }}
            >
              <LeaderboardTwo style={styles.Badge} />
              {topUsers?.rank2?.prize === '' ? (
                <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank2?.prize
                    : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
                </CustomText>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <CustomText style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
                  </CustomText>
                  <CustomText style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </CustomText>
                </View>
              )}
            </CustomTouchableOpacity>
          </View>
          <View style={styles.BadgeTopWinner}>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank1?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType })
              }}
            >
              <LeaderboardOne style={styles.Badge} />
              {topUsers?.rank1?.prize === '' ? (
                <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank1?.prize
                    : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
                </CustomText>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <CustomText style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
                  </CustomText>
                  <CustomText style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </CustomText>
                </View>
              )}
            </CustomTouchableOpacity>
          </View>
          <View style={styles.BadgeInnerView}>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank3?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType })
              }}
            >
              <LeaderboardThree style={styles.Badge} />
              {topUsers?.rank3?.prize === '' ? (
                <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={styles.PrizeText}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank3?.prize
                    : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
                </CustomText>
              )}
              {!showEmptyComponentInList && (
                <View style={styles.TopWinnerPoints}>
                  <CustomText style={styles.Points}>
                    {convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
                  </CustomText>
                  <CustomText style={styles.PointsText}>
                    {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
                  </CustomText>
                </View>
              )}
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    )

    const winnersLic = () => (
      <View style={styles.WinnerTopContainer}>
        <View style={styles.LicTopWinnerView}>
          <View style={styles.LICWinnerSide}>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank2?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.LicBadgeView}
              activeOpacity={0.9}
              onPress={() => { navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType }) }}
            >
              <CustomImage source={images['image_lic_2']} style={styles.LICImage96} />
              {topUsers?.rank2?.prize === '' ? (
                <CustomText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank2?.prize
                    : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
                </CustomText>
              )}
              <CustomText style={styles.LICScoreText}>
                Score - {convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
          <View>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank1?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.LicBadgeView}
              activeOpacity={0.9}
              onPress={() => { navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType }) }}
            >
              <CustomImage source={images['image_lic_1']} style={styles.LICImage112} />
              {topUsers?.rank1?.prize === '' ? (
                <CustomText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank1?.prize
                    : convertNumberToCommasKLC(topUsers?.rank1?.prize?.split(' ')[0], true, false)}
                </CustomText>
              )}
              <CustomText style={styles.LICScoreText}>
                Score - {convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.LICWinnerSide}>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank3?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.LicBadgeView}
              activeOpacity={0.9}
              onPress={() => { navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType }) }}
            >
              <CustomImage source={images['image_lic_3']} style={styles.LICImage96} />
              {topUsers?.rank3?.prize === '' ? (
                <CustomText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>{'\u20B9'} 0</CustomText>
              ) : (
                <CustomText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>
                  {'\u20B9'}
                  {isPodium
                    ? topUsers?.rank3?.prize
                    : convertNumberToCommasKLC(topUsers?.rank3?.prize?.split(' ')[0], true, false)}
                </CustomText>
              )}
              <CustomText style={styles.LICScoreText}>
                Score - {convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
              </CustomText>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    )

    const winnersPodium = () => (
      <ImageBackground source={images['image_nps_bg']} resizeMode={'cover'} style={styles.PodiumBackground}>
        <View style={styles.PodiumContainer}>
          <View style={styles.BadgeInnerView}>
            <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
              {topUsers?.rank2?.username}
            </CustomText>
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_silver_icon']} />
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
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_gold_icon']} />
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
            <CustomTouchableOpacity
              style={styles.BadgeView}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType })
              }}
            >
              <CustomImage style={styles.PodiumMedal} source={images['image_nps_bronze_icon']} />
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

    const headerForUserList = () => (
      <View style={styles.HeaderContentContainer}>
        <View style={styles.RankContainer}>
          <CustomText style={styles.TextCaption}>Rank</CustomText>
        </View>
        <View style={[styles.RankContainer, styles.PlayerHeader]}>
          <CustomText style={styles.TextCaption}>Player</CustomText>
        </View>
        <View style={[styles.RankContainer, styles.ML20]}>
          {cashPromotionType === 'lic' ? (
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
                  <CustomImage source={images['image_question_circle']} style={styles.QuestionImage} />
                </CustomTouchableOpacity>
              )}
            </View>
          ) : (
            <CustomText style={styles.TextCaption}>
              {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
            </CustomText>
          )}
        </View>
        <View style={styles.RankContainer}>
          <CustomText style={[styles.TextCaption, styles.MR10]}>Prize</CustomText>
        </View>
      </View>
    )

    const headerForPrizeList = () => (
      <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
        <CustomText style={styles.PrizeListTitle}>Rank</CustomText>
        <CustomText style={styles.PrizeListTitle}>Prize</CustomText>
      </View>
    )
    const licComponent = () => (
      <CustomTouchableOpacity
        style={styles.LICContainer}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: selectedCashPromotion?.promotionUrls,
            title: selectedCashPromotion?.promotionName,
            showHeader: false
          })
        }}
      >
        <CustomImage source={images['image_insurance']} style={styles.InsuranceImage} />
        <View style={styles.Flex}>
          {!!cashBannerText && (
            <CustomText style={styles.LICText} numberOfLines={1}>
              {cashBannerText}
            </CustomText>
          )}
          {!!cashBannerSubText && (
            <CustomText style={styles.LICSubText} numberOfLines={1}>
              {cashBannerSubText}
            </CustomText>
          )}
        </View>
        <Icon name={'ios-arrow-forward'} size={18} color={colors.palette.grey989} />
      </CustomTouchableOpacity>
    )

    const renderItem = useCallback(({ item, index }) => {
      if (item.section === 'licComponent') {
        return licComponent()
      } else if (item.section === 'emptyComponent') {
        return listEmptyComponent()
      } else if (item.section === 'rank' && !isPodium) {
        return cashPromotionType === 'lic' ? winnersLic() : winnersDefault()
      } else if (item.section === 'rank' && isPodium) {
        return winnersPodium()
      } else if (item.section === 'prizeStructure') {
        return (
          <View style={styles.PrizeStructureView}>
            <CustomText style={styles.PrizeStructureText}>PRIZE STRUCTURE</CustomText>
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

    return (
      <>
        {data.length === 2 && !!cashPromotionType && <>{licComponent()}</>}
        {data.length === 2 && gameType === 'cash' && <>{listEmptyComponent()}</>}
        {((gameType === 'cash' && data.length > 2) || gameType === 'tournament') && (
          <FlatList
            viewabilityConfig={viewConfigRef.current}
            onViewableItemsChanged={onViewRef.current}
            ref={ref}
            data={data}
            renderItem={renderItem}
            keyExtractor={item => `${item.section || item.rank}`}
            contentContainerStyle={styles.FlatListContentContainer}
            stickyHeaderIndices={showEmptyComponentInList || !!cashPromotionType ? [2] : [1]}
          />
        )}
      </>
    )
  },
)

const UserList = memo(UserListComponent)

export { UserList }
