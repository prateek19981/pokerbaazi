import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  ActivityIndicator,
  Alert,
  Animated, Easing,
  FlatList,
  InteractionManager, ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { Header } from 'react-native-elements'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { CardView, SwipeModal, IconAvatar, LoadProgress } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './lobby-winners-model.styles'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { MENU_ITEM_HEIGHT } from '../home-tourney-filter-modal/home-tourney-filter-modal.styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import TotalPoints from './assets/points-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'
import Avatar from './assets/avatar-icon.svg'
import moment from 'moment'
import AsyncStorage from '@react-native-community/async-storage'
import { CustomImage } from '../../components/custom-image/custom-image'

const totalWinning = images['image_total_winnings']

export interface LobbyWinnersModalProps {
  route: {
    params: {
      winnerId: number,
      userName: string
    }
  }
}

export const LobbyWinnersModal: React.FunctionComponent<LobbyWinnersModalProps> = observer(({ route }) => {
  const store = useStores()
  const { userData, fetchUserDetails, isuserDetailLoading } = store.WinnersStore
  const navigation = useNavigation()
  const winnerId = route.params.winnerId
  const userName = route.params.userName
  const statsInfo = [
    [
      { value: userData.totalWinnings, title: 'Total Cashes', img: totalWinning, isAmount: true },
      { value: userData.tournamentsWon, title: 'Tournaments Won', svg: TournamentsWon }
    ],
    [
      { value: userData.tournamentsCashed, title: 'Tournaments Cashed', svg: TournamentCashedAmount },
      { value: userData.tournamentsPlayed, title: 'Tournaments Played', svg: TournamentsPlayed }
    ],
  ]

  useEffect(() => {

    (async () => {
      fetchUserDetails('LobbyWinnersModal', winnerId)
    })()
  }, [])

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText} ellipsizeMode={'tail'} numberOfLines={1}>{userName}</Text>
    </View>
  )

  const renderItem = useCallback(item => {
    return (
      <View style={styles.MainContainer}>
        <View>
          <CardView style={styles.UserInfoCard}>
            <View style={styles.UserInfoMainView}>

              <IconAvatar icon={'avatar-' + userData.image} style={styles.Avatar}/>

              <View>
                <Text style={styles.UserName}>{userName}</Text>
                <Text style={styles.UserPhone}>Phone Number: {userData.mobile}</Text>
              </View>

            </View>
            <View style={styles.BreakLine} />
            <View style={styles.UserOtherInfoMain}>
              <View style={styles.UserHistoryView}>
                <Icon size={14} name={'location-icon'} color={colors.palette.greyA2} />
                {userData.location === '' || null ? <Text style={styles.UserHistoryInfo}>N/A</Text>
                  : <Text style={styles.UserHistoryInfo}>{userData.location}</Text>}

              </View>
              <View style={{ flexDirection: 'row' }}>
                <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
                <Text style={[styles.UserHistoryInfo, styles.FF]}>Playing Since</Text>
                <Text style={styles.UserHistoryInfo}>{moment(userData.regDate).format('MMM, yyyy')}</Text>
              </View>
            </View>
          </CardView>

        </View>
        <ScrollView style={styles.ScrollStyle} showsVerticalScrollIndicator={false}>
          <View style={styles.InnerHeadingView}>
            <Text style={styles.LeaderboardName}>
                Tournament Stats
            </Text>
          </View>
          <CardView style={styles.UserGameCareerContainter}>
            {statsInfo.map((row, rowIndex) => {
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
                    const Path = item.svg ? item.svg : item.img
                    return (
                      <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                        {item.svg ? <Path height={30} width={30} /> : <CustomImage style={styles.TotalWinning} source={Path}/>}
                        <Text style={styles.LeaderboardValues}>{item.isAmount ? '\u20B9' : ''}{convertNumberToCommasKLC(item.value, false, true)}</Text>
                        <Text style={styles.LeaderboardDescription}>{item.title}</Text>
                      </View>
                    )
                  })}
                </View>
              )
            })}
          </CardView>
          <View style={styles.RecentActivityContainer}>
            <Text style={[styles.LeaderboardName, styles.MB15]}>
                Recent Tournament Activity
            </Text>
            {userData.recentAcitivities.length === 0 ? (
              <View style={styles.NoActivity}>
                <Text>
                    no recent activity found for the user
                </Text>
              </View>) : userData.recentAcitivities.map((item, i) => <CardView key={i}
              style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <CustomImage source={images['image_tourney_cup']} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                      {item.tournamentName}
                    </Text>
                  </View>

                  <View>
                    <Text style={styles.RankText}>
                      {item.rank}
                    </Text>
                    <Text style={styles.RecentActivityText}>
                        Rank
                    </Text>
                  </View>
                </View>

                <View style={styles.RecentActivityCardBottom}>
                  <View style={styles.RecentActivityInnerView}>
                    <Text style={styles.RecentActivityText}>
                        Prize:
                    </Text>
                    <CustomImage source={images['image_buy_in']} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}{convertNumberToCommasKLC(item.prize, true, false)}
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                    {moment(item.date).format('Do MMM, yyyy')}
                  </Text>
                </View>
              </View>
            </CardView>)}
          </View>
        </ScrollView>
      </View>

    )
  }, [])

  const UserInfo = renderItem

  return (
    <View style={styles.ModalContainer}>

      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />

      {isuserDetailLoading ? (
        <LoadProgress visible={true} />
      )
        : (
          <UserInfo />

        )}

    </View>
  )
},
)
