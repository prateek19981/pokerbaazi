import React, { useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomGradient, CustomImage, CustomText, GenericErrorLottie, Icon } from '@components'
import {
  checkDateInBetween,
  checkIsAfter,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  getCountDownTime,
  getDateDifference,
  getDateFromTime,
  getDateInUTC,
  getFormattedDate,
  images,
  RefreshControl,
  TIME_HANDS,
} from '@utils'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { LeaderboardGameType } from '@constants'

import SmallCupIcon from '../../assets/small-cup-icon.svg'
import { makeStyles } from './leaderboard-list.styles'
import { LeaderboardListItem } from './leaderboard-list-item'
import { FlashList } from '@shopify/flash-list'
import { MyLeaderboardListItem } from '../my-leaderboard-list-item'

const gameTypeBadge = {
  texas: {
    backgroundColor: colors.palette.blue04,
  },
  plo: {
    backgroundColor: colors.palette.redA80,
  },
}

enum GAME_VARIANT {
  texas = `HOLD'EM`,
  plo = 'PLO 4/5/6',
}

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon',
}

const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

export const getLeaderboardDetails = (item, isDark) => {
  const currentTime = getDateFromTime(null, DATE_FORMAT.HH_mm_ss)
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item.startDate} ${item.startTime}`), true)
  const isAfterStartTime = checkIsAfter(currentDate, startDate)
  const endDate = getDateInUTC(new Date(`${item.endDate} ${item.endTime}`), true)
  const isAfterEndTime = checkIsAfter(currentDate, endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals.map((i) => {
      const _startTime = getDateFromTime(i.startTime, DATE_FORMAT.HH_mm_ss)
      const _endTime = getDateFromTime(i.endTime, DATE_FORMAT.HH_mm_ss)
      const inBetweenInterval = checkDateInBetween(_startTime, _endTime, currentTime)
      const diff = getDateDifference(_startTime, currentTime, TIME_HANDS.SECONDS)
      const isActive = !isAfterEndTime && isAfterStartTime && (diff === 0 || inBetweenInterval)
      return { diff, isActive, startTime: i.startTime }
    }) || []
  const isIntervalActive = intervalInfo.filter((i) => i.isActive).length > 0
  const startTimeForNextInterval = intervalInfo
    .filter((i) => i.diff > 0)
    .reduce((prev, curr) => (prev?.diff < curr?.diff ? prev : curr), null)

  if (item.isActive || isIntervalActive) {
    const endDate = Date.now() + (item.startTime > item.endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${item.endTime}`)

    return {
      text: BUTTON_TEXT.ACTIVE,
      isIntervalActive,
      isAfterStartTime,
      countDownTime,
    }
  } else if (isAfterEndTime) {
    return {
      buttonStyle: { backgroundColor: colors.palette.redC5 },
      text: BUTTON_TEXT.FINISHED,
      finished: true,
      isAfterStartTime,
    }
  } else {
    let time
    let alreadyStarted = false
    if (new Date(item?.startDate) < new Date()) {
      const leaderboardStartTime = startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
      const startTime = getDateFromTime(leaderboardStartTime, DATE_FORMAT.HH_mm_ss)
      const _time = startTime.diff(currentTime, 'hours')
      if (_time === 0) {
        const timeInMin = startTime.diff(currentTime, 'minutes')
        time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
        alreadyStarted = timeInMin <= 0
      } else if (_time < 0) {
        time = `${24 + _time}h`
      } else {
        time = `${_time}h`
      }
    } else {
      const _time = startDate.diff(currentDate, 'days')
      if (_time > 0) {
        time = `${_time}d`
      } else {
        const timeInHrs = startDate.diff(currentDate, 'hours')
        const timeInMin = startDate.diff(currentDate, 'minutes')
        if (timeInHrs > 0) {
          time = `${timeInHrs}h`
        } else {
          time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
          alreadyStarted = timeInMin <= 0
        }
      }
    }
    return {
      buttonStyle: { backgroundColor: 'none', borderWidth: 1, borderColor: isDark ? colors.palette.whiteEA : colors.palette.black },
      textStyle: { color: isDark ? colors.palette.whiteEA : colors.palette.black },
      text: alreadyStarted ? time : `Starts in ${time}`,
      arrowStyle: { borderColor: isDark ? colors.palette.whiteEA : colors.palette.black },
      isAfterStartTime,
    }
  }
}

// export const LeaderboardListItem = React.memo(
//   ({ item, listType, promotionType, selectedPromotionIndex }: any) => {
//     const { colors, isDark } = useTheme()
//     const styles = makeStyles(colors, isDark)

//     const navigation = useNavigation()

//     const {
//       buttonStyle = {},
//       textStyle = {},
//       text,
//       arrowStyle = {},
//       isIntervalActive = false,
//       finished = false,
//       isAfterStartTime,
//       countDownTime,
//     } = getLeaderboardDetails(item, isDark)

//     const gameTypeStrip = {
//       texas: {
//         backgroundColor: isDark ? colors.palette.blueFF40 : colors.palette.blueF4,
//       },
//       plo: {
//         backgroundColor: isDark ? colors.palette.red52 : colors.palette.redFFF,
//       },
//     }

//     const stats = [
//       {
//         title: 'My Winnings',
//         icon: 'image_cash',
//         value: convertNumberToCommasKLC(item?.userData?.winnings || 0, false, true),
//       },
//       promotionType === 'lic'
//         ? {
//             title: 'My Score',
//             icon: 'image_coin_stack_icon',
//             value: item?.userData?.score || 'N/R',
//           }
//         : {
//             title: 'My Coins',
//             icon: 'image_coin_stack_icon',
//             value: convertNumberToCommasKLC(item?.userData?.coins || 0, false, true),
//           },
//       {
//         title: 'My Rank',
//         icon: 'image_rank_icon',
//         value: item?.userData?.rank || 'N/R',
//       },
//     ]

//     const onPress = () => {
//       navigation.navigate('LeaderboardInfo', {
//         gameType: listType,
//         promotionType,
//         selectedPromotionIndex,
//         groupId: item.id,
//         startingIn: text,
//         isIntervalActive,
//         leaderBoardFinished: finished,
//         isAfterStartTime,
//       })
//     }
//     return (
//       <CardView
//         style={[styles.CardContainer, listType === LeaderboardGameType.TournamentLeaderboard && styles.TournamentCardContainer]}
//         isTouchable={true}
//         onPress={onPress}
//       >
//         {item.userData?.motivation_text ? (
//           <View style={styles.MotivationTextContainer}>
//             <CustomText style={styles.MotivationText} numberOfLines={1}>
//               {item.userData?.motivation_text}
//             </CustomText>
//           </View>
//         ) : null}
//         <CustomText style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>
//           {item.name}
//         </CustomText>

//         <View style={styles.DescriptionContainer}>
//           <CustomText style={styles.Description} numberOfLines={2}>
//             {item.description}
//           </CustomText>

//           {text === BUTTON_TEXT.ACTIVE && (
//             <View style={styles.StopWatchContainer}>
//               <Icon name={'stopwatch'} color={colors.palette.redA80} size={15} />
//               <CustomText style={styles.CountDown}>Ends in {countDownTime}</CustomText>
//             </View>
//           )}
//         </View>
//         {text === BUTTON_TEXT.ACTIVE && (
//           <View style={styles.InfoContainer}>
//             {stats.map((info, index) => (
//               <View key={`state-${index}`}>
//                 <CustomText style={styles.StatDescriptionText}>{info.title}</CustomText>
//                 <View style={styles.StatDataWrapper}>
//                   <CustomImage style={styles.StatIcon} source={images[info.icon]} />
//                   <CustomText style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</CustomText>
//                 </View>
//               </View>
//             ))}
//           </View>
//         )}

//         <View style={[styles.CashValueContainer, gameTypeStrip[item.gameType]]}>
//           <View style={styles.CashItemContainer}>
//             <SmallCupIcon />
//             <CustomText style={[styles.ValueText, styles.PrizeText]}>
//               {`\u20B9 ${convertNumberToCommasKLC(item.prizePool, true, false)}`}
//             </CustomText>
//           </View>
//           <View style={styles.CashItemContainer}>
//             <Icon name={'player-icon'} color={colors.palette.greyA2} />
//             <CustomText style={styles.ValueText}> {item.paidPlaces}</CustomText>
//           </View>
//           <View style={[styles.ActiveTextContainer, buttonStyle]}>
//             <CustomText style={[styles.ActiveText, textStyle]}>{text}</CustomText>
//             <View style={styles.ArrowWrapper}>
//               <View style={[styles.Arrow, arrowStyle]} />
//             </View>
//           </View>
//         </View>
//         {listType === LeaderboardGameType.CashLeaderboard &&
//           (item.gameType === 'plo' ? (
//             <CustomGradient
//               colors={[colors.palette.redD7, colors.palette.redE4, colors.palette.redA80]}
//               useAngle={true}
//               angle={90}
//               style={[styles.GameTypeBadge, gameTypeBadge[item.gameType]]}
//             >
//               <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT[item.gameType]}</CustomText>
//             </CustomGradient>
//           ) : (
//             <View style={[styles.GameTypeBadge, gameTypeBadge[item.gameType]]}>
//               <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT[item.gameType]}</CustomText>
//             </View>
//           ))}
//       </CardView>
//     )
//   },
//   (prevProps, nextProps) => prevProps.item !== nextProps.item,
// )

export const LeaderboardList = ({ listData, listType, promotionType, selectedPromotionIndex, onRefresh, emptyComponent }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const listEmptyComponent = useCallback(
    () => (
      !emptyComponent ? <GenericErrorLottie
        title={translate(`emptyStateMessages.noLeaderboardAvailableHeading`)}
        detail={translate(`emptyStateMessages.noLeaderboardAvailable`)}
        lottieSource={images['image_no_leaderboard']}
        isLottie={false}
        isImage={true}
        actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: listType === LeaderboardGameType.CashLeaderboard ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
            title: 'Promotions',
          })
        }}
      /> : emptyComponent()
    ),
    [],
  )

  const renderItem = useRef(({ item, index }) => {
    return (
      <MyLeaderboardListItem
        item={item}
        listType={listType}
        promotionType={promotionType}
        selectedPromotionIndex={selectedPromotionIndex}
        index={index}
      />
    )
  }).current

  return (
    <FlashList
      contentContainerStyle={styles.PB}
      data={listData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmptyComponent}
      estimatedItemSize={140}
      refreshControl={onRefresh && <RefreshControl refreshing={false} onRefresh={onRefresh} />}
    />
  )
}
