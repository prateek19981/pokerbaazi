import React, { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from "../../models"
import { colors, fonts, Icon } from '@theme'
import { styles } from '../lobby-winners/lobby-winners.styles'
import { CardView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { NavigationActions } from 'react-navigation'
import { URL } from '../static-screen-urls'
import TotalPrize from './assets/prize/total-prize.svg'

// import navigate = NavigationActions.navigate

export interface LobbyWinners {}

export const LobbyWinners: React.FunctionComponent<LobbyWinners> = () => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const authDetails = store.AuthDetails
  // Pull in navigation via hook

  const [item, setItem] = useState([1, 2, 3, 4, 5])

  const navigation = useNavigation()

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Winners'}
        // leftComponent={null}
        showUserAvatar={true}
        avatarImage={authDetails.avatarImage}
      />
      <View style={styles.FF}>
        <Text style={styles.HeadingText}>
          Last 30 Days Winners
        </Text>
        <CardView style={styles.Margin}>
          <View>
            <View style={styles.TourneyDetailContainer}>
              <Text style={styles.TourneyName}>The Summit 50 LAC GTD</Text>
              <Text style={styles.TourneyDate}>13th May</Text>
            </View>

            <View style={styles.BreakLine} />
            <View style={styles.TourneyAmountContainer}>
              <Image source={require('./assets/prize/total-prize.png')}/>
              <Text style={styles.TourneyAmount}>52 lac</Text>
            </View>
            <ScrollView horizontal={true}
              style={styles.InnerCardContainer}
              showsHorizontalScrollIndicator={false}>
              {item.map((item, i) => {
                return (
                  <CardView key={i}
                    style={styles.InnerCard}
                    isTouchable={true}
                    onPress={() => {
                      navigation.navigate('LobbyWinnersModal')
                    }}>
                    <View style={styles.PH}>
                      <Text style={styles.Rank}>
                          Rank #1
                      </Text>
                      <Text style={styles.UserName}>
                          QueensBoulevard
                      </Text>
                      <Image
                        source={require('../../theme/icons/player-icon.svg')}
                        style={styles.Avatar} />
                    </View>

                    <View style={styles.InnerCardBottom}>
                      <Text style={styles.WinningAmount}>
                          Won ₹12.56 LAC
                      </Text>
                    </View>

                  </CardView>
                )
              },
              )}
            </ScrollView>
          </View>

        </CardView>

      </View>
    </View>
  )
}
