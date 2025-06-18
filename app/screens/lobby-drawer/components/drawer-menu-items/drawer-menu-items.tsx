import React, { FC, useMemo } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { ScrollView } from 'react-native-gesture-handler'

import {
  AICDrawerTile,
  CustomFastText,
  CustomImage, CustomLottieView,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  PersonalisedTargetsProfileDrawerTileV2
} from '@components'
import { TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles, MenuItemColor } from './drawer-menu-items.styles'
import { Lotties } from '@assets'

const MENU_ITEMS = {
  CASHIER: 'cashier',
  HAND_HISTORY: 'hand-history',
  EV_CASHOUT: 'ev-cashout',
  MONEY_MAKER: 'money-maker',
  BAD_BEAT_COUNTER: 'bad-beat-counter',
  DEPOSIT_OFFERS: 'deposit-offers',
  POKERSHOTS: 'pokershots',
  WINNERS: 'winners',
  AIC_DEFAULT: 'aic-default',
  NPS_DAILY_WINNERS: 'nps-daily-winners',
  IPM_DAILY_WINNERS: 'ipm-daily-winners',
  GOAT_DAILY_WINNERS: 'goat-daily-winners',
  TOURNEY_DAILY_WINNERS: 'tourney-daily-winners',
  LOBBY_MY_CAREER: 'lobby-my-career',
  TEAM_PRO: 'team-pro',
  RAF: 'raf',
  MY_TICKETS: 'my-tickets',
  CASH_LEADERBOARDS: 'cash-leaderboards',
  SPLASH_WINNERS: 'splash-winners',
  TOURNAMENT_LEADERBOARDS: 'tournament-leaderboards',
  CERTIFICATE: 'certificate',
  FAIR_PLAY: 'fair-play',
  SETTING_AND_MORE: 'setting-and-more',
  MISSION_MARATHON: 'mission-marathon',
  LOGOUT: 'logout',
  TASK_REWARD: 'task-reward',
  TCOC: 'Tcoc'
}

interface MenuItem extends DeeplinkNavigationDataType {
  key: string
  label: string
  icon?: string
  count?: number
  disabled?: boolean
  imageUrl?: string
  onPress?: () => void
}

interface DrawerMenuItemProps {
  testID: string
  label: string
  icon?: string
  imageUrl?: string
  count?: number
  disabled?: boolean
  onPress?: () => void
  showNewTag?: boolean
}

const DrawerMenuItem: FC<DrawerMenuItemProps> = ({ testID, label, icon, imageUrl, count, onPress, showNewTag = false }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity testID={`lobby-drawer-${testID}`} style={styles.MenuItemContainer} onPress={onPress}>
      <View style={styles.MenuIconContainer}>
        {
          imageUrl
            ? <CustomImage source={{ uri: imageUrl }} style={styles.MenuImage}/>
            : icon
              ? <Icon name={icon} size={24} color={MenuItemColor} />
              : null
        }
      </View>
      <View style={styles.MenuLabelContainer}>
        <CustomFastText style={styles.MenuLabel}>{label}</CustomFastText>
        {count
          ? (
            <CustomView style={styles.MenuItemCountContainer}>
              <CustomFastText style={styles.MenuItemCount}>{count}</CustomFastText>
            </CustomView>
          )
          : null}
        {showNewTag
          ? (
            <CustomLottieView source={Lotties.NewTag} style={styles.NewTagLottie} autoPlay={true} loop={true} />
          )
          : null
        }
      </View>
    </CustomTouchableOpacity>
  )
}

interface DrawerMenuItemsProps {
  section: LobbyDrawerSectionType
  onPressNavigateToScreen: (menuItem: DeeplinkNavigationDataType) => void
  closeDrawer: () => void
}

export const DrawerMenuItems: FC<DrawerMenuItemsProps> = observer(({ section, onPressNavigateToScreen }) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showTournamentLeaderboard } = store.UserStore

  const { missionsCount, activeMissions } = store.MissionsStore

  const isMissionAssignedInLifetime = activeMissions?.isMissionAssignedInLifetime || false

  const onItemPress = (menuItem: MenuItem): void => {
    if (menuItem.key === MENU_ITEMS.HAND_HISTORY) {
      trackCustomEventFirebase(TRACK_EVENTS.MY_PROFILE_HAND_HISTORY_CLICK, store.AuthStore)
    } else if (menuItem.key === MENU_ITEMS.MONEY_MAKER) {
      trackCustomEventFirebase(TRACK_EVENTS.MONEY_MAKER_DRAWER_CLICKED, store.AuthStore)
    } else if (menuItem.key === MENU_ITEMS.CASH_LEADERBOARDS) {
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'hamburger', source: 'cash' })
    } else if (menuItem.key === MENU_ITEMS.TOURNAMENT_LEADERBOARDS) {
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_BUTTON_CLICKED, store.AuthStore, { via: 'hamburger', source: 'tournament' })
    } else if (menuItem.key === MENU_ITEMS.SPLASH_WINNERS) {
      trackEventCleverTap(TRACK_EVENTS.STP_WINNERS_CLICKED, store.AuthStore, { via: 'lobby' }, true)
    }
    onPressNavigateToScreen(menuItem)
  }

  const menuItems = useMemo(() => (
    section.items?.map((item) => {
      if (!item.disabled && item.key === MENU_ITEMS.TOURNAMENT_LEADERBOARDS) {
        item.disabled = !showTournamentLeaderboard
      } else if (item.key === MENU_ITEMS.MISSION_MARATHON) {
        if (!item.disabled) {
          item.disabled = !isMissionAssignedInLifetime
        }
        item.count = missionsCount || 0
      } else if (item.key === MENU_ITEMS.TASK_REWARD) {
        if (!item.disabled) {
          item.count = missionsCount || 0
        }
      }
      return item as MenuItem
    }) || []
  ), [section.items, isMissionAssignedInLifetime, showTournamentLeaderboard, missionsCount])

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.ScrollContentContainer}>
      <PersonalisedTargetsProfileDrawerTileV2
        onPress={() => onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'PersonalisedTargetV2' } })}
      />
      <AICDrawerTile
        onPress={() => onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'AICMain' } })}
      />
      <View style={styles.MenuItemsContainer}>
        {menuItems.map((menuItem: MenuItem) => menuItem.disabled
          ? null
          : (
            <DrawerMenuItem
              key={menuItem.key}
              testID={menuItem.key}
              icon={menuItem.icon}
              imageUrl={menuItem.imageUrl}
              onPress={() => onItemPress(menuItem)}
              label={menuItem.label}
              count={menuItem.count}
              showNewTag={menuItem.showNewTag}
            />
          )
        )}
      </View>
    </ScrollView>
  )
})
