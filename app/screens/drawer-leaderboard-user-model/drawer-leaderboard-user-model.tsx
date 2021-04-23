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
  ScrollView,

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
import Medal from '../drawer-my-career/assets/medal.svg'
import Trophy from '../drawer-my-career/assets/trophy.svg'
import Cup from '../drawer-my-career/assets/cup.svg'

const totalWinning = images['image_total_winnings']

export interface DrawerLeaderboardUserProps {
  route: {
    params: {
      gameType?: string,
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
  const { gameType = '' } = props.route.params || {}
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

  const statInfo = [
    [
      { value: dataName.points, title: 'Points', svg: TotalPoints },
      { value: dataName.prize ? dataName.prize.split(' ')[0] : "0", title: 'Prize', svg: Prize, isAmount: true }
    ],
    gameType !== 'cash' && (
      [
        { value: dataName.totalWinnings, title: 'Total Winnings', img: totalWinning, isAmount: true },
        { value: dataName.tournamentsWon, title: 'Tournaments Won', svg: TournamentsWon }
      ]
    ),
    gameType !== 'cash' && (
      [
        { value: dataName.tournamentsCashed, title: 'Tournaments Cashed', svg: TournamentCashedAmount },
        { value: dataName.tournamentsPlayed, title: 'Tournaments Played', svg: TournamentsPlayed }
      ]
    )
  ]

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

        <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={gameType !== 'cash'}>
          <CardView style={styles.InfoDataContainer}>
            {statInfo.map((row, rowIndex) => {
              if (!row) return null
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
                    const Path = item.svg ? item.svg : item.img
                    return (
                      <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                        {item.svg ? <Path height={30} width={30} /> : <CustomImage style={styles.StatusIcon} source={Path}/>}
                        <Text style={styles.InfoValueText}>{item.isAmount ? '\u20B9' : ''} {convertNumberToCommasKLC(item.value, false, true)}</Text>
                        <Text style={styles.InfoTitleText}>{item.title}</Text>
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
