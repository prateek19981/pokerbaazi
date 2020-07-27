import * as React from "react"
import { Animated, FlatList, GestureResponderEvent, Image, Text, TouchableOpacity, View } from 'react-native'
import { useObserver } from "mobx-react-lite"
import { useStores } from "../../models/root-store"
import { lobbyOfcListItemStyles as styles } from "./lobby-ofc-list-item.styles"
import Presets from './lobby-ofc-list-item.presets'
import CardView from 'react-native-cardview'
import { TouchableCard } from '../../components/touchable-card/touchable-card'
// import { LobbyCashGamesItemInterface } from '../../models/lobby-cash-games-item'
export interface LobbyOfcListItemProps {
  /**
   * Current card index
   */
  item?: any
}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const LobbyOfcListItem: React.FunctionComponent<LobbyOfcListItemProps> = props => {
  // const { someStore } = useStores()
  const { item } = props
  const onTap = () => {
    // console.log("on Ofc Tap")
  }
  return useObserver(() => (
    <View style={styles.Wrapper}>
      <CardView
        style={{ marginHorizontal: 16, marginVertical: 12 }}
        cornerOverlap={true}
        cornerRadius={8}
        cardElevation={20}
        cardMaxElevation={20}
      >
        <TouchableCard
          onCardPress={() => {
            onTap()
          }}
          style={{ borderRadius: 8}}
        >
          <View style={styles.ContentContainer}>
            <View style={[styles.Content, { width: 100 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-blinds-icon.png')}
              />
              <Text style={styles.ContentValue}>
                {item && item.points}
              </Text>
              <Text style={styles.ContentText}>Points</Text>
            </View>
            <View style={[styles.Content, { width: 100 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-players-icon.png')}
              />
              <Text style={styles.ContentValue}>
                {item && item.playersCount}/{item && item.maxPlayer}
              </Text>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={[styles.Content, { width: 60 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-buy-in-icon.png')}
              />
              <Text style={styles.ContentValue}>{item && item.buyIn}K</Text>
              <Text style={styles.ContentText}>Buy-in</Text>
            </View>
          </View>
        </TouchableCard>
      </CardView>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <Text style={styles.GameTypeBadgeText}>{item && item.gameId.toUpperCase()}</Text>
      </View>
    </View>
  ))
}
