import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  ActivityIndicator,
  Alert,
  Animated, Easing,
  FlatList, Image,
  InteractionManager,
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
import { styles } from './drawer-leaderboard-user-model.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
// import { HomeCashGamesItemInterface } from '../home-cash-games/components/list-item/list-item.props'
import { MENU_ITEM_HEIGHT } from '../home-tourney-filter-modal/home-tourney-filter-modal.styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import TotalPoints from './assets/points-icon.svg'
import Prize from './assets/prize-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'
import Avatar from './assets/avatar-icon.svg'
import { LeaderBoardGameType } from '../../models/leaderboard/constant'
import moment from 'moment'

const totalWinning = require('./assets/total-winnings/total-winnings.png')

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      // item?: HomeCashGamesItemInterface
      gameType?: number
    }
  }
}

export const LeaderboardUserModal: React.FunctionComponent<DrawerLeaderboardUserProps> = observer((props) => {
  const store = useStores()
  const {
    leaderboarduserlist,
    fetchLeaderBoardUserLists,
    selectedLeaderboardListIndex,
    isLoading,
  } = store.LeaderBoardStore
  const navigation = useNavigation()
  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={20} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{leaderboarduserlist[selectedLeaderboardListIndex].username}</Text>
    </View>
  )

  const renderItem = useCallback(item => {
    return (
      <View style={styles.MainContainer}>
        <CardView style={styles.UserInfoCard}>
          <View style={styles.UserInfoMainView}>

            <Avatar style={styles.Avatar} />

            <View style={styles.Flx}>
              {leaderboarduserlist[selectedLeaderboardListIndex].fullName === null ? <Text style={styles.UserName}>- -</Text>
                : <Text style={styles.UserName}>{leaderboarduserlist[selectedLeaderboardListIndex].fullName}</Text>}
              <Text style={styles.UserPhone}>Phone
                Number: {leaderboarduserlist[selectedLeaderboardListIndex].mobile}</Text>
            </View>

            {/* <View > */}
            {/*  <Text style={styles.UserName}>{leaderboarduserlist[selectedLeaderboardListIndex].fullName}</Text> */}
            {/*  <Text style={styles.UserPhone}>Phone */}
            {/*      Number: {leaderboarduserlist[selectedLeaderboardListIndex].mobile}</Text> */}
            {/* </View> */}

          </View>
          <View style={styles.BreakLine} />
          <View style={styles.UserOtherInfoMain}>
            <View style={styles.UserHistoryView}>
              <Icon size={14} name={'location-icon'} color={colors.palette.greyA2}/>
              <Text style={styles.UserHistoryInfo}>Bangalore,
                  Karnataka</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
              <Text style={[styles.UserHistoryInfo, styles.FF]}>Playing
                  Since </Text>
              <Text style={styles.UserHistoryInfo}>{moment(leaderboarduserlist[selectedLeaderboardListIndex].regDate).format('MMM, yyyy')}</Text>
            </View>
          </View>
        </CardView>

        <View style={styles.InnerHeadingView}>
          <Text style={styles.LeaderboardName}>
            {leaderboarduserlist[selectedLeaderboardListIndex].gameName}
          </Text>
          <Text style={styles.UserRank}>
              Rank: {leaderboarduserlist[selectedLeaderboardListIndex].rank}
          </Text>
        </View>

        <CardView style={styles.UserGameCareerContainter}>

          <View style={styles.CareerMainView}>
            <View style={styles.CareerOuterViewOne}>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <TotalPoints height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].points], false, true)}</Text>
                <Text style={styles.LeaderboardDescription}>Points</Text>
              </View>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <Image source={totalWinning} style={styles.TotalWinning} />
                <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].totalWinnings], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Total Winnings</Text>
              </View>
              <View style={styles.LeaderboardValuesContainer}>
                <TournamentCashedAmount height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].tournamentsCashed], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Tournaments Cashed</Text>
              </View>
            </View>
            <View style={styles.CareerOuterViewTwo}>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <Prize height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].prize.split(' ')[0]], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Prize</Text>
              </View>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <TournamentsWon height={30} width={30} />

                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].tournamentsWon], false, true)}</Text>
                <Text style={styles.LeaderboardDescription}>Tournaments Won</Text>
              </View>
              <View style={styles.LeaderboardValuesContainer}>

                <TournamentsPlayed height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([leaderboarduserlist[selectedLeaderboardListIndex].tournamentsPlayed], true, true)}</Text>
                <Text style={styles.LeaderboardDescription}>Tournaments Played</Text>
              </View>
            </View>
          </View>
        </CardView>
        <View style={{ flex: 0.4 }} />
      </View>

    )
  }, [])

  const UserInfo = renderItem

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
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

    </SafeAreaView>
  )
},
)
