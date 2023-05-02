import React, { Children, forwardRef, memo, Ref, useCallback, useRef } from 'react'
import { FlatList, ImageBackground, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomGradient, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, Icon, IconHeader, Tooltip } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { config } from '@config'

import LeaderboardTwo from '../../../assets/winner-two-icon.svg'
import LeaderboardOne from '../../../assets/winner-one-icon.svg'
import LeaderboardThree from '../../../assets/winner-three-icon.svg'
import isLive from '../../../assets/live-game.json'
import notStarted from '../../../assets//lottie/leaderboard-not-started.json'
import { UserRank } from '../user-rank/user-rank'

import { ListItemProps, UserListProps } from './user-list.props'
import { makeStyles } from './user-list.styles.v2'
import { WinnersDefault } from './winners-default'
import { FlashList, FlashListProps } from '@shopify/flash-list'
import { LEADERBOARD_RANK_TOOLTIP, STAKES_IMAGE_BACKGROUND } from '@constants'

const badgesIndexImages = {
  3: images.image_leaderboard_badge_one,
  4: images.image_leaderboard_badge_two,
  5: images.image_leaderboard_badge_three,
}

const badgesIndex = [3, 4, 5]

const ListItem = memo((props: ListItemProps) => {
  const { styles, username, rank, points, prize, isCurrentUser, isPodium, index, showEmptyComponentInList, onPress, stakesGroup, topUsers } = props
  const { colors, isDark } = useTheme()
  // const styles = makeStyles(colors, isDark, stakesGroup)
  const rankContainer = { borderRadius: 15 }
  const rankStyle = { marginHorizontal: 0 }

  if (topUsers?.rank1?.username === username || topUsers?.rank2?.username === username || topUsers?.rank3?.username === username) {
    return null
  }
  const UserView = () => (
    <>
      {isCurrentUser ? (
        <CardView isTouchable={true} style={[styles.CardContainer, rankContainer]} onPress={onPress}>
          <UserRank style={rankStyle} stakesGroup={stakesGroup} rank={rank} username={username} points={points} prize={prize} isPodium={isPodium} />
        </CardView>
      ) : (
        <CardView isTouchable={true} onPress={onPress} style={styles.CardContainer}>
          {/* <CustomGradient colors={[colors.palette.purple8C + '00', colors.palette.purple8C]} style={styles.UserContainer}> */}
            <View
              style={styles.UserInnerContainer}
            >
              <View style={styles.FistItemRowContent}>
                <CustomText style={styles.TextParagraph}>#{rank}</CustomText>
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
                <CustomImage source={images.image_buyIn_icon} style={styles.PrizeIcon} />
                {prize === '' ? (
                  <CustomText style={styles.TextPrimaryLevel}>{'\u20B9'} 0</CustomText>
                ) : (
                  <CustomText style={styles.TextPrimaryLevel}>
                    {'\u20B9'}
                    {isPodium ? prize : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
                  </CustomText>
                )}
              </View>
            </View>
          {/* </CustomGradient> */}
        </CardView>
      )}
    </>
  )

  const PrizeView = () => (
    <CardView style={styles.CardContainer}>
      <View
        style={[styles.UserInnerContainer, styles.PrizeCardContainer]}>
      <View>
        {badgesIndex.includes(index) ? (
          <CustomImage style={styles.LeaderboardBadgeIcon} source={badgesIndexImages[index]} />
        ) : (
          <CustomText style={[styles.TextParagraph, styles.PrizeRankText]}>#{rank}</CustomText>
        )}
      </View>
      <View style={styles.PrizeContainer}>
        <CustomImage source={images.image_buyIn_icon} style={styles.PrizeIcon} />
        {prize === '' ? (
          <CustomText style={styles.TextPrimaryLevel}>{'\u20B9'} 0</CustomText>
        ) : (
          <CustomText style={styles.TextPrimaryLevel}>
            {'\u20B9'}
            {isPodium ? prize : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
          </CustomText>
        )}
      </View>
      </View>
    </CardView>
  )

  // return <PrizeView />
  return showEmptyComponentInList ? <PrizeView /> : <UserView />
})

const UserListComponent = forwardRef((props: UserListProps, ref: Ref<FlashListProps>) => {
  const {
    gameType,
    selectedCashPromotion,
    isActive,
    leaderBoardFinished,
    startingIn,
    leaderboardTypeDetails,
    promotionType,
    floatView,
    setFloatView,
    onScrollToIndexFailed,
    stakesGroup,
    renderInfoIcon
  } = props

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, stakesGroup)

  const store = useStores()
  const { currentUser, leaderboardUserList, topUsers, isPodium, isDummyList, isErrorUserList, howItWorks, updateNote } =
    store.LeaderboardStore

  const [cashBannerText = '', cashBannerSubText = ''] = selectedCashPromotion?.promotionInfo?.split('\n') ?? []
  const showEmptyComponentInList = gameType === 'tournament' && (isDummyList || isErrorUserList)
  const promotionUri =
    leaderboardTypeDetails.promotionLink || (gameType === 'cash' ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS)
  const data = [
    ...(!!promotionType && (leaderboardUserList.length > 0 || !!topUsers?.rank1?.username) ? [{ section: 'licComponent' }] : []),
    ...(showEmptyComponentInList ? [{ section: 'emptyComponent' }] : []),
    ...(showEmptyComponentInList ? [{ section: 'prizeStructure' }] : []),
    ...(showEmptyComponentInList ? [] : [{ section: 'rank' }]),
    ...(leaderboardUserList.length > 0 || gameType === 'cash' ? [{ section: 'header' }] : []),
    ...leaderboardUserList,
  ]

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item) => item.item.rank === currentUser.rank)

    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  }).current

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

  const ListEmptyComponent = ({ stakesGroup, children }) => (
    <View style={styles.Flex}>
    <GenericErrorLottie
      detail={isActive ? 'Leaderboard is live' : `Leaderboard ${leaderBoardFinished ? 'finished' : 'not started'}`}
      lottieSource={isActive ? isLive : notStarted }
      style={styles.ErrorMessageImageSize}
      lottieStyle={isActive ? styles.LiveLottieStyle : null}
      isLottie={true}
      isImage={false}
      info={
        isActive
          ? updateNote || (gameType !== 'cash' ? 'Rankings will be updated at 7 AM daily' : 'Rankings will be updated within 20 minutes')
          : `Leaderboard ${startingIn.toLowerCase()}. \n May the flops be with you!`
      }
      actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
      onPress={() => navigation.navigate('BrowserView', { uri: promotionUri, title: 'Promotions' })}
      backgroundImage={images[STAKES_IMAGE_BACKGROUND[stakesGroup].backgroundContainer]}
      errorDetailStyle={styles.ErrorDetailText}
      errorInfoStyle={styles.ErrorInfoText}
      buttonStyle={styles.ErrorButton}
      containerStyle={styles.ErrorContainer}
    />
    {children}
    </View>
  )

  // const WinnersDefault = () => (
  //   <View style={styles.WinnerTopContainer}>
  //     <View style={styles.TopWinnerView}>
  //       <View style={styles.BadgeInnerView}>
  //         <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
  //           {topUsers?.rank2?.username}
  //         </CustomText>
  //         <CustomTouchableOpacity
  //           style={styles.BadgeView}
  //           activeOpacity={0.9}
  //           onPress={() => onUserPress(topUsers?.rank2)}>
  //           <LeaderboardTwo style={styles.Badge} />
  //           {topUsers?.rank2?.prize === '' ? (
  //             <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
  //           ) : (
  //             <CustomText style={styles.PrizeText}>
  //               {'\u20B9'}
  //               {isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
  //             </CustomText>
  //           )}
  //           {!showEmptyComponentInList && (
  //             <View style={styles.TopWinnerPoints}>
  //               <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}</CustomText>
  //               <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
  //             </View>
  //           )}
  //         </CustomTouchableOpacity>
  //       </View>
  //       <View style={styles.BadgeTopWinner}>
  //         <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>{topUsers?.rank1?.username}</CustomText>
  //         <CustomTouchableOpacity
  //           style={styles.BadgeView}
  //           activeOpacity={0.9}
  //           onPress={() => onUserPress(topUsers?.rank1)}
  //         >
  //           <LeaderboardOne style={styles.Badge} />
  //           {topUsers?.rank1?.prize === '' ? (
  //             <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
  //           ) : (
  //             <CustomText style={styles.PrizeText}>
  //               {'\u20B9'}
  //               {isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
  //             </CustomText>
  //           )}
  //           {!showEmptyComponentInList && (
  //             <View style={styles.TopWinnerPoints}>
  //               <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}</CustomText>
  //               <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
  //             </View>
  //           )}
  //         </CustomTouchableOpacity>
  //       </View>
  //       <View style={styles.BadgeInnerView}>
  //         <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>{topUsers?.rank3?.username}</CustomText>
  //         <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
  //           <LeaderboardThree style={styles.Badge} />
  //           {topUsers?.rank3?.prize === '' ? (
  //             <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
  //           ) : (
  //             <CustomText style={styles.PrizeText}>
  //               {'\u20B9'}
  //               {isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
  //             </CustomText>
  //           )}
  //           {!showEmptyComponentInList && (
  //             <View style={styles.TopWinnerPoints}>
  //               <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}</CustomText>
  //               <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
  //             </View>
  //           )}
  //         </CustomTouchableOpacity>
  //       </View>
  //     </View>
  //   </View>
  // )

  const WinnersLic = () => (
    <View style={styles.WinnerTopContainer}>
      <View style={styles.LicTopWinnerView}>
        <View style={styles.LICWinnerSide}>
          <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank2?.username}
          </CustomText>
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank2)}>
            <CustomImage source={images.image_lic_2} style={styles.LICImage96} />
            {topUsers?.rank2?.prize === '' ? (
              <CustomText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>
                {'\u20B9'}
                {isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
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
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank1)}>
            <CustomImage source={images.image_lic_1} style={styles.LICImage112} />
            {topUsers?.rank1?.prize === '' ? (
              <CustomText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>
                {'\u20B9'}
                {isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize?.split(' ')[0], true, false)}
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
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
            <CustomImage source={images.image_lic_3} style={styles.LICImage96} />
            {topUsers?.rank3?.prize === '' ? (
              <CustomText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>
                {'\u20B9'}
                {isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize?.split(' ')[0], true, false)}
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
      <View style={styles.RankContainer}>
        <CustomText style={styles.TextCaption}>Rank</CustomText>
      </View>
      <View style={[styles.RankContainer, styles.PlayerHeader]}>
        <CustomText style={styles.TextCaption}>Player</CustomText>
      </View>
      <View style={[styles.RankContainer, styles.ML20]}>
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
          <View style={styles.CoinsContainer}>
          <CustomText style={styles.TextCaption}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
          <Tooltip
        skipAndroidStatusBar={true}
        // ref={tooltipRef}
        containerStyle={styles.TooltipContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={<CustomText style={styles.TooltipText}>{LEADERBOARD_RANK_TOOLTIP}</CustomText>}
        height={70}
        width={160}
      >
        <View hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.text} size={14} />
        </View>
      </Tooltip>
          </View>
        )}
      </View>
      <View style={styles.RankContainer}>
        <CustomText style={[styles.TextCaption, styles.MR10]}>Prize</CustomText>
      </View>
    </View>
  )

  const PrizeListHeader = () => (
    <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
      <CustomText style={styles.PrizeListTitle}>Rank</CustomText>
      <CustomText style={styles.PrizeListTitle}>Prize</CustomText>
    </View>
  )

  const LicComponent = () => (
    <CustomTouchableOpacity
      style={styles.LICContainer}
      onPress={() => {
        navigation.navigate('BrowserView', {
          uri: selectedCashPromotion?.promotionUrls,
          title: selectedCashPromotion?.promotionName,
          showHeader: false,
        })
      }}
    >
      <CustomImage source={images.image_money_bag_2} style={styles.InsuranceImage} />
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
      return null
    } else if (item.section === 'emptyComponent') {
      return <ListEmptyComponent stakesGroup={stakesGroup}/>
    } else if (item.section === 'rank') {
      return promotionType === 'lic' ? (
        <WinnersLic />
      ) : (
        <WinnersDefault
          isPodium={isPodium}
          leaderboardTypeDetails={leaderboardTypeDetails}
          onUserPress={onUserPress}
          showEmptyComponentInList={showEmptyComponentInList}
          topUsers={topUsers}
          stakesGroup={stakesGroup}
          renderInfoIcon={renderInfoIcon}
        />
      )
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
          styles={styles}
          username={item.username}
          points={item.points}
          prize={item.prize}
          index={index}
          rank={item.rank}
          showEmptyComponentInList={showEmptyComponentInList}
          isPodium={isPodium}
          isCurrentUser={item.username === currentUser.username}
          onPress={() => onUserPress(item)}
          stakesGroup={stakesGroup}
          topUsers={topUsers}
        />
      )
    }
  }, [])

  return (
    <>
      {data.length === 2 && gameType === 'cash' && <ListEmptyComponent stakesGroup={stakesGroup}>
      {data.length === 2 && !!promotionType && <LicComponent />}
        </ListEmptyComponent>}
      {((gameType === 'cash' && data.length > 2) || gameType === 'tournament') && (
        <FlashList
          onViewableItemsChanged={onViewableItemsChanged}
          ref={ref}
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => `${item.section || item.rank}`}
          contentContainerStyle={styles.FlatListContentContainer}
          stickyHeaderIndices={showEmptyComponentInList || !!promotionType ? [2] : [1]}
          initialScrollIndex={0}
          estimatedItemSize={56}
          // onScrollToIndexFailed={onScrollToIndexFailed}
        />
      )}
    </>
  )
})

export const UserList = memo(UserListComponent)
