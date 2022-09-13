import React, { FunctionComponent, useRef } from 'react'
import { Linking, ScrollView, Text, View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Divider, IconAvatar, CustomImage, CustomTouchableOpacity, CustomImageBackground } from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { Device, getDisplayVersion, images, isHermes, TRACK_EVENTS, trackPokerSchoolEvent } from '@utils'
import { config } from '@config'

import HandHistoryIcon from './assets/hand-history.svg'
import SettingsIcon from './assets/settings-icon.svg'

import { SocialMediaIcons } from './components/social-media-icons'
import { DebugItems } from './components/debug-items'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { makeStyles } from './lobby-drawer.styles'

export const LobbyDrawer: FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { avatarImage, userNickname } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore
  const { rewardsConfig } = store.AppStaticConfigStore

  const onPressLogout = useRef(() => {
    Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.HAMBURGER_MENU_CLICKED, store.AuthStore, { hamburger_menu_options: 'logout' })
    store.AuthStore.logout()
  }).current

  const onPressNavigateToScreen = useRef((screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }).current

  const handleOnTargetTilePress = useRef(() => onPressNavigateToScreen('TargetSummary', { goBackRoute: null })).current

  const handleEditIconPress = () => navigation.navigate('DrawerMyInfo')

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={() => {
        onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
        Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.PROFILE_CLICKED, store.AuthStore)
      }}>
        <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
        <View style={styles.UserDetails}>
          <Text ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
            {userNickname}
          </Text>
          {
            isUsernameChangeAllowed
              ? <CustomTouchableOpacity activeOpacity={0.9} onPress={handleEditIconPress} style={styles.EditUsernameContainer}>
                <Text ellipsizeMode={'tail'} numberOfLines={1} style={[styles.UserNickname, styles.EditUsernameText]}>
                  Edit Username
                </Text>
                <CustomImage source={images['edit_icon']} style={styles.EditUsernameIcon} />
              </CustomTouchableOpacity>
              : null
          }
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'more-arrow'} size={16} color={colors.palette.white} />
        </View>
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>

            <CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={handleOnTargetTilePress}>
              <CustomImageBackground source={images['image_personalised_target']} resizeMode={'contain'} style={styles.PersonalisedTileBackground} >
                <View style={styles.TargetIconContainer}>
                  <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetIcon}/>
                </View>
               <View>
                 <Text style={styles.HeaderText}>Check all your targets</Text>
                 <Text style={styles.DescriptionText}>earn coins and win prize</Text>
               </View>
                  <CustomImage source={images['image_right_arrow_icon']} style={styles.RightArrowIcon}/>
              </CustomImageBackground>
            </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.Button} onPress={() => {
          onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
          Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.HAMBURGER_MENU_CLICKED, store.AuthStore, { hamburger_menu_options: 'my_profile' })
        }}>
          <Icon name={'lobby-drawer-my-profile'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>My Profile</Text>
        </CustomTouchableOpacity>
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Cashier')}>
            <Icon name={'lobby-drawer-cashier'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Cashier</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierOffers')}>
            <Icon name={'lobby-drawer-promotion'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Deposit Offers</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && rewardsConfig.rewardsEnabled && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Rewards')}>
            <Icon name={'footer-rewards-inactive'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Rewards 2.0</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyCareer')}>
            <Icon name={'lobby-drawer-my-career'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Career</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierTransactions')}>
            <Icon name={'lobby-drawer-my-transactions'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Transactions</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyTickets')}>
            <Icon name={'lobby-drawer-my-tickets'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Tickets</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })}>
            <Icon name={'lobby-drawer-leaderboard'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Leaderboards</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerHandHistory')}>
            <HandHistoryIcon fill={colors.inverseBlackWhiteColor} />
            <Text style={styles.MenuItemText}>Hand History</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isSchool && (
          <>
            {/* TODO: revert when require cashier in school */}
            {/* <CustomTouchableOpacity */}
            {/*  style={styles.Button} */}
            {/*  onPress={() => onPressNavigateToScreen('Cashier')} */}
            {/* > */}
            {/*  <Icon name={'footer-cashier-inactive'} size={20} style={styles.MenuIconColor} /> */}
            {/*  <Text style={styles.MenuItemText}>Cashier</Text> */}
            {/* </CustomTouchableOpacity> */}
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolCourses')}
            >
              <Icon name={'footer-courses-inactive'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>Courses</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolFeeds')}
            >
              <Icon name={'footer-feeds-inactive'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>Video Feed</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolLearning')}
            >
              <Icon name={'footer-learning-inactive'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>My Learning</Text>
            </CustomTouchableOpacity>
          </>
        )}
        <CustomTouchableOpacity
          style={styles.Button}
          onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certificate' })}
        >
          <Icon name={'certificate'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>RNG Certificate</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity
          style={styles.Button}
          onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false })}
        >
          <Icon name={'fair-play'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>Baazi Fair Play</Text>
        </CustomTouchableOpacity>
        {(Device.isFree || Device.isFull) &&
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('More')}>
            <SettingsIcon width={20} height={20} fill={colors.inverseBlackWhiteColor} />
            <Text style={styles.MenuItemText}>{'Settings & More'}</Text>
          </CustomTouchableOpacity>
        }
        {Device.isFree && (
          <>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' })}
            >
              <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>How To Play Poker</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() =>
                Linking.openURL(config.POKERBAAZI_SCHOOL_PLAY_STORE).then(() => {})
              }
            >
              <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>Poker School</Text>
            </CustomTouchableOpacity>
          </>
        )}
        {(Device.isFree || Device.isSchool) && (
          <CustomTouchableOpacity
            style={styles.Button}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', {
                uri: config.TERMS_OF_USE_FREE,
                title: 'Terms of Use',
              })
            }
          >
            <Icon name={'more-terms'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Terms of Use</Text>
          </CustomTouchableOpacity>
        )}

        <DebugItems navigateToScreen={onPressNavigateToScreen}/>

        <CustomTouchableOpacity style={styles.Button} onPress={onPressLogout} >
          <Icon name={'table-drawer-exit'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>Logout</Text>
        </CustomTouchableOpacity>
      </ScrollView>

      <SocialMediaIcons/>

      <CustomTouchableOpacity
        style={styles.HelpContainer}
        onPress={() => {
          const queryString = store.UserStore.getProfileQueryString()
          navigation.navigate('BrowserView', {
            uri: !Device.isFull ? config.SUPPORT_FREE : `${config.HELP_DESK}?${queryString}`,
            title: 'Helpdesk',
            showHeader: !Device.isFull,
          })
        }}
        disabled={false}
      >
        <View style={styles.HelpIconText}>
          <Icon name={'lobby-drawer-help-desk'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.HelpText}>Helpdesk</Text>
          <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
        </View>
        <View style={styles.AppVersionContainer}>
          <Text style={styles.AppVersionText}>App Version: {getDisplayVersion()}</Text>
          {Device.isIOS &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_ios_logo']} />
            </View>
          }
          {Device.isAndroid &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_android_logo']} />
            </View>
          }
          {Device.isDebug && isHermes && (
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_hermes_logo']} />
            </View>
          )}
          {Device.isDebug &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            </View>
          }
        </View>
      </CustomTouchableOpacity>
    </View>
  )
})
