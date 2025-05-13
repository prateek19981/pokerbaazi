import React, { FC, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { deeplinkNavigate, Device, images, IS_HERMES, PACK_VERSION, REDIRECTION_TYPE } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { SocialMediaIcons } from '../social-media-icons'

import { makeStyles } from './drawer-footer.styles'
import { MenuItemColor } from '../drawer-menu-items/drawer-menu-items.styles'

interface DrawerFooterProps {
  section: LobbyDrawerSectionType
  onPressNavigateToScreen: (menuItem: DeeplinkNavigationDataType) => void
  closeDrawer: () => void
}

export const DrawerFooter: FC<DrawerFooterProps> = observer(({ closeDrawer, onPressNavigateToScreen }) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onChatWithUsPress = useRef(() => {
    closeDrawer()
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }).current

  const openDebugModal = useRef(() => {
    if (Device.isRelease) {
      closeDrawer()
      setTimeout(() => {
        onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'AppSettingsUpdates' } })
      }, 300)
    } else {
      store.DebuggerStore.setShowDebugModal(true)
    }
  }).current

  return (
    <View style={styles.FooterContainer}>
      <View style={styles.Divider} />
      <SocialMediaIcons />
      <View style={styles.Divider} />
      <View style={styles.BottomFooter}>
        {Device.isFull
          ? (
            <CustomTouchableOpacity
              testID="lobby-drawer-chat-with-us"
              style={[styles.FooterItemContainer, styles.HelpContainer]}
              onPress={onChatWithUsPress}
            >
              <View style={styles.IconContainer}>
                <Icon name={'icon-line-support'} size={24} color={MenuItemColor} style={styles.MenuIconColor} />
                <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
              </View>
              <CustomFastText style={styles.FooterItemText}>Chat with us</CustomFastText>
            </CustomTouchableOpacity>
          )
          : null}
        {Device.isFull
          ? (
            <CustomTouchableOpacity
              testID="lobby-drawer-app-version"
              style={[styles.FooterItemContainer, styles.AppVersionContainer]}
              onPress={openDebugModal}
            >
              <View style={styles.IconContainer}>
                <View style={styles.IconInnerContainer}>
                  <Icon name={Device.isIOS ? 'icon-fill-apple' : 'icon-fill-android'} size={24} style={[styles.MenuIconColor, styles.MenuIconColorLogo]} />
                  {IS_HERMES ? <CustomImage style={styles.AppVersionLogo} source={images.image_hermes_logo} contentFit={'contain'} /> : null}
                  <CustomImage style={styles.AppVersionLogo} source={images.image_bug} contentFit={'contain'} />
                </View>
                <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
              </View>
              <CustomFastText style={styles.FooterItemText}>
                {'App Version: '}
                <CustomFastText style={[styles.FooterItemText, styles.FooterItemTextVersion]}>{PACK_VERSION}</CustomFastText>
              </CustomFastText>
            </CustomTouchableOpacity>
          )
          : null}
      </View>
    </View>
  )
})
