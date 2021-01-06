import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  ActivityIndicator,
  Alert,
  Animated, Easing,
  FlatList, Image,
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
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { HomeCashGamesItemInterface } from '../home-cash-games/components/list-item/list-item.props'
import { MENU_ITEM_HEIGHT } from '../home-tourney-filter-modal/home-tourney-filter-modal.styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import TotalPoints from './assets/points-icon.svg'
import TournamentCashedAmount from './assets/tournament-cashed-icon.svg'
import TournamentsPlayed from './assets/tournament-played-icon.svg'
import TournamentsWon from './assets/tournament-won-icon.svg'
import Avatar from './assets/avatar-icon.svg'
import { LeaderBoardGameType } from '../../models/leaderboard/constant'

const totalWinning = require('./assets/total-winnings/total-winnings.png')

export interface LobbyWinnersModalProps {
  route: {
    params: {
      item?: HomeCashGamesItemInterface
      gameType?: number
    }
  }
}

export const LobbyWinnersModal: React.FunctionComponent<LobbyWinnersModalProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={20} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>UserName</Text>
    </View>
  )

  const renderItem = useCallback(item => {
    return (
      <View style={styles.MainContainer}>
        <View>
          <CardView style={styles.UserInfoCard}>
            <View style={styles.UserInfoMainView}>

              <Avatar style={styles.Avatar} />

              <View >
                <Text style={styles.UserName}>Rahul Singh</Text>
                <Text style={styles.UserPhone}>Phone
                    Number: 99XXXXXX01</Text>
              </View>

            </View>
            <View style={styles.BreakLine} />
            <View style={styles.UserOtherInfoMain}>
              <View style={styles.UserHistoryView}>
                <Icon size={14} name={'location-icon'} color={colors.palette.greyA2} />
                <Text style={styles.UserHistoryInfo}>Bangalore,
                    Karnataka</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
                <Text style={[styles.UserHistoryInfo, styles.FF]}>Playing
                    Since </Text>
                <Text style={styles.UserHistoryInfo}>Oct 2018</Text>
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

            <View style={styles.CareerMainView}>
              <View style={styles.CareerOuterViewOne}>
                {/* <View style={[styles.LeaderboardValuesContainer, styles.BB17]}> */}
                {/*  <TotalPoints height={30} width={30} /> */}
                {/*  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(['455'], false, true)}</Text> */}
                {/*  <Text style={styles.LeaderboardDescription}>Points</Text> */}
                {/* </View> */}
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <Image source={totalWinning} style={styles.TotalWinning} />
                  <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC(['454'], false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Total Winnings</Text>
                </View>
                <View style={styles.LeaderboardValuesContainer}>
                  <TournamentCashedAmount height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(['576'], true, false)}</Text>
                  <Text style={styles.LeaderboardDescription}>No. of tourneys cashed</Text>
                </View>
              </View>
              <View style={styles.CareerOuterViewTwo}>
                {/* <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}> */}
                {/*  <Prize height={30} width={30} /> */}
                {/*  <Text style={styles.LeaderboardValues}>{'\u20B9'}{convertNumberToCommasKLC(['57'], true, false)}</Text> */}
                {/*  <Text style={styles.LeaderboardDescription}>Prize</Text> */}
                {/* </View> */}
                <View style={{ ...styles.LeaderboardValuesContainer, ...styles.BB17 }}>
                  <TournamentsWon height={30} width={30} />

                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(['464'], false, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Tournaments Won</Text>
                </View>
                <View style={styles.LeaderboardValuesContainer}>

                  <TournamentsPlayed height={30} width={30} />
                  <Text style={styles.LeaderboardValues}>{convertNumberToCommasKLC(['57'], true, true)}</Text>
                  <Text style={styles.LeaderboardDescription}>Tournaments Played</Text>
                </View>
              </View>
            </View>
          </CardView>
          <View style={styles.RecentActivityContainer}>
            <Text style={[styles.LeaderboardName, styles.MB15]}>
                Recent Tournament Activity
            </Text>
            <CardView style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <Image source={require('./assets/tourney-icon/tourney-icon.png')} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                        The Summit 25 LAC GTD
                    </Text>
                  </View>

                  <View >
                    <Text style={styles.RankText}>
                        12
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
                    <Image source={require('./assets/buy-in/buy-in.png')} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}1.5L
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                      13th May, 2020
                  </Text>
                </View>
              </View>
            </CardView>
            <CardView style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <Image source={require('./assets/tourney-icon/tourney-icon.png')} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                      The Summit 25 LAC GTD
                    </Text>
                  </View>

                  <View >
                    <Text style={styles.RankText}>
                      12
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
                    <Image source={require('./assets/buy-in/buy-in.png')} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}1.5L
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                    13th May, 2020
                  </Text>
                </View>
              </View>
            </CardView>
            <CardView style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <Image source={require('./assets/tourney-icon/tourney-icon.png')} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                      The Summit 25 LAC GTD
                    </Text>
                  </View>

                  <View >
                    <Text style={styles.RankText}>
                      12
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
                    <Image source={require('./assets/buy-in/buy-in.png')} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}1.5L
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                    13th May, 2020
                  </Text>
                </View>
              </View>
            </CardView>
            <CardView style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <Image source={require('./assets/tourney-icon/tourney-icon.png')} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                      The Summit 25 LAC GTD
                    </Text>
                  </View>

                  <View >
                    <Text style={styles.RankText}>
                      12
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
                    <Image source={require('./assets/buy-in/buy-in.png')} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}1.5L
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                    13th May, 2020
                  </Text>
                </View>
              </View>
            </CardView>
            <CardView style={styles.RecentActivityCardContainer}>
              <View>
                <View style={styles.RecentActivityCardTop}>
                  <View style={styles.RecentActivityInnerView}>
                    <Image source={require('./assets/tourney-icon/tourney-icon.png')} style={styles.TorneyImage} />
                    <Text style={styles.RecentActivityText}>
                      The Summit 25 LAC GTD
                    </Text>
                  </View>

                  <View >
                    <Text style={styles.RankText}>
                      12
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
                    <Image source={require('./assets/buy-in/buy-in.png')} style={styles.PrizeImage} />
                    <Text style={styles.RecentActivityText}>
                      {'\u20B9'}1.5L
                    </Text>
                  </View>
                  <Text style={styles.RecentActivityText}>
                    13th May, 2020
                  </Text>
                </View>
              </View>
            </CardView>
          </View>
        </ScrollView>
      </View>

    )
  }, [])

  const UserInfo = renderItem

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <View style={styles.ModalContainer}>
        <Header
          leftComponent={getLeftComponent()}
          centerComponent={getCenterComponent()}
          containerStyle={styles.HeaderContainer}
        />
        <UserInfo />
      </View>
    </SafeAreaView>
  )
},
)
