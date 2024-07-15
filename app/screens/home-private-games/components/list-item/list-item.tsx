import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { GameVariantColorPresets, GameVariants } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './list-item.styles'

interface ListItemProps {
  onPress: (item: CashGameTableType) => void
  item: CashGameTableType
  isLoading?: boolean
  index?: number
  sharePrivateTable: (item: any) => void
  isShareableContent?: boolean
  modalShow: (id: any) => void
}

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, sharePrivateTable, modalShow, isShareableContent = true } = props
  const { id = 0, gameId = 0, bigBlind = 1, smallBlind = 1, playersCount = 0, minBuyIn = 0 } = item

  const getContentValue = (item: CashGameTableType) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
    } else {
      return 0
    }
  }

  const onCardPress = () => {
    onPress && onPress(item)
  }

  return (
    <CustomTouchableOpacity onPress={onCardPress}>
      <CustomShadowedView style={styles.CardView}>
        <View style={styles.ContentContainer}>
          <View style={styles.ContentWrapper} >
            {isShareableContent &&
              <View style={styles.TimerWrapper} >
                <CustomTouchableOpacity onPress={() => modalShow(id)} style={styles.DeleteIconContainer} hitSlop={{ left: 10, right: 10 }}>
                  <CustomImage source={images['image_red_delete']} style={styles.DeleteIcon} />
                </CustomTouchableOpacity>
              </View>
            }
            <View style={styles.Content} >
              <View style={styles.TopContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage style={styles.ContentIcon} source={images.image_games_chip} />
                </View>
                <CustomText style={styles.ContentValue}>{getContentValue(item)}</CustomText>
                <CustomText style={styles.ContentText}>Blinds</CustomText>
              </View>
              {isShareableContent &&
                <View style={styles.MiddleContent}>
                  <View style={styles.ContentIconContainer}>
                    <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_players} />
                  </View>
                  <CustomText style={styles.ContentValue}>{item && playersCount}</CustomText>
                  <CustomText style={styles.ContentText}>Playing</CustomText>
                </View>}
              <View style={styles.BottomContent}>
                <View style={styles.ContentIconContainer}>
                  <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_entry} />
                </View>
                <CustomText style={styles.ContentValue}>
                  {item && convertNumberToCommasKLC(minBuyIn, true, false, false)}
                </CustomText>
                <CustomText style={styles.ContentText}>{translate(`privateTable.minBuyIn`)}</CustomText>
              </View>
            </View>
          </View>
          {
            isShareableContent &&
            <CustomTouchableOpacity onPress={() => sharePrivateTable(item)} style={styles.InviteView} >
              <CustomText style={styles.InviteText} >{translate(`privateTable.inviteFriendsToPT`)}</CustomText>
              <CustomImage source={images['image_share']} style={styles.shareIcon} />
            </CustomTouchableOpacity>
          }
        </View>
        <View style={[styles.GameTypeBadge, GameVariantColorPresets[gameId]]}>
          <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId]}</CustomText>
        </View>
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )
}

export const ListItem = memo(ListItemComponent)
