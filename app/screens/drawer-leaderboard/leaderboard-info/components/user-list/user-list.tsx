import { Lotties } from '@assets'

import {
  CardView,
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomTouchableOpacity,
  GenericErrorLottie,
  Icon,
  Tooltip
} from '@components'
import { config } from '@config'
import { LEADERBOARD_INFO_COLOR_CONFIG, LEADERBOARD_RANK_TOOLTIP, LeaderboardGameType, STAKES_IMAGE_BACKGROUND } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { FlashList } from '@shopify/flash-list'
import { colors, useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, images } from '@utils'
import React, { FC, forwardRef, JSX, memo, Ref, useMemo, useRef } from 'react'
import { View } from 'react-native'
import BronzeMedal from '../../../assets/bronze-medal.svg'

import GoldMedal from '../../../assets/gold-medal.svg'
import SilverMedal from '../../../assets/silver-medal.svg'

import { UserRank } from '../user-rank/user-rank'

import { ListItemProps, UserListProps } from './user-list.props'
import { makeStyles } from './user-list.styles'
import { WinnersDefault } from './winners-default'

enum LIST_SECTIONS {
  EMPTY_VIEW = 'EMPTY_VIEW',
  PRIZE_STRUCTURE = 'PRIZE_STRUCTURE',
  HEADER = 'HEADER',
  RANK = 'RANK',
  LIC_VIEW = 'LIC_VIEW'
}

const Badge = ({ rank }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, '')

  switch (rank) {
    case 1:
      return <GoldMedal height={30} width={30} />
    case 2:
      return <SilverMedal height={30} width={30} />
    case 3:
      return <BronzeMedal height={30} width={30} />
    default:
      return <CustomFastText style={[styles.TextParagraph, styles.PrizeRankText]}>{rank}</CustomFastText>
  }
}

const ListItem = memo((props: ListItemProps) => {
  const { styles, username, rank, points, prize, isCurrentUser, isPodium, showEmptyComponentInList, onPress, stakesGroup } = props

  const rankContainer = { borderRadius: 15 }
  const rankStyle = { marginHorizontal: 0 }
  const isVip = stakesGroup === 'vip'

  const UserView: FC = () => (
    <>
      {isCurrentUser
        ? (
          <CardView isTouchable={true} style={[styles.CardContainer, rankContainer]} onPress={onPress}>
            <UserRank
              style={rankStyle}
              stakesGroup={stakesGroup}
              rank={rank}
              username={username}
              points={points}
              prize={prize}
              isPodium={isPodium}
            />
          </CardView>
        )
        : (
          <CardView isTouchable={true} onPress={onPress} style={styles.CardContainer}>
            <View style={styles.UserInnerContainer}>
              {isVip ? <CustomImage source={images.image_user_rank_vip_backdrop} contentFit={'fill'} style={styles.VipRankBackdrop} /> : null}
              <CustomLinearGradient
                style={styles.FistItemRowContent}
                angle={90}
                useAngle={true}
                colors={
                  isVip
                    ? [colors.palette.yellow819, colors.palette.yellowE5D]
                    : [
                      LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.userListRankContainer,
                      LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.userListRankContainer
                    ]
                }
              >
                <CustomFastText style={isVip ? styles.VipText : styles.TextParagraph}>#{rank}</CustomFastText>
              </CustomLinearGradient>
              <View style={styles.SecondItemRowContent}>
                <CustomFastText style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
                  {username || '-'}
                </CustomFastText>
              </View>
              <View style={styles.ThirdItemRowContent}>
                <CustomFastText style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</CustomFastText>
              </View>
              <View style={styles.FourthItemRowContent}>
                <CustomImage source={images.image_buyIn_icon} style={styles.PrizeIcon} />
                {prize === ''
                  ? (
                    <CustomFastText style={styles.TextPrimaryLevel}>{translate('common.rupee')} 0</CustomFastText>
                  )
                  : (
                    <CustomFastText style={styles.TextPrimaryLevel}>
                      {translate('common.rupee')} {isPodium ? prize : convertNumberToCommasKLC(String(prize)?.split(' ')[0], true, false)}
                    </CustomFastText>
                  )}
              </View>
            </View>
          </CardView>
        )}
    </>
  )

  const PrizeView: FC = () => (
    <CardView style={styles.CardContainer}>
      <View style={[styles.UserInnerContainer, styles.PrizeCardContainer]}>
        <View>
          <Badge rank={rank} />
        </View>
        <View style={styles.PrizeContainer}>
          <CustomImage source={images.image_buyIn_icon} style={styles.PrizeIcon} />
          {prize === ''
            ? (
              <CustomFastText style={styles.TextPrimaryLevel}>{translate('common.rupee')} 0</CustomFastText>
            )
            : (
              <CustomFastText style={styles.TextPrimaryLevel}>
                {translate('common.rupee')} {isPodium ? prize : convertNumberToCommasKLC(prize?.split(' ')[0], true, false)}
              </CustomFastText>
            )}
        </View>
      </View>
    </CardView>
  )

  return showEmptyComponentInList ? <PrizeView /> : <UserView />
})

interface IListEmptyComponentProps {
  stakesGroup: string
  isActive: boolean
  updateNote: string
  gameType: string
  startingIn: string
  promotionUri: string
  leaderBoardFinished: boolean
  children: JSX.Element | null
}

const ListEmptyComponent: FC<IListEmptyComponentProps> = (props) => {
  const navigation = useNavigation()

  const { stakesGroup, isActive, updateNote, gameType, startingIn, promotionUri, leaderBoardFinished, children } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, stakesGroup)

  return (
    <View style={styles.Flex}>
      <GenericErrorLottie
        detail={isActive ? 'Leaderboard is live' : `Leaderboard ${leaderBoardFinished ? 'finished' : 'not started'}`}
        lottieSource={isActive ? Lotties.LeaderboardLiveGame : Lotties.LeaderboardNotStarted}
        style={styles.ErrorMessageImageSize}
        lottieStyle={isActive ? styles.LiveLottieStyle : undefined}
        isLottie={true}
        isImage={false}
        info={
          isActive
            ? updateNote || (gameType !== 'cash' ? 'Rankings will be updated at 7 AM daily' : 'Rankings will be updated within 20 minutes')
            : `Leaderboard ${startingIn?.toLowerCase()}. \n May the flops be with you!`
        }
        actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS'}
        onPress={() => navigation.navigate('BrowserView', { uri: promotionUri, showHeader: false })}
        backgroundImage={images[STAKES_IMAGE_BACKGROUND[stakesGroup].backgroundContainer]}
        errorDetailStyle={styles.ErrorDetailText}
        errorInfoStyle={styles.ErrorInfoText}
        buttonStyle={styles.ErrorButton}
        containerStyle={styles.ErrorContainer}
      />
      {children}
    </View>
  )
}

const WinnersLic = ({ topUsers, onUserPress, stakesGroup, isPodium }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, stakesGroup)

  return (
    <View style={styles.WinnerTopContainer}>
      <View style={styles.LicTopWinnerView}>
        <View style={styles.LICWinnerSide}>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank2?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank2)}>
            <CustomImage source={images.image_lic_2} style={styles.LICImage96} />
            {topUsers?.rank2?.prize === ''
              ? (
                <CustomFastText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>{translate('common.rupee')} 0</CustomFastText>
              )
              : (
                <CustomFastText style={[styles.LICPrizeText, styles.LICSecondPlacePrizeText]}>
                  {translate('common.rupee')}
                  {isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
                </CustomFastText>
              )}
            <CustomFastText style={styles.LICScoreText}>
              Score - {convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
            </CustomFastText>
          </CustomTouchableOpacity>
        </View>
        <View>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank1?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank1)}>
            <CustomImage source={images.image_lic_1} style={styles.LICImage112} />
            {topUsers?.rank1?.prize === ''
              ? (
                <CustomFastText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>{translate('common.rupee')} 0</CustomFastText>
              )
              : (
                <CustomFastText style={[styles.LICPrizeText, styles.LICFirstPlacePrizeText]}>
                  {translate('common.rupee')}
                  {isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize?.split(' ')[0], true, false)}
                </CustomFastText>
              )}
            <CustomFastText style={styles.LICScoreText}>
              Score - {convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
            </CustomFastText>
          </CustomTouchableOpacity>
        </View>
        <View style={styles.LICWinnerSide}>
          <CustomFastText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
            {topUsers?.rank3?.username}
          </CustomFastText>
          <CustomTouchableOpacity style={styles.LicBadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
            <CustomImage source={images.image_lic_3} style={styles.LICImage96} />
            {topUsers?.rank3?.prize === ''
              ? (
                <CustomFastText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>{translate('common.rupee')} 0</CustomFastText>
              )
              : (
                <CustomFastText style={[styles.LICPrizeText, styles.LICThirdPlacePrizeText]}>
                  {translate('common.rupee')}
                  {isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize?.split(' ')[0], true, false)}
                </CustomFastText>
              )}
            <CustomFastText style={styles.LICScoreText}>
              Score - {convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
            </CustomFastText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const UserListComponent = forwardRef((props: UserListProps, ref: Ref<any>) => {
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

  const listItems = useMemo(() => {
    const data: any[] = []

    if (promotionType && (leaderboardUserList.length || topUsers?.rank1?.username)) {
      data.push({ section: LIST_SECTIONS.LIC_VIEW })
    }
    if (showEmptyComponentInList) {
      data.push({ section: LIST_SECTIONS.EMPTY_VIEW })
      data.push({ section: LIST_SECTIONS.PRIZE_STRUCTURE })
    } else {
      data.push({ section: LIST_SECTIONS.RANK })
    }
    if (leaderboardUserList.length || gameType === 'cash') {
      data.push({ section: LIST_SECTIONS.HEADER })
      if (isDummyList) {
        data.push(...leaderboardUserList)
      } else {
        data.push(...leaderboardUserList.slice(3))
      }
    }

    return data
  }, [leaderboardUserList, showEmptyComponentInList, isDummyList])

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item: { item: { rank: number } }) => item.item.rank === currentUser.rank)

    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  }).current

  const onUserPress = (userData: ObjectType): void => {
    navigation.navigate('LeaderboardUserModal', {
      userData,
      gameType,
      promotionType,
      leaderboardTypeDetails,
      isPodium,
      selectedCashPromotion
    })
  }

  const UserListHeader: FC = () => (
    <View style={styles.HeaderContentContainer}>
      <View style={styles.RankContainer}>
        <CustomFastText style={styles.TextCaption}>Rank</CustomFastText>
      </View>
      <View style={[styles.RankContainer, styles.PlayerHeader]}>
        <CustomFastText style={styles.TextCaption}>Player</CustomFastText>
      </View>
      <View style={[styles.RankContainer, styles.ML20]}>
        {promotionType === 'lic'
          ? (
            <View style={styles.ScoreBlock}>
              <CustomFastText style={styles.LicTextCaption}>Score</CustomFastText>
              {howItWorks && (
                <CustomTouchableOpacity
                  onPress={() => {
                    navigation.navigate('SpecialSeriesLeaderboardDetails', {
                      name: leaderboardTypeDetails?.name,
                      description: howItWorks,
                      title: 'How it Works?'
                    })
                  }}
                  hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
                >
                  <CustomImage source={images.image_question_circle} style={styles.QuestionImage} />
                </CustomTouchableOpacity>
              )}
            </View>
          )
          : (
            <View style={styles.CoinsContainer}>
              <CustomFastText style={styles.TextCaption}>
                {leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}
              </CustomFastText>
              {gameType !== 'tournament' && (
                <Tooltip
                  skipAndroidStatusBar={true}
                  containerStyle={styles.TooltipContainer}
                  backgroundColor={colors.palette.white}
                  overlayColor={colors.palette.transparent}
                  popover={<CustomFastText style={styles.TooltipText}>{LEADERBOARD_RANK_TOOLTIP}</CustomFastText>}
                  height={70}
                  width={160}
                >
                  <View hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
                    <Icon name="info-icon-big" color={colors.text} size={14} />
                  </View>
                </Tooltip>
              )}
            </View>
          )}
      </View>
      <View style={styles.RankContainer}>
        <CustomFastText style={[styles.TextCaption, styles.MR10]}>Prize</CustomFastText>
      </View>
    </View>
  )

  const PrizeListHeader: FC = () => (
    <View style={[styles.HeaderContentContainer, styles.PrizeListHeader]}>
      <CustomFastText style={styles.PrizeListTitle}>Rank</CustomFastText>
      <CustomFastText style={styles.PrizeListTitle}>Prize</CustomFastText>
    </View>
  )

  const LicComponent: FC = () => (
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
      <CustomImage source={images.image_money_bag_2} style={styles.InsuranceImage} />
      <View style={styles.Flex}>
        {!!cashBannerText && (
          <CustomFastText style={styles.LICText} numberOfLines={1}>
            {cashBannerText}
          </CustomFastText>
        )}
        {!!cashBannerSubText && (
          <CustomFastText style={styles.LICSubText} numberOfLines={1}>
            {cashBannerSubText}
          </CustomFastText>
        )}
      </View>
      <Icon name={'ios-arrow-forward'} size={18} color={colors.palette.grey989} />
    </CustomTouchableOpacity>
  )

  const renderItem = ({ item, index }): JSX.Element | null => {
    switch (item.section) {
      case LIST_SECTIONS.LIC_VIEW:
        return null

      case LIST_SECTIONS.EMPTY_VIEW:
        return (
          <ListEmptyComponent
            stakesGroup={stakesGroup}
            isActive={isActive}
            updateNote={updateNote}
            gameType={gameType}
            startingIn={startingIn}
            promotionUri={promotionUri}
            leaderBoardFinished={leaderBoardFinished}
            children={null}
          />
        )

      case LIST_SECTIONS.RANK:
        return promotionType === 'lic'
          ? (
            <WinnersLic topUsers={topUsers} onUserPress={onUserPress} stakesGroup={stakesGroup} isPodium={isPodium} />
          )
          : (
            <WinnersDefault
              isPodium={isPodium}
              leaderboardTypeDetails={leaderboardTypeDetails}
              onUserPress={onUserPress}
              showEmptyComponentInList={showEmptyComponentInList}
              topUsers={topUsers}
              stakesGroup={stakesGroup}
              renderInfoIcon={renderInfoIcon}
              gameType={gameType}
            />
          )

      case LIST_SECTIONS.PRIZE_STRUCTURE:
        return (
          <View style={styles.PrizeStructureView}>
            <CustomFastText style={styles.PrizeStructureText}>PRIZE STRUCTURE</CustomFastText>
          </View>
        )

      case LIST_SECTIONS.HEADER:
        return showEmptyComponentInList ? <PrizeListHeader /> : <UserListHeader />

      default:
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
  }

  const showEmptyView = listItems.length === 2 && gameType === LeaderboardGameType.CashLeaderboard

  return (
    <>
      {showEmptyView
        ? (
          <ListEmptyComponent
            stakesGroup={stakesGroup}
            isActive={isActive}
            updateNote={updateNote}
            gameType={gameType}
            startingIn={startingIn}
            promotionUri={promotionUri}
            leaderBoardFinished={leaderBoardFinished}
          >
            {promotionType ? <LicComponent /> : null}
          </ListEmptyComponent>
        )
        : (
          <FlashList
            onViewableItemsChanged={onViewableItemsChanged}
            ref={ref}
            data={listItems}
            renderItem={renderItem}
            keyExtractor={(item) => `${item.section || item.rank}`}
            stickyHeaderIndices={showEmptyComponentInList || !!promotionType ? [2] : [1]}
            initialScrollIndex={0}
            estimatedItemSize={56}
          />
        )}
    </>
  )
})

export const UserList = memo(UserListComponent)
