import * as React from "react"
import { Image, Text, View } from 'react-native'
import { lobbyOfcListItemStyles as styles } from "./lobby-ofc-list-item.styles"
import Presets from './lobby-ofc-list-item.presets'
import CardView from 'react-native-cardview'
import { CardContainer } from '../../../../components'

const blindsIcon = require('./assets/cash-games-blinds-icon.png')
const playersIcon = require('./assets/cash-games-players-icon.png')
const buyInIcon = require('./assets/cash-games-buy-in-icon.png')

export interface LobbyOfcListItemProps {
  item?: any
}

export const LobbyOfcListItem: React.FunctionComponent<LobbyOfcListItemProps> = props => {
  const { item } = props

  return (
    <View style={styles.Wrapper}>
      <CardView
        style={styles.CardView}
        cornerOverlap={true}
        cornerRadius={8}
        cardElevation={20}
        cardMaxElevation={20}
      >
        <CardContainer
          onCardPress={() => console.warn("on Ofc Tap")}
          style={styles.CardContainer}
        >
          <View style={styles.ContentContainer}>
            <View style={styles.Content}>
              <Image
                style={styles.ContentIcon}
                source={blindsIcon}
              />
              <Text style={styles.ContentValue}>
                {item && item.points}
              </Text>
              <Text style={styles.ContentText}>Points</Text>
            </View>
            <View style={styles.Content}>
              <Image
                style={styles.ContentIcon}
                source={playersIcon}
              />
              <Text style={styles.ContentValue}>
                {item && item.playersCount}/{item && item.maxPlayer}
              </Text>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={styles.BottomContent}>
              <Image
                style={styles.ContentIcon}
                source={buyInIcon}
              />
              <Text style={styles.ContentValue}>{item && item.buyIn}K</Text>
              <Text style={styles.ContentText}>Buy-in</Text>
            </View>
          </View>
        </CardContainer>
      </CardView>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <Text style={styles.GameTypeBadgeText}>{item && item.gameId.toUpperCase()}</Text>
      </View>
    </View>
  )
}
