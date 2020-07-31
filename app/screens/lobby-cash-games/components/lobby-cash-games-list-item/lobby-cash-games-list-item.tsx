import React, { memo } from 'react'
import { Image, Text, View } from 'react-native'
// import { observer } from 'mobx-react-lite'
import { lobbyCashGamesListItemStyles as styles } from './lobby-cash-games-list-item.styles'
import Presets from './lobby-cash-games-list-item.presets'
import { LobbyCashGamesListItemProps } from './lobby-cash-games-list-item.props'
import CardView from 'react-native-cardview'
import { TouchableCard } from '../../components/touchable-card/touchable-card'
import { convertNumberToCommasKLC } from '../../utils/klc-converter'
import { getGameVariant } from '../../models/lobby-cash-games-item/lobby-cash-games-item'

const ListItem: React.FunctionComponent<LobbyCashGamesListItemProps> = props => {
  const { item, onTap } = props
  // const badgeColor = (item && item.gameId && Presets[item.gameId]) || {
  //   backgroundColor: '#FFFFFF',
  // }

  return (
    <View
      style={styles.Wrapper}
    >
      <CardView
        style={{ marginHorizontal: 16, marginVertical: 12 }}
        cornerOverlap={true}
        cornerRadius={8}
        cardElevation={20}
        cardMaxElevation={20}
      >
        <TouchableCard
          onCardPress={() => {
            onTap(item)
          }}
          style={styles.ContentContainerCard}
        >
          <View style={styles.ContentContainer}>
            <View style={[styles.Content, { width: 100 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-blinds-icon.png')}
              />
              <Text style={styles.ContentValue}>
                {item && convertNumberToCommasKLC(item.smallBlind, true, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false)}
              </Text>
              <Text style={styles.ContentText}>Blinds</Text>
            </View>
            <View style={[styles.Content, { width: 60 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-players-icon.png')}
              />
              <Text style={styles.ContentValue}>
                {item && item.playersCount}
                {item && item.playersCount > 0 && '+'}
              </Text>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={[styles.Content, { width: 80 }]}>
              <Image
                style={styles.ContentIcon}
                source={require('./assets/cash-games-buy-in-icon.png')}
              />
              <Text
                style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, false)}</Text>
              <Text style={styles.ContentText}>Min Buy-in</Text>
            </View>
          </View>
        </TouchableCard>
      </CardView>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <Text style={styles.GameTypeBadgeText}>{item && getGameVariant(item.gameId).toUpperCase()}</Text>
      </View>
    </View>
  )
}

// export const LobbyCashGamesListItem = observer(ListItem)
export const LobbyCashGamesListItem = memo(ListItem)
