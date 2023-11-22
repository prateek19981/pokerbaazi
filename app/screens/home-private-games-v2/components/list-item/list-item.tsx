import React, { memo, useMemo, useRef } from 'react'
import { Share, View } from 'react-native'

import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomLottieView,
  CustomPressable,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
} from '@components'
import { convertNumberToCommasKLC, Device, generateBranchObjectLink, images, REDIRECTION_TYPE } from '@utils'
import { translate } from '@translate'
import { GAME_ID, GameVariantColorPresets, GameVariants } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './list-item.styles'
import newTag from '../../assets/new-tag.json'
import { ErrorHandler } from '@services'
import { FadeInLeft } from 'react-native-reanimated'

export interface HomeCashGamesItemInterface {
  id?: number,
  miniGameTypeId?: number,
  coinTypeId?: number,
  bigBlind?: number,
  smallBlind?: number,
  joinedUserCount?: number,
  minBuyIn?: number,
  gameTitle? : string,
  inviteCode?: string,
  configId?: number,
  antiBankingTime?: number,
  disable?: boolean,
  evChopFeePercentage?: number,
  gameType?: string,
  gameVarient?: string,
  isAnonymous?: boolean,
  isEvChopAllowed?: boolean,
  isRabbitRunAllowed?: boolean,
  isRit?: boolean,
  isStraddle?: boolean,
  lobbyId?: boolean,
  maxBuyIn?: number,
  roomName?: string,
  serverAddress?: string,
  sitoutTime?: number,
  tableId?: number,
  tableSize?: number,
  hostUserName?: string,
  expiryTime?: number
  isHosted?: boolean
}

export interface ListItemProps {
  onPress?: (item: object) => void
  item?: HomeCashGamesItemInterface
  isLoading?: boolean
  index?: number
  sharePrivateTable?: (item: any) => void,
  isShareableContent?: boolean,
  modalShow: (id: any) => void,
  bottomStrip?: boolean,
  onDuplicate?: () => void,
  disabled?: boolean
}

interface BottomStripProps {
  isShareableContent: boolean
  onDuplicate: () => void
  sharePrivateTable: (item: any) => void
  item: HomeCashGamesItemInterface
}

const BottomStrip = (props: BottomStripProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isShareableContent, onDuplicate, sharePrivateTable, item } = props
  const { isHosted = false, hostUserName = '', inviteCode = '' } = item || {}

  const privateTableShareTitle = translate(`accountApi.privateTableShareTitle`)
  const privateTableShareMessage = translate(`accountApi.privateTableShareMessage`).replace('__PRIVATE_TABLE_CODE__', inviteCode)
  const privateTableLinkTitle = translate(`accountApi.privateTableLinkTitle`)
  const privateTableLinkDescription = translate(`accountApi.privateTableLinkDescription`).replace('__PRIVATE_TABLE_CODE__', inviteCode)
  const privateTableShareCustomMetadata = {
    "redirection_type": REDIRECTION_TYPE.SCREEN,
    "redirection_url": 'HomePrivateGamesJoinTableModal',
    "invite_code": String(inviteCode),
  }

  const onShare = useRef(async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(privateTableLinkTitle, privateTableLinkDescription, privateTableShareCustomMetadata, translate(`accountApi.branchSharePrivateTableFeature`), translate(`accountApi.branchSharePrivateTableGenericChannel`), translate(`accountApi.branchSharePrivateTableCampaign`), translate(`accountApi.branchSharePrivateTableDesktopUrl`))
      await Share.share({
        message: privateTableShareMessage.replace('__LINK__', branchObjectLink.url),
        title: privateTableShareTitle
      })
    } catch (error) {
      ErrorHandler.log(`On share table :${JSON.stringify({ error })}`)
    }
  }).current

  return (
    <View style={styles.BottomStrip}>
      {isHosted
        ? (
          <CustomTouchableOpacity style={styles.Duplicate} onPress={onDuplicate}>
            <CustomFastText style={styles.DuplicateTable}>Duplicate Table</CustomFastText>
            <Icon name={'duplicate'} size={18} color={colors.filterCrossColor} style={styles.IconBorder} />
          </CustomTouchableOpacity>
          )
        : (
          <View style={styles.Duplicate}>
            <CustomFastText style={styles.DuplicateTable}>Hosted By: {hostUserName || 'Anonymous'}</CustomFastText>
          </View>
          )
      }
      {isShareableContent
        ? (
          <CustomTouchableOpacity onPress={() => sharePrivateTable ? sharePrivateTable(item) : onShare()} style={styles.InviteView} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} >
            <CustomFastText style={styles.InviteCode} numberOfLines={1} >Code: {inviteCode}</CustomFastText>
            <Icon name={'icon-share'} size={18} color={colors.filterCrossColor} style={styles.IconBorder} />
          </CustomTouchableOpacity>
          )
        : null
      }
    </View>
  )
}

const Container = Device.isIOS ? CustomPressable : CustomTouchableOpacity

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, onPress, sharePrivateTable, modalShow, isShareableContent = true, bottomStrip = true, onDuplicate, disabled = false } = props
  const { id = 0, miniGameTypeId = 0, bigBlind = 1, smallBlind = 1, joinedUserCount = 0, minBuyIn = 0, configId = 0, isHosted: deleteEnabled } = item

  const getContentValue = (item: HomeCashGamesItemInterface) => {
    if (item) {
      return (`${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(bigBlind, true, false, false, false)}`)
    } else {
      return 0
    }
  }

  const onCardPress = useRef(() => {
    onPress && onPress(item)
  }).current

  const BottomStripComponent = useMemo(() => {
    if (!bottomStrip) return null

    return <BottomStrip isShareableContent={isShareableContent} onDuplicate={onDuplicate} sharePrivateTable={sharePrivateTable} item={item} />
  }, [bottomStrip, item, isShareableContent])

  return (
    <View style={styles.Container}>
      <CustomShadowedView>
        <Container
          onPress={onCardPress}
          style={styles.CardView}
          animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
          useRn={false}
          entering={FadeInLeft.springify()}
          disabled={disabled}
        >
          <View style={styles.ContentContainer}>
            <View style={[styles.ContentWrapper, !deleteEnabled && styles.paddingTop]} >
              {deleteEnabled &&
                <View style={styles.TimerWrapper} >
                  <CustomTouchableOpacity onPress={() => modalShow(configId)} style={styles.DeleteIconContainer} hitSlop={{ left: 10, right: 10 }}>
                    <CustomImage source={images['private_delete_icon']} style={styles.DeleteIcon} />
                  </CustomTouchableOpacity>
                </View>
              }
              <View style={styles.Content} >
                <View style={styles.TopContent}>
                  <View style={styles.ContentIconContainer}>
                    <CustomImage style={styles.ContentIcon} source={images.image_games_chip} />
                  </View>
                  <CustomFastText style={styles.ContentValue}>{getContentValue(item)}</CustomFastText>
                  <CustomFastText style={styles.ContentText}>Blinds</CustomFastText>
                </View>
                  <View style={styles.MiddleContent}>
                    <View style={styles.ContentIconContainer}>
                      <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_players} />
                    </View>
                    <CustomFastText style={styles.ContentValue}>{item && joinedUserCount}</CustomFastText>
                    <CustomFastText style={styles.ContentText}>Playing</CustomFastText>
                  </View>
                <View style={styles.BottomContent}>
                  <View style={styles.ContentIconContainer}>
                    <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_entry} />
                  </View>
                  <CustomFastText style={styles.ContentValue}>
                    {item && convertNumberToCommasKLC(minBuyIn, true, false, false)}
                  </CustomFastText>
                  <CustomFastText style={styles.ContentText}>{translate(`privateTable.minBuyIn`)}</CustomFastText>
                </View>
              </View>
            </View>
            {BottomStripComponent}
          </View>
          <View style={styles.Badges}>
          <View style={[styles.GameTypeBadge, GameVariantColorPresets[item.miniGameTypeId], item.miniGameTypeId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}>
            <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[miniGameTypeId]}</CustomFastText>
          </View>
            {!bottomStrip
              ? <View style={[styles.LottieView, item.miniGameTypeId === GAME_ID.SUPER_HOLD_EM && styles.newFlagSuperHoldem]}>
             <CustomLottieView style={styles.newFlag} source={newTag} autoPlay={true} loop={true} />
             </View>
              : <View style={[styles.ExpiryTag, item.miniGameTypeId === GAME_ID.SUPER_HOLD_EM && styles.SuperExpiryTag]}>
             <CustomFastText style={styles.Expiry}>Expiry: {item.expiryTime || '24'} {item?.expiryTime > 1 ? 'hrs' : 'hr'}</CustomFastText>
           </View>
            }
          </View>
        </Container>
      </CustomShadowedView>
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
