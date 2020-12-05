import * as React from 'react'
import { useRef } from 'react'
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
import { CardView, SwipeModal, IconAvatar } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './drawer-leaderboard-user-model.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { HomeCashGamesItemInterface } from '../home-cash-games/components/list-item/list-item.props'
import { MENU_ITEM_HEIGHT } from '../home-tourney-filter-modal/home-tourney-filter-modal.styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import PlaySince from './assets/clock-icon.svg'
import Location from './assets/location-icon.svg'
import TotalPoints from './assets/points-icon.svg'
import Prize from './assets/prize-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'
import Avatar from './assets/avatar-icon.svg'

const totalWinning = require('./assets/total-winnings/total-winnings.png')

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      item?: HomeCashGamesItemInterface
      gameType?: number
    }
  }
}

export const LeaderboardUserModal: React.FunctionComponent<DrawerLeaderboardUserProps> = observer((props) => {

  const navigation = useNavigation()
  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={20} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>Baazigar21</Text>
    </View>
  )

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <View style={styles.ModalContainer}>
        <Header
          leftComponent={getLeftComponent()}
          centerComponent={getCenterComponent()}
          containerStyle={styles.HeaderContainer}
        />
        <View style={styles.MainContainer}>
          <CardView style={styles.UserInfoCard}>
            <View style={styles.UserInfoMainView}>

              <Avatar style={styles.Avatar}/>

              <View style={styles.Flx}>
                <Text style={styles.UserName}>Rahul
                  Singh</Text>
                <Text style={styles.UserPhone}>Phone
                  Number: 99XXXXXX01</Text>
              </View>
            </View>
            <View style={styles.BreakLine} />
            <View style={styles.UserOtherInfoMain}>
              <View style={styles.UserHistoryView}>
                <Location />
                <Text style={styles.UserHistoryInfo}>Bangalore,
                  Karnataka</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <PlaySince style={{ marginRight: 4 }}/>
                <Text style={{ ...styles.UserHistoryInfo, ...styles.FF }}>Playing
                  Since </Text>
                <Text style={styles.UserHistoryInfo}>Oct
                  2018</Text>
              </View>
            </View>
          </CardView>

          <View style={styles.InnerHeadingView}>
            <Text style={styles.LeaderboardName}>
              IMPS Leaderboard Sep ‘20
            </Text>
            <Text style={styles.UserRank}>
              Rank: 5
            </Text>
          </View>

          <CardView style={styles.UserGameCareerContainter}>

            <View style={styles.CareerMainView}>
              <View style={styles.CareerOuterViewOne}>
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <TotalPoints height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Points</Text>
                </View>
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <Image source={totalWinning} style={styles.TotalWinning} />
                  <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Total Winnings</Text>
                </View>
                <View style={styles.LeaderboardValuesContainer}>
                  <TournamentCashedAmount height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Tournaments Cashed</Text>
                </View>
              </View>
              <View style={styles.CareerOuterViewTwo}>
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <Prize height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Prize</Text>
                </View>
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <TournamentsWon height={30} width={30} />

                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Tournaments Won</Text>
                </View>
                <View style={styles.LeaderboardValuesContainer}>

                  <TournamentsPlayed height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(5750, false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Tournaments Played</Text>
                </View>
              </View>
            </View>
          </CardView>
        </View>
      </View>
    </SafeAreaView>
  )
})
