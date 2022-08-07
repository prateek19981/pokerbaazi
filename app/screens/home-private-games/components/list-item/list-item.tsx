import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { GameVariants } from '@constants'

import Presets from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.presets'
import { ListItemProps } from './list-item.props'
import { makeStyles } from './list-item.style'
import { useTheme } from '@theme'

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, isTouchable = false, isPlaceholder, sharePrivateTable, modalShow, isShareableContent = true } = props
  const { id = 0, gameId = 0, bigBlind = 1, smallBlind = 1, playersCount = 0, minBuyIn = 0 } = item

  const getContentValue = (item) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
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
                    <CustomTouchableOpacity onPress={() => modalShow(id)} style={styles.DeleteIconContainer} hitSlop={{ left: 10, right: 10 }}>
                      <CustomImage source={images['image_red_delete']} style={styles.DeleteIcon} />
                    </CustomTouchableOpacity>
                  </View>}
                <View style={styles.Content} >
                  <View style={styles.TopContent}>
                    <View style={styles.ContentIconContainer}>
                      <CustomImage
                        style={styles.ContentIcon}
                        source={images['image_cash_games_blinds_icon']}
                      />
                    </View>
                    <Text style={styles.ContentValue}>
                      {getContentValue(item)}
                    </Text>
                    <Text style={styles.ContentText}>Blinds</Text>
                  </View>
                  {isShareableContent &&
                    <View style={styles.MiddleContent}>
                      <View style={styles.ContentIconContainer}>
                        <CustomImage
                          style={styles.ContentIcon}
                          source={images['image_cash_games_players_icon']}
                        />
                      </View>
                      <Text style={styles.ContentValue}>
                        {item && playersCount}
                      </Text>
                      <Text style={styles.ContentText}>Playing</Text>
                    </View>}
                  <View style={styles.BottomContent}>
                    <View style={styles.ContentIconContainer}>
                      <CustomImage
                        style={styles.ContentIcon}
                        source={images['image_cash_games_buy_in_icon']}
                      />
                    </View>
                    <Text
                      style={styles.ContentValue}>{item && convertNumberToCommasKLC(minBuyIn, true, false, false)}</Text>
                    <Text style={styles.ContentText}>{translate(`privateTable.minBuyIn`)}</Text>
                  </View>
                </View>
              </View>
              {
                isShareableContent &&
                <CustomTouchableOpacity onPress={() => sharePrivateTable(item)} style={styles.InviteView} >
                  <Text style={styles.InviteText} >{translate(`privateTable.inviteFriendsToPT`)}</Text>
                  <CustomImage source={images['image_share']} style={styles.shareIcon} />
                </CustomTouchableOpacity>
              }
            </View>
          </>
        )}
      </CardView>
      {!isPlaceholder && (
        <View style={[styles.GameTypeBadge, Presets[gameId]]}>
          <Text style={styles.GameTypeBadgeText}>{GameVariants[gameId]}</Text>
        </View>
      )}
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
