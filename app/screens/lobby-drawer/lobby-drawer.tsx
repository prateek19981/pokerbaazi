import React, { Fragment, JSX, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'

import { SwipeModal } from '@components'
import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { DrawerFooter, DrawerHeader, DrawerMenuItems } from './components'

import { makeStyles } from './lobby-drawer.styles'

const DRAWER_SECTIONS = {
  HEADER: 'HEADER',
  MENU_ITEMS: 'MENU_ITEMS',
  FOOTER: 'FOOTER'
}

export const LobbyDrawer = observer(() => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const drawerRef = useRef<SwipeModalRef>(null)

  const isDrawerOpen = store.AppStateStore.isDrawerOpen
  const lobbyDrawerConfig = store.AppStaticConfigStore.lobbyDrawerConfig

  const onModalHide = useRef(() => {
    store.AppStateStore.closeAppDrawer()
  }).current

  const closeDrawer = useRef(() => {
    drawerRef.current?.hide()
  }).current

  const onPressNavigateToScreen = useRef((deeplinkNavigationData: DeeplinkNavigationDataType) => {
    closeDrawer()
    setTimeout(() => {
      if (deeplinkNavigationData.redirectionParams?.redirectionUrl) {
        trackEventCleverTap(TRACK_EVENTS.DRAWER_OPTION_CLICKED, store.AuthStore, { screen: deeplinkNavigationData.redirectionParams.redirectionUrl })
        deeplinkNavigationData.redirectionParams = {
          ...(deeplinkNavigationData.redirectionParams || {}),
          extraParams: {
            ...(deeplinkNavigationData.redirectionParams?.extraParams || {}),
            from: 'HomeDrawer',
            goBackRoute: null,
            goBackRouteParams: null
          }
        }
        deeplinkNavigate(deeplinkNavigationData)
      }
    }, 300)
  }).current

  const renderSection = (section: LobbyDrawerSectionType): JSX.Element | null => {
    switch (section.key) {
      case DRAWER_SECTIONS.HEADER:
        return (
          <Fragment key={section.key}>
            <DrawerHeader section={section} onPressNavigateToScreen={onPressNavigateToScreen} closeDrawer={closeDrawer} />
            <View style={styles.Divider} />
          </Fragment>
        )
      case DRAWER_SECTIONS.MENU_ITEMS:
        return (
          <Fragment key={section.key}>
            <DrawerMenuItems section={section} onPressNavigateToScreen={onPressNavigateToScreen} closeDrawer={closeDrawer} />
          </Fragment>
        )

      case DRAWER_SECTIONS.FOOTER:
        return (
          <Fragment key={section.key}>
            <DrawerFooter section={section} onPressNavigateToScreen={onPressNavigateToScreen} closeDrawer={closeDrawer} />
          </Fragment>
        )
      default:
        return null
    }
  }

  if (!isDrawerOpen || !lobbyDrawerConfig) {
    return null
  }

  return (
    <SwipeModal
      ref={drawerRef}
      horizontal={true}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      slideDirection={'left'}
      isVisible={isDrawerOpen}
      onBackdropPress={closeDrawer}
      onModalHide={onModalHide}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      tag={'DrawerModal'}
    >
      <View style={styles.Container}>{lobbyDrawerConfig.sections.map(renderSection)}</View>
    </SwipeModal>
  )
})
