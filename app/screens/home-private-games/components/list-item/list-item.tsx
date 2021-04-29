import React, { memo } from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import { CardView, CustomImage } from '@components'
import { styles } from './list-item.style'
import Presets from '../../../home-cash-games/components/game-list-item/game-list-item.presets'
import { ListItemProps } from './list-item.props'
import { convertNumberToCommasKLC, images } from '@utils'
import { CashGameVariants } from '../../../../models/constants'
import { translate } from '@translate'

const blindsIcon = images['image_cash_games_blinds_icon']
const playersIcon = images['image_cash_games_players_icon']
const buyInIcon = images['image_cash_games_buy_in_icon']
const shareIcon = images['image_share']
const timerIcon = images['image_timer_left']
const deleteIcon = images['image_red_delete']

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, isTouchable = false, isPlaceholder, sharePrivateTable, modalShow, isShareableContent = true } = props
  const {
    id = 0,
    gameId = 0,
    coinType = 0,
    bigBlind = 1,
    smallBlind = 1,
    playersCount = 0,
    minBuyIn = 0,
    gameTitle,
  } = item

  const getContentValue = (item) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false)}`)
    } else {
      return 0
    }
  }

  return (
    <View style={styles.Container}>
      <CardView
        isTouchable={isTouchable}
        shadowRatio={0.1}
        onPress={() => onPress(item)}
        style={[styles.CardView, styles.HiddenContent]}
      >
        {!isPlaceholder && (
          <>
            <View style={styles.ContentContainer}>
              <View style={styles.ContentWrapper} >
                {isShareableContent &&
                  <View style={styles.TimerWrapper} >
                    {/* <View style={styles.TimerView}> */}
                    {/* <CustomImage source={timerIcon} style={styles.TimerIcon} /> */}
                    {/* <Text style={styles.TimerText} >6 hrs 30m left</Text> */}
                    {/* </View> */}
                    <TouchableOpacity activeOpacity={0.5} onPress={() => modalShow(id)} style={styles.DeleteIconContainer} hitSlop={{ left: 10, right: 10 }}>
                      <CustomImage source={deleteIcon} style={styles.DeleteIcon} />
                    </TouchableOpacity>
                  </View>}
                <View style={styles.Content} >
                  <View style={styles.TopContent}>
                    <CustomImage
                      style={styles.ContentIcon}
                      source={blindsIcon}
                    />
                    <Text style={styles.ContentValue}>
                      {getContentValue(item)}
                    </Text>
                    <Text style={styles.ContentText}>Blinds</Text>
                  </View>
                  {isShareableContent &&
                    <View style={styles.MiddleContent}>
                      <CustomImage
                        style={styles.ContentIcon}
                        source={playersIcon}
                      />
                      <Text style={styles.ContentValue}>
                        {item && playersCount}
                      </Text>
                      <Text style={styles.ContentText}>Playing</Text>
                    </View>}
                  <View style={styles.BottomContent}>
                    <CustomImage
                      style={styles.ContentIcon}
                      source={buyInIcon}
                    />
                    <Text
                      style={styles.ContentValue}>{item && convertNumberToCommasKLC(minBuyIn, true, false, false)}</Text>
                    <Text style={styles.ContentText}>{translate(`privateTable.minBuyIn`)}</Text>
                  </View>
                </View>
              </View>
              {isShareableContent &&
                <TouchableOpacity activeOpacity={0.5} onPress={() => sharePrivateTable(item)} style={styles.InviteView} >
                  <Text style={styles.InviteText} >{translate(`privateTable.inviteFriendsToPT`)}</Text>
                  <CustomImage source={shareIcon} style={styles.shareIcon} />
                </TouchableOpacity>}
            </View>
          </>
        )}
      </CardView>
      {!isPlaceholder && (
        <View style={[styles.GameTypeBadge, Presets[gameId]]}>
          <Text style={styles.GameTypeBadgeText}>{CashGameVariants[gameId]}</Text>
        </View>
      )}
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
