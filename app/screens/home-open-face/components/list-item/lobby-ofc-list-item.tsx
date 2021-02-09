import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './lobby-ofc-list-item.styles'
import Presets from './lobby-ofc-list-item.presets'
import { CardView } from '../../../../components'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { images } from '@utils'

const blindsIcon = images['image_cash_games_blinds_icon']
const playersIcon = images['image_cash_games_players_icon']
const buyInIcon = images['image_cash_games_buy_in_icon']

export interface LobbyOfcListItemProps {
  item?: any
}

export const LobbyOfcListItem: React.FunctionComponent<LobbyOfcListItemProps> = (props) => {
  const { item } = props

  return (
    <View style={styles.Container}>
      <CardView
        style={styles.CardView}
      >
        <CardView isTouchable={true} onPress={() => console.warn('on Ofc Tap')}>
          <View style={styles.ContentContainer}>
            <View style={styles.Content}>
              <CustomImage
                style={styles.ContentIcon}
                source={blindsIcon}
              />
              <Text style={styles.ContentValue}>
                {item && item.points}
              </Text>
              <Text style={styles.ContentText}>Points</Text>
            </View>
            <View style={styles.Content}>
              <CustomImage
                style={styles.ContentIcon}
                source={playersIcon}
              />
              <Text style={styles.ContentValue}>
                {item && item.playersCount}/{item && item.maxPlayer}
              </Text>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={styles.BottomContent}>
              <CustomImage
                style={styles.ContentIcon}
                source={buyInIcon}
              />
              <Text style={styles.ContentValue}>{item && item.buyIn}K</Text>
              <Text style={styles.ContentText}>Buy-in</Text>
            </View>
          </View>
        </CardView>
      </CardView>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <Text style={styles.GameTypeBadgeText}>{item && item.gameId.toUpperCase()}</Text>
      </View>
    </View>
  )
}
