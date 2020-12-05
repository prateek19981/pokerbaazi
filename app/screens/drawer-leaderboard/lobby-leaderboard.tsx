import React, { useRef, useEffect, useMemo, useCallback, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  ScrollView,
  StatusBar,
  FlatList,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { styles } from './lobby-leaderboard.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { convertNumberToCommasKLC, Device } from '@utils'

// import { AllOffersList, MYOffersList } from './offer-components'
import { NavigationContainer, useFocusEffect, useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors, fonts } from '../../../app/theme'
import { BetterInput, LoadProgress, Placeholder, ScreenHeader, CardView } from '@components'
// import Svg, { Defs, Rect, LinearGradient, Stop, Ellipse } from 'react-native-svg'
import { useStores } from '@models'
import { types, getSnapshot } from 'mobx-state-tree'
import { Details, Entries } from '../home-tourney-details/components'
import { observer } from 'mobx-react-lite'
import LeaderBoardOne from './assets/winner-one-icon.svg'
import LeaderBoardTwo from './assets/winner-two-icon.svg'
import LeaderBoardThree from './assets/winner-three-icon.svg'
import { LeaderBoardGameType } from '../../models/leaderboard/constant'

const Tab = createMaterialTopTabNavigator()

const prizeIcon = require('./assets/buyIn-icon.png')

export interface TournamentLeaderboardProps {
}

export const TournamentLeaderboard: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()

  const { fetchHeader, leaderboardHeader, leaderboarduserlist, fetchLeaderBoardUserLists } = rootStore.LeaderBoardStore

  const headerList = leaderboardHeader.map((item, i) => {
    if (i === 0) {
      return {
        ...item,
        active: true,
      }
    } else
      return {
        ...item,
        active: false,
      }

  })
  const [header, setHeader] = useState(headerList)

  useEffect(() => {
    fetchHeader('leaderboard', LeaderBoardGameType.Tournament)
    fetchLeaderBoardUserLists('leaderboard', LeaderBoardGameType.Tournament, '1')

  }, [])

  const keyboardHandler = () => {
    Keyboard.dismiss()
  }

  const renderItem = useCallback(item => {
    return (
      <TouchableOpacity style={styles.ItemContainer} onPress={() => navigation.navigate('LeaderboardUserModal')}>
        {item.userName === 'MoneyMaker6' ? (
          <View style={styles.MRB12}>
            <Svg height={60} width={Device.screenWidth - 40}>
              <Defs>
                <LinearGradient id='grad' x1='0' y1='0' x2='1' y2='0'>
                  <Stop offset='0' stopColor={colors.palette.blue01} stopOpacity='1' />
                  <Stop offset='1' stopColor={colors.palette.cyan37} stopOpacity='1' />
                </LinearGradient>
              </Defs>
              <Rect rx={6} ry={6} x='0' y='0' width='100%' height='60' fill='url(#grad)' />
            </Svg>
            <View style={styles.LinearGradientContainer}>
              <View style={styles.LinearGradientContentContainer}>
                <View style={styles.FistItemRowContent}>
                  <Text style={styles.LinearGradientText}>{item.rank}</Text>
                </View>
                <View style={styles.SecondItemRowContent}>
                  <Text style={styles.LinearGradientText}>{item.userName || `${'User'} ${item.rank}`} </Text>
                </View>
                <View style={styles.ThirdItemRowContent}>
                  <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(4340, false, true)}</Text>
                </View>
                <View style={styles.FourthItemRowContent}>
                  <Image source={prizeIcon} style={styles.PrizeIcon} />
                  <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(item.prize, true, true)}</Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <CardView style={styles.CardContainer}>
            <View style={styles.FistItemRowContent}>
              <Text style={styles.TextParagraph}>{item.rank}</Text>
            </View>
            <View style={styles.SecondItemRowContent}>
              <Text style={styles.TextPrimary}>{item.userName || `${'User'} ${item.rank}`} </Text>
            </View>
            <View style={styles.ThirdItemRowContent}>

              <Text style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(4340, false, true)}</Text>
            </View>
            <View style={styles.FourthItemRowContent}>
              <Image source={prizeIcon} style={styles.PrizeIcon} />
              <Text style={styles.TextPrimaryLevel}>{'\u20B9'}{convertNumberToCommasKLC(item.prize, true, true)}</Text>
            </View>
          </CardView>
        )}
      </TouchableOpacity>
    )
  }, [])

  return (
    <View style={styles.Container}>

      <ScreenHeader title={'Leaderboards'} />

      <View>
        <ScrollView
          horizontal={true}
          overScrollMode={'always'}
          showsHorizontalScrollIndicator={false}
        >
          {header ? header.map((item, i) => {
            return (
              <TouchableOpacity onPress={() => {
                const result = header.map((item, index) => {
                  if (index === i) {
                    return {
                      ...item, active: true,
                    }
                  } else {
                    return { ...item, active: false }
                  }
                })
                setHeader(result)
                fetchLeaderBoardUserLists('leaderboard', LeaderBoardGameType.Tournament, `${item.id}`)
              }} key={i} style={item.active ? styles.ActiveTournamentFilterView : styles.TournamentFilterView}>
                <Text style={item.active ? styles.ActiveTournamentFilterText : styles.TournamentFilterText}>{item.name}</Text>
              </TouchableOpacity>
            )

          }) : null}
        </ScrollView>
      </View>
      <View style={styles.WinnerTopContainer}>
        <View style={styles.TopWinnerView}>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName}>Bluffinduc33</Text>
            <View style={styles.BadgeView}>
              <LeaderBoardTwo style={styles.Badge} />
              <Text style={styles.PrizeText}>{'\u20B9'} 1.25L </Text>
              <Text style={styles.Points}>6,850</Text>
              <Text style={styles.PointsText}>Points </Text>
            </View>
          </View>
          <View style={styles.BadgeTopWinner}>
            <Text style={styles.WinnerName}>Baazigar21</Text>
            <View style={styles.BadgeView}>
              <LeaderBoardOne style={styles.Badge} />
              <Text style={styles.PrizeText}>{'\u20B9'}1.5L </Text>
              <Text style={styles.Points}>7,560</Text>
              <Text style={styles.PointsText}>Points </Text>
            </View>

          </View>
          <View style={styles.BadgeInnerView}>
            <Text style={styles.WinnerName}>QueensBoulevard</Text>
            <View style={styles.BadgeView}>
              <LeaderBoardThree style={styles.Badge} />
              <Text style={styles.PrizeText}>{'\u20B9'}1L </Text>
              <Text style={styles.Points}>5,600</Text>
              <Text style={styles.PointsText}>Points</Text>
            </View>
          </View>
        </View>

      </View>

      <View style={{ flex: 1 }}>
        <View style={styles.HeaderContentContainer}>
          <View style={styles.RankContainer}>
            <Text style={styles.TextCaption}>Rank</Text>
          </View>
          <View style={styles.RankContainer}>
            <Text style={styles.TextCaption}>Player</Text>
          </View>
          <View style={styles.RankContainer}>
            <Text style={styles.TextCaption}>Points</Text>
          </View>
          <View style={styles.RankContainer}>
            <Text style={styles.TextCaption}>Prize</Text>
          </View>
        </View>
        <FlatList
          data={leaderboarduserlist.slice()}
          // ListHeaderComponent={renderHeader}
          renderItem={({ item }) => renderItem(item)}
          keyExtractor={item => String(item.rank * Math.random())}
          contentContainerStyle={styles.FlatListContentContainer}
          ListEmptyComponent={
            <View style={styles.EmptyList}>
              <Text style={styles.TextPrimaryBlack}>There is no entries</Text>
            </View>
          }
        />
      </View>
    </View>
  )
})
