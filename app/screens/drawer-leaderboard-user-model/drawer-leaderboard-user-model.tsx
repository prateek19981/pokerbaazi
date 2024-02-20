import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CardView, Header, IconAvatar, CustomTouchableOpacity, CustomText, Icon } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, isNumber } from '@utils'

import TotalPoints from './assets/points-icon.svg'
import Score from './assets/score.svg'
import Prize from './assets/prize-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'

import { makeStyles } from './drawer-leaderboard-user-model.styles'
import { getAvatarIcon } from '@assets'

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      gameType?: string,
      promotionType?: string,
      rankName?: string
      currentUser?: string
      isPodium?: boolean,
      leaderboardTypeDetails?: any
      userData?: any
    }
  }
}

export const LeaderboardUserModal: React.FunctionComponent<DrawerLeaderboardUserProps> = observer((props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { gameType = '', promotionType, leaderboardTypeDetails, userData, isPodium } = props.route.params || {}

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <CustomText style={styles.TitleText}>{userData?.username}</CustomText>
    </View>
  )

  const statInfo = [
    [
      {
        value: userData?.points ?? '-',
        title: (leaderboardTypeDetails.pointCriteria?.slice(0, 1).toUpperCase() || '') + (leaderboardTypeDetails.pointCriteria?.slice(1) || ''),
        svg: promotionType === 'lic' ? Score : TotalPoints,
      },
      {
        value: userData?.prize || '0',
        title: 'Prize',
        svg: Prize,
        isAmount: isNumber(userData?.prize),
      },
    ],
    gameType !== 'cash' && (
      [
        { value: isPodium ? userData?.tournamentsPlayed : userData?.totalWinnings ?? '-', title: isPodium ? 'Tournaments Played' : 'Total Winnings', [isPodium ? 'svg' : 'img']: isPodium ? TournamentsPlayed : images['image_total_winnings'], isAmount: !isPodium },
        { value: userData?.tournamentsWon ?? '-', title: isPodium ? 'NPS Gold Finish' : 'Tournaments Won', [isPodium ? 'img' : 'svg']: isPodium ? images['image_leaderboard_badge_one'] : TournamentsWon },
      ]
    ),
    gameType !== 'cash' && (
      [
        {
          value: isPodium ? userData?.npsSilver : userData?.tournamentsCashed ?? '-',
          title: isPodium ? 'NPS Silver Finish' : 'Tournaments Cashed',
          [isPodium ? 'img' : 'svg']: isPodium ? images['image_leaderboard_badge_two'] : TournamentCashedAmount,
        },
        {
          value: isPodium ? userData?.npsBronze : userData?.tournamentsPlayed ?? '-',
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
            <IconAvatar icon={getAvatarIcon(userData?.img, store)} activeAvatar={userData?.activeAvatar} avatarExternalImage={userData?.avatarExternalImage} style={styles.Avatar} />
            <View style={styles.Flx}>
              <CustomText style={styles.UserName}>{userData?.username || '- -'}</CustomText>
              <CustomText style={styles.UserPhone}>Phone Number: {userData?.mobile || 'N/A'}</CustomText>
            </View>
          </View>
          <View style={styles.BreakLine} />
          <View style={styles.UserOtherInfoMain}>
            <View style={styles.UserHistoryView}>
              <Icon size={14} name={'location-icon'} color={colors.palette.greyA2} />
              <CustomText style={styles.UserHistoryInfo}>{userData?.location || 'N/A'}</CustomText>
            </View>
            <View style={styles.Row}>
              <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
              <CustomText style={[styles.UserHistoryInfo, styles.FF]}>Playing Since </CustomText>
              <CustomText style={styles.UserHistoryInfo}>{userData?.regDate ? formatDate(userData.regDate, DATE_FORMAT.MMM_yyyy) : 'N/A'}</CustomText>
            </View>
          </View>
        </CardView>

        <View style={styles.InnerHeadingView}>
          <CustomText style={styles.LeaderboardName}>{userData?.gameName}</CustomText>
          <CustomText style={styles.UserRank}>Rank: {userData?.rank ?? 'N/R'}</CustomText>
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
                        {item.svg ? <Path height={30} width={30} /> : <CustomImage style={styles.StatusIcon} source={Path} />}
                        <CustomText numberOfLines={2} style={styles.InfoValueText}>
                          {item.isAmount && item.value !== '-' ? '\u20B9 ' : ''}{isPodium ? item.value : convertNumberToCommasKLC(item.value, true, false)}
                        </CustomText>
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
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />
      <UserInfo />
    </View>
  )
},
)
