import React from 'react'
import { View } from 'react-native'

import { CardView, CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { Logger } from '@services'

import { styles } from './lobby-ofc-list-item.styles'
import Presets from './lobby-ofc-list-item.presets'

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
        <CardView isTouchable={true} onPress={() => Logger.warn('on Ofc Tap')}>
          <View style={styles.ContentContainer}>
            <View style={styles.Content}>
              <CustomImage
                style={styles.ContentIcon}
                source={images['image_cash_games_blinds_icon']}
              />
              <CustomText style={styles.ContentValue}>
                {item && item.points}
              </CustomText>
              <CustomText style={styles.ContentText}>Points</CustomText>
            </View>
            <View style={styles.Content}>
              <CustomImage style={styles.ContentIcon} source={images['image_cash_games_players_icon']} />
              <CustomText style={styles.ContentValue}>{item && item.playersCount}/{item && item.maxPlayer}</CustomText>
              <CustomText style={styles.ContentText}>Playing</CustomText>
            </View>
            <View style={styles.BottomContent}>
              <CustomImage style={styles.ContentIcon} source={images['image_cash_games_buy_in_icon']} />
              <CustomText style={styles.ContentValue}>{item && item.buyIn}K</CustomText>
              <CustomText style={styles.ContentText}>Buy-in</CustomText>
            </View>
          </View>
        </CardView>
      </CardView>
      <View style={[styles.GameTypeBadge, Presets[item.gameId]]}>
        <CustomText style={styles.GameTypeBadgeText}>{item && item.gameId.toUpperCase()}</CustomText>
      </View>
    </View>
  )
}
