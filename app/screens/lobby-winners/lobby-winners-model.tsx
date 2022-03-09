import * as React from 'react'
import { useCallback, useEffect } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { CardView, CustomTouchableOpacity, Header, IconAvatar, LoadProgress } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { makeStyles } from './lobby-winners-model.styles'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'
import { CustomImage } from '@components'

export interface LobbyWinnersModalProps {
  route: {
    params: {
      winnerId: number
      userName: string
    }
  }
}

export const LobbyWinnersModal: React.FunctionComponent<LobbyWinnersModalProps> = observer(({ route }) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { userData, fetchUserDetails, isUserDetailLoading } = store.WinnersStore
  const navigation = useNavigation()
  const winnerId = route.params.winnerId
  const userName = route.params.userName
  const statsInfo = [
    [
      { value: userData.totalWinnings, title: 'Total Cashes', img: images['image_total_winnings'], isAmount: true },
      { value: userData.tournamentsWon, title: 'Tournaments Won', svg: TournamentsWon },
    ],
    [
      { value: userData.tournamentsCashed, title: 'Tournaments Cashed', svg: TournamentCashedAmount },
      { value: userData.tournamentsPlayed, title: 'Tournaments Played', svg: TournamentsPlayed },
    ],
  ]

  useEffect(() => {
    (async () => {
      fetchUserDetails('LobbyWinnersModal', winnerId)
    })()
  }, [])

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText} ellipsizeMode={'tail'} numberOfLines={1}>
        {userName}
      </Text>
    </View>
  )

  const UserInfo = useCallback(() => {
    return (
      <View style={styles.MainContainer}>
        <View>
          <CardView style={styles.UserInfoCard}>
            <View style={styles.UserInfoMainView}>
              <IconAvatar icon={'avatar-' + userData.image} style={styles.Avatar} />

              <View>
                <Text style={styles.UserName}>{userName}</Text>
                <Text style={styles.UserPhone}>Phone Number: {userData.mobile}</Text>
              </View>
            </View>
            <View style={styles.BreakLine} />
            <View style={styles.UserOtherInfoMain}>
              <View style={styles.UserHistoryView}>
                <Icon size={14} name={'location-icon'} color={colors.palette.greyA2} />
                {userData.location === '' || null ? (
                  <Text style={styles.UserHistoryInfo}>N/A</Text>
                ) : (
                  <Text style={styles.UserHistoryInfo}>{userData.location}</Text>
                )}
              </View>
              <View style={styles.Row}>
                <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
                <Text style={[styles.UserHistoryInfo, styles.FF]}>Playing Since</Text>
                <Text style={styles.UserHistoryInfo}>{formatDate(userData.regDate, DATE_FORMAT.MMM_yyyy)}</Text>
              </View>
            </View>
          </CardView>
        </View>
        <ScrollView style={styles.ScrollStyle} showsVerticalScrollIndicator={false}>
          <View style={styles.InnerHeadingView}>
            <Text style={styles.LeaderboardName}>Tournament Stats</Text>
          </View>
          <CardView style={styles.UserGameCareerContainer}>
            {statsInfo.map((row, rowIndex) => {
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
                    const Path = item.svg ? item.svg : item.img
                    return (
                      <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                        {item.svg ? (
                          <Path height={30} width={30} />
                        ) : (
                          <CustomImage style={styles.TotalWinning} source={Path} />
                        )}
                        <Text style={styles.LeaderboardValues}>
                          {item.isAmount ? '\u20B9' : ''}
                          {convertNumberToCommasKLC(item.value, false, true)}
                        </Text>
                        <Text style={styles.LeaderboardDescription}>{item.title}</Text>
                      </View>
                    )
                  })}
                </View>
              )
            })}
          </CardView>
          <View style={styles.RecentActivityContainer}>
            <Text style={[styles.LeaderboardName, styles.MB15]}>Recent Tournament Activity</Text>
            {userData.recentActivities.length === 0 ? (
              <View style={styles.NoActivity}>
                <Text>no recent activity found for the user</Text>
              </View>
            ) : (
              userData.recentActivities.map((item, i) => (
                <CardView key={i} style={styles.RecentActivityCardContainer}>
                  <View>
                    <View style={styles.RecentActivityCardTop}>
                      <View style={styles.RecentActivityInnerView}>
                        <View style={styles.TorneyImageContainer}>
                          <CustomImage source={images['image_tourney_cup']} style={styles.TorneyImage} />
                        </View>
                        <Text style={styles.RecentActivityText}>{item.tournamentName}</Text>
                      </View>

                      <View>
                        <Text style={styles.RankText}>{item.rank}</Text>
                        <Text style={styles.RecentActivityText}>Rank</Text>
                      </View>
                    </View>

                    <View style={styles.RecentActivityCardBottom}>
                      <View style={styles.RecentActivityInnerView}>
                        <Text style={styles.RecentActivityText}>Prize:</Text>
                        <View style={styles.PrizeImageContainer}>
                          <CustomImage source={images['image_buy_in']} style={styles.PrizeImage} />
                        </View>
                        <Text style={styles.RecentActivityText}>
                          {'\u20B9'}
                          {convertNumberToCommasKLC(item.prize, true, false)}
                        </Text>
                      </View>
                      <Text style={styles.RecentActivityText}>{formatDate(item.date, DATE_FORMAT.Do_MMM_yyyy)}</Text>
                    </View>
                  </View>
                </CardView>
              ))
            )}
          </View>
        </ScrollView>
      </View>
    )
  }, [isUserDetailLoading])

  return (
    <View style={styles.ModalContainer}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />
      {isUserDetailLoading ? <LoadProgress visible={true} /> : <UserInfo />}
    </View>
  )
})
