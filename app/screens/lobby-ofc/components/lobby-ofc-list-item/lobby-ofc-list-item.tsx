import * as React from "react"
import { Image, Text, View } from 'react-native'
import { Card } from 'react-native-paper'
import { lobbyOfcListItemStyles as styles } from "./lobby-ofc-list-item.styles"
import Presets from './lobby-ofc-list-item.presets'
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
      <View
        style={styles.CardView}
        // focusable={false}
        // accessibilityValue={null}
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
      </View>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <Text style={styles.GameTypeBadgeText}>{item && item.gameId.toUpperCase()}</Text>
      </View>
    </View>
  )
}
