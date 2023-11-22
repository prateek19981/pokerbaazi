import React, { useCallback } from 'react'
import { Share, View } from 'react-native'
import Clipboard from '@react-native-community/clipboard'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
  ReanimatedScrollView,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow,
} from '@components'
import { generateBranchObjectLink, images, REDIRECTION_TYPE } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { ErrorHandler } from '@services'

import { ListItem } from '../list-item/list-item'

import { makeStyles } from './share-table.styles'
import { useStores } from '@models'
import Reanimated, { FadeInDown, useAnimatedRef, useScrollViewOffset } from 'react-native-reanimated'
import { IMAGE_RATIO } from '../../home-private-games.style'

export interface SharePrivateTablePropsV2 {
  navigation: any
  route: {
    params: {
      item?: any,
      created?: boolean,
      onPress?: (item: object) => void
      onCopied?: () => void
    }
  }
}

export const HomePrivateGamesShareTable: React.FunctionComponent<SharePrivateTablePropsV2> = observer(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { params = {} } = props?.route || {}
  const store = useStores()
  const { item = {}, created = false, onPress } = params
  const { tableCreated } = store.HomePrivateGamesV2Store

  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)

  const shareText = !tableCreated[item.inviteCode]
    ? 'Your table will take around 5 seconds to get created'
    : 'Your private table is ready!'

  const copyToClipboard = useCallback(() => {
    Clipboard.setString(String(item.inviteCode))
    params.onCopied && params.onCopied()
  }, [params, item])

  const onShare = useCallback(async () => {
    try {
      const privateTableShareTitle = translate(`accountApi.privateTableShareTitle`)
      const privateTableShareMessage = translate(`accountApi.privateTableShareMessage`).replace('__PRIVATE_TABLE_CODE__', item.inviteCode)
      const privateTableLinkTitle = translate(`accountApi.privateTableLinkTitle`)
      const privateTableLinkDescription = translate(`accountApi.privateTableLinkDescription`).replace('__PRIVATE_TABLE_CODE__', item.inviteCode)
      const privateTableShareCustomMetadata = {
        "redirection_type": REDIRECTION_TYPE.SCREEN,
        "redirection_url": 'HomePrivateGamesJoinTableModal',
        "invite_code": String(item?.inviteCode),
      }

      const branchObjectLink = await generateBranchObjectLink(privateTableLinkTitle, privateTableLinkDescription, privateTableShareCustomMetadata, translate(`accountApi.branchSharePrivateTableFeature`), translate(`accountApi.branchSharePrivateTableGenericChannel`), translate(`accountApi.branchSharePrivateTableCampaign`), translate(`accountApi.branchSharePrivateTableDesktopUrl`))
      await Share.share({
        message: privateTableShareMessage.replace('__LINK__', branchObjectLink.url),
        title: privateTableShareTitle
      })
    } catch (error) {
      ErrorHandler.log(`On share table :${JSON.stringify({ error })}`)
    }
  }, [item])

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
      <ReanimatedScrollView ref={scrollRef}>
        <ScreenHeaderScrollableImage
          scrollY={scrollOffset}
          imageSource={images.image_private_share_header}
          imageRatio={IMAGE_RATIO}
          imageContainerStyle={styles.HeaderImageContainer}
        />
        <View style={styles.ContentContainer}>
          <ListItem
            item={item}
            isShareableContent={false}
            sharePrivateTable={() => null}
            modalShow={() => null}
            onPress={() => onPress ? onPress(item.inviteCode) : null}
            bottomStrip={false}
            disabled={!tableCreated[item.inviteCode]}
          />
          <CustomShadowedView>
            <Reanimated.View style={styles.CardView} entering={FadeInDown.springify()}>
              <CustomFastText style={styles.ShareCodeText} >{translate(`privateTable.shareInviteCodev2`)}</CustomFastText>
              <View style={styles.InviteCodeView} >
                <CustomFastText style={styles.InviteCodeText}>{item.inviteCode}</CustomFastText>
                <CustomTouchableOpacity onPress={copyToClipboard}>
                  <Icon name={'copy-icon'} size={17} color={isDark ? colors.palette.white : colors.palette.gre7A7} />
                </CustomTouchableOpacity>
              </View>
              <CustomFastText style={styles.Desc}>{shareText}</CustomFastText>
              <CustomTouchableOpacity onPress={onShare} style={styles.JoinButton} >
                <CustomFastText style={styles.JoinButtonText}>{translate(`privateTable.shareWithYourFriendv2`)}</CustomFastText>
              </CustomTouchableOpacity>
            </Reanimated.View>
          </CustomShadowedView>
        </View>
      </ReanimatedScrollView>
      <ScreenHeaderScrollable scrollY={scrollOffset} title={'Share Table'} dividerOffset={120} />
    </View>
  )
})
