import React, { FC, JSX, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { Device, images, IS_HERMES, PACK_VERSION, REDIRECTION_TYPE } from '@utils'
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

const FOOTER_ITEMS = {
  SOCIAL_MEDIA: 'social-media',
  DIVIDER: 'divider',
  APP_INFO: 'app-info'
}

const Support: FC<DrawerFooterProps> = ({ onPressNavigateToScreen }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onChatWithUsPress = useRef(() => {
    onPressNavigateToScreen({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }).current

  return (
    <CustomTouchableOpacity testID={'lobby-drawer-chat-with-us'} onPress={onChatWithUsPress}>
      <View style={styles.IconContainer}>
        <Icon name={'icon-line-support'} size={24} color={MenuItemColor} style={styles.MenuIconColor} />
        <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
      </View>
      <CustomFastText style={styles.FooterItemText}>Chat with us</CustomFastText>
    </CustomTouchableOpacity>
  )
}

const AppInfo: FC<DrawerFooterProps> =  ({ onPressNavigateToScreen }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const openDebugModal = useRef(() => {
    if (Device.isRelease) {
      onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'AppSettingsUpdates' } })
    } else {
      store.DebuggerStore.setShowDebugModal(true)
    }
  }).current

  return (
    <CustomTouchableOpacity testID={'lobby-drawer-app-version'} onPress={openDebugModal} >
      <View style={styles.IconContainer}>
        <View style={styles.IconInnerContainer}>
          <Icon name={Device.isIOS ? 'icon-fill-apple' : 'icon-fill-android'} size={24} style={[styles.MenuIconColor, styles.MenuIconColorLogo]} />
          {(!Device.isRelease && IS_HERMES) ? <CustomImage style={styles.AppVersionLogo} source={images.image_hermes_logo} contentFit={'contain'} /> : null}
          {!Device.isRelease ? <CustomImage style={styles.AppVersionLogo} source={images.image_bug} contentFit={'contain'} /> : null}
        </View>
        <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
      </View>
      <CustomFastText style={styles.FooterItemText}>
        {'App Version: '}
        <CustomFastText style={[styles.FooterItemText, styles.FooterItemTextVersion]}>{PACK_VERSION}</CustomFastText>
      </CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const DrawerFooter: FC<DrawerFooterProps> = observer(({ section, closeDrawer, onPressNavigateToScreen }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderSectionItem = useRef((item: DeeplinkNavigationDataType, index: number): JSX.Element | null => {
    switch (item.key) {
      case FOOTER_ITEMS.SOCIAL_MEDIA:
        return <SocialMediaIcons key={item.key}/>
      case FOOTER_ITEMS.APP_INFO:
        return (
          <View key={item.key} style={styles.BottomFooter}>
            {item.showSupport ? <Support section={section} closeDrawer={closeDrawer} onPressNavigateToScreen={onPressNavigateToScreen} /> : null}
            {item.showAppInfo ? <AppInfo section={section} closeDrawer={closeDrawer} onPressNavigateToScreen={onPressNavigateToScreen} /> : null}
          </View>
        )
      case FOOTER_ITEMS.DIVIDER:
        return <View key={item.key + index} style={styles.Divider} />
    }
    return null
  }).current

  return (
    <View style={styles.FooterContainer}>
      {section.items?.map(renderSectionItem)}
    </View>
  )
})
