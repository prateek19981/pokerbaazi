import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CardView,
  Header,
  IconAvatar,
  LoadProgress,
  CustomTouchableOpacity,
  CustomText,
} from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getAvatarIcon, images } from '@utils'

import TotalPoints from './assets/points-icon.svg'
import Score from './assets/score.svg'
import Prize from './assets/prize-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'

import { makeStyles } from './drawer-leaderboard-user-model.styles'

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      gameType?: string,
      rankName?: string
      currentUser?: string
      isPodium?: boolean
    }
  }
}

export const LeaderboardUserModal: React.FunctionComponent<DrawerLeaderboardUserProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { leaderboardUserList, selectedLeaderboardListIndex, topUsers, isLoading, leaderboardTypeDetails, currentUser, isPodium, selectedCashPromotion } = store.LeaderboardStore
  const cashPromotionType = selectedCashPromotion?.promotionType ?? ''
  const { gameType = '' } = props.route.params || {}
  let dataName

  dataName = leaderboardUserList[selectedLeaderboardListIndex]
  if (props.route.params?.rankName) dataName = topUsers[props.route.params?.rankName]
  if (props.route.params?.currentUser) dataName = currentUser

  const navigation = useNavigation()

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <CustomText style={styles.TitleText}>{dataName?.username}</CustomText>
    </View>
  )

  const statInfo = [
    [
      {
        value: dataName?.points ?? '-',
        title: (leaderboardTypeDetails.pointCriteria?.slice(0, 1).toUpperCase() || '') + (leaderboardTypeDetails.pointCriteria?.slice(1) || ''),
        svg: cashPromotionType === 'lic' ? Score : TotalPoints,
      },
      {
        value: dataName?.prize || '0',
        title: 'Prize',
        svg: Prize,
        isAmount: true,
      },
    ],
    gameType !== 'cash' && (
      [
        { value: isPodium ? dataName?.tournamentsPlayed : dataName?.totalWinnings ?? '-', title: isPodium ? 'Tournaments Played' : 'Total Winnings', [isPodium ? 'svg' : 'img']: isPodium ? TournamentsPlayed : images['image_total_winnings'], isAmount: !isPodium },
        { value: dataName?.tournamentsWon ?? '-', title: isPodium ? 'NPS Gold Finish' : 'Tournaments Won', [isPodium ? 'img' : 'svg']: isPodium ? images['image_leaderboard_badge_one'] : TournamentsWon },
      ]
    ),
    gameType !== 'cash' && (
      [
        {
          value: isPodium ? dataName?.npsSilver : dataName?.tournamentsCashed ?? '-',
          title: isPodium ? 'NPS Silver Finish' : 'Tournaments Cashed',
          [isPodium ? 'img' : 'svg']: isPodium ? images['image_leaderboard_badge_two'] : TournamentCashedAmount,
        },
        {
          value: isPodium ? dataName?.npsBronze : dataName?.tournamentsPlayed ?? '-',
          title: isPodium ? 'NPS Bronze Finish' : 'Tournaments Played',
          [isPodium ? 'img' : 'svg']: isPodium ? images['image_leaderboard_badge_three'] : TournamentsPlayed,
        },
      ]
    ),
  ]

  const UserInfo = useCallback(() => {
    return (
      <View style={styles.MainContainer}>
        <CardView style={styles.UserInfoCard}>
          <View style={styles.UserInfoMainView}>
            <IconAvatar icon={getAvatarIcon(dataName?.img, store)} style={styles.Avatar} />
            <View style={styles.Flx}>
              {dataName?.username === null ? <CustomText style={styles.UserName}>- -</CustomText>
                : <CustomText style={styles.UserName}>{dataName?.username}</CustomText>}
              <CustomText style={styles.UserPhone}>Phone
                Number: {dataName?.mobile || 'N/A'}</CustomText>
            </View>

          </View>
          <View style={styles.BreakLine} />
          <View style={styles.UserOtherInfoMain}>
            <View style={styles.UserHistoryView}>
              <Icon size={14} name={'location-icon'} color={colors.palette.greyA2} />
              <CustomText style={styles.UserHistoryInfo}>{dataName?.location || 'N/A'}</CustomText>
            </View>
            <View style={styles.Row}>
              <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
              <CustomText style={[styles.UserHistoryInfo, styles.FF]}>Playing
                Since </CustomText>
              <CustomText style={styles.UserHistoryInfo}>{dataName?.regDate ? formatDate(dataName.regDate, DATE_FORMAT.MMM_yyyy) : 'N/A'}</CustomText>
            </View>
          </View>
        </CardView>

        <View style={styles.InnerHeadingView}>
          <CustomText style={styles.LeaderboardName}>
            {dataName?.gameName}
          </CustomText>
          <CustomText style={styles.UserRank}>
            Rank: {dataName?.rank ?? 'N/R'}
          </CustomText>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={gameType !== 'cash'}>
          <CardView style={styles.InfoDataContainer}>
            {statInfo.map((row: any[], rowIndex: number) => {
              if (!row) return null
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
                    const Path = item.svg ? item.svg : item.img
                    return (
                      <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                        {item.svg ? <Path height={30} width={30} />
                          : <CustomImage style={styles.StatusIcon} source={Path} />}
                        <CustomText numberOfLines={1}
                          style={styles.InfoValueText}>{item.isAmount && item.value !== '-' ? '\u20B9 ' : ''}{isPodium ? item.value : convertNumberToCommasKLC(item.value, true, false)}</CustomText>
                        <CustomText style={styles.InfoTitleText}>{item.title}</CustomText>
                      </View>
                    )
                  })}
                </View>
              )
            })}
          </CardView>
        </ScrollView>

      </View>

    )
  }, [])

  return (
    <View style={styles.Container}>
      {isLoading ? <LoadProgress />
        : <View style={styles.ModalContainer}>
          <Header
            leftComponent={getLeftComponent()}
            centerComponent={getCenterComponent()}
            containerStyle={styles.HeaderContainer}
          />
          <UserInfo />
        </View>
      }

    </View>
  )
},
)
