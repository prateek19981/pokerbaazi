import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  ActivityIndicator,
  Alert,
  Animated, Easing,
  FlatList,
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
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { colors, fonts, Icon } from '@theme'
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
import { prop } from 'ramda'
import { CustomImage } from '../../components/custom-image/custom-image'

const totalWinning = images['image_total_winnings']

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      gameType?: number,
      rankName?: string
    }
  }
}

export const LeaderboardUserModal: React.FunctionComponent<DrawerLeaderboardUserProps> = observer((props) => {
  const store = useStores()
  const {
    leaderboarduserlist,
    fetchLeaderBoardUserLists,
    selectedLeaderboardListIndex,
    topUsers,
    isLoading,
  } = store.LeaderBoardStore

  let dataName

  dataName = leaderboarduserlist[selectedLeaderboardListIndex]
  if (props.route.params?.rankName)dataName = topUsers[props.route.params?.rankName]

  const navigation = useNavigation()
  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{dataName.username}</Text>
    </View>
  )

  const renderItem = useCallback(item => {
    return (
      <View style={styles.MainContainer}>
        <CardView style={styles.UserInfoCard}>
          <View style={styles.UserInfoMainView}>
            <IconAvatar icon={'avatar-' + dataName.img} style={styles.Avatar}/>
            <View style={styles.Flx}>
              {dataName.username === null ? <Text style={styles.UserName}>- -</Text>
                : <Text style={styles.UserName}>{dataName.username}</Text>}
              <Text style={styles.UserPhone}>Phone
                Number: {dataName.mobile}</Text>
            </View>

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
              <Text style={styles.UserHistoryInfo}>{moment(dataName.regDate).format('MMM, yyyy')}</Text>
            </View>
          </View>
        </CardView>

        <View style={styles.InnerHeadingView}>
          <Text style={styles.LeaderboardName}>
            {dataName.gameName}
          </Text>
          <Text style={styles.UserRank}>
              Rank: {dataName.rank}
          </Text>
        </View>

        <CardView style={styles.UserGameCareerContainter}>

          <View style={styles.CareerMainView}>
            <View style={styles.CareerOuterViewOne}>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <TotalPoints height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([dataName.points], false, true)}</Text>
                <Text style={styles.LeaderboardDescription}>Points</Text>
              </View>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <CustomImage source={totalWinning} style={styles.TotalWinning} />
                <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC([dataName.totalWinnings], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Total Winnings</Text>
              </View>
              <View style={styles.LeaderboardValuesContainer}>
                <TournamentCashedAmount height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([dataName.tournamentsCashed], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Tournaments Cashed</Text>
              </View>
            </View>
            <View style={styles.CareerOuterViewTwo}>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <Prize height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC([dataName.prize.split(' ')[0]], true, false)}</Text>
                <Text style={styles.LeaderboardDescription}>Prize</Text>
              </View>
              <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                <TournamentsWon height={30} width={30} />

                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([dataName.tournamentsWon], false, true)}</Text>
                <Text style={styles.LeaderboardDescription}>Tournaments Won</Text>
              </View>
              <View style={styles.LeaderboardValuesContainer}>

                <TournamentsPlayed height={30} width={30} />
                <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC([dataName.tournamentsPlayed], true, true)}</Text>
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
