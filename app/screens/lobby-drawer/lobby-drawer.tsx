import React, { FunctionComponent, useRef } from 'react'
import { Linking, ScrollView, View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Divider, IconAvatar, CustomImage, CustomTouchableOpacity, CustomImageBackground, CustomText, Text } from '@components'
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

  const handleEditIconPress = () => navigation.navigate('DrawerMyInfo')

  const closeDrawer = useRef(() => {
    navigation.dispatch(DrawerActions.closeDrawer())
  }).current

  const onPressNavigateToScreen = useRef((screen = null, params = {}) => {
    closeDrawer()
    screen && navigation.navigate(screen, params)
  }).current

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={() => {
        onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
        Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.PROFILE_CLICKED, store.AuthStore)
      }}>
        <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
        <View style={styles.UserDetails}>
          <CustomText ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
            {userNickname}
          </CustomText>
          {
            isUsernameChangeAllowed
              ? <CustomTouchableOpacity activeOpacity={0.9} onPress={handleEditIconPress} style={styles.EditUsernameContainer}>
                <CustomText ellipsizeMode={'tail'} numberOfLines={1} style={[styles.UserNickname, styles.EditUsernameText]}>
                  Edit Username
                </CustomText>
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

      <ScrollView showsVerticalScrollIndicator={false} {...props}>

            <CustomTouchableOpacity style={styles.PersonalisedTileContainer} onPress={() => onPressNavigateToScreen('TargetSummary', { goBackRoute: null })}>
              <CustomImageBackground source={images['image_personalised_target']} resizeMode={'contain'} style={styles.PersonalisedTileBackground} >
                <View style={styles.TargetIconContainer}>
                  <CustomImage source={images['image_target_icon']} resizeMode={'contain'} style={styles.TargetIcon}/>
                </View>
               <View>
                 <Text style={styles.HeaderText}>CHECK ALL YOUR TARGETS</Text>
                 <Text style={styles.DescriptionText}>Earn Coins and Win Prize</Text>
               </View>
                  <CustomImage source={images['image_right_arrow_icon']} style={styles.RightArrowIcon}/>
              </CustomImageBackground>
            </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.Button} onPress={() => {
          onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
          Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.HAMBURGER_MENU_CLICKED, store.AuthStore, { hamburger_menu_options: 'my_profile' })
        }}>
          <Icon name={'lobby-drawer-my-profile'} size={20} style={styles.MenuIconColor} />
          <CustomText style={styles.MenuItemText}>My Profile</CustomText>
        </CustomTouchableOpacity>
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Cashier')}>
            <Icon name={'lobby-drawer-cashier'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Cashier</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierOffers')}>
            <Icon name={'lobby-drawer-promotion'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Deposit Offers</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && rewardsConfig.rewardsEnabled && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Rewards')}>
            <Icon name={'footer-rewards-inactive'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Rewards 2.0</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyCareer')}>
            <Icon name={'lobby-drawer-my-career'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>My Career</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierTransactions')}>
            <Icon name={'lobby-drawer-my-transactions'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>My Transactions</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyTickets')}>
            <Icon name={'lobby-drawer-my-tickets'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>My Tickets</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })}>
            <Icon name={'lobby-drawer-leaderboard'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Leaderboards</CustomText>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerHandHistory')}>
            <HandHistoryIcon fill={colors.inverseBlackWhiteColor} />
            <CustomText style={styles.MenuItemText}>Hand History</CustomText>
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
            {/*  <CustomText style={styles.MenuItemText}>Cashier</CustomText> */}
            {/* </CustomTouchableOpacity> */}
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolCourses')}
            >
              <Icon name={'footer-courses-inactive'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Courses</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolFeeds')}
            >
              <Icon name={'footer-feeds-inactive'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Video Feed</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('PokerSchoolLearning')}
            >
              <Icon name={'footer-learning-inactive'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>My Learning</CustomText>
            </CustomTouchableOpacity>
          </>
        )}
        <CustomTouchableOpacity
          style={styles.Button}
          onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certificate' })}
        >
          <Icon name={'certificate'} size={20} style={styles.MenuIconColor} />
          <CustomText style={styles.MenuItemText}>RNG Certificate</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity
          style={styles.Button}
          onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false })}
        >
          <Icon name={'fair-play'} size={20} style={styles.MenuIconColor} />
          <CustomText style={styles.MenuItemText}>Baazi Fair Play</CustomText>
        </CustomTouchableOpacity>
        {(Device.isFree || Device.isFull) &&
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('More')}>
            <SettingsIcon width={20} height={20} fill={colors.inverseBlackWhiteColor} />
            <CustomText style={styles.MenuItemText}>{'Settings & More'}</CustomText>
          </CustomTouchableOpacity>
        }
        {Device.isFree && (
          <>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' })}
            >
              <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>How To Play Poker</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() =>
                Linking.openURL(config.POKERBAAZI_SCHOOL_PLAY_STORE).then(() => {})
              }
            >
              <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
              <CustomText style={styles.MenuItemText}>Poker School</CustomText>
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
            <CustomText style={styles.MenuItemText}>Terms of Use</CustomText>
          </CustomTouchableOpacity>
        )}

        <DebugItems navigateToScreen={onPressNavigateToScreen} closeDrawer={closeDrawer}/>

        <CustomTouchableOpacity style={styles.Button} onPress={onPressLogout} >
          <Icon name={'table-drawer-exit'} size={20} style={styles.MenuIconColor} />
          <CustomText style={styles.MenuItemText}>Logout</CustomText>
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
          <CustomText style={styles.HelpText}>Helpdesk</CustomText>
          <Icon style={styles.HelpArrow} name={'more-arrow'} size={10} />
        </View>
        <CustomTouchableOpacity style={styles.AppVersionContainer} onPress={() => onPressNavigateToScreen('AppDebug')} disabled={Device.isRelease}>
          <CustomText style={styles.AppVersionText}>App Version: {getDisplayVersion()}</CustomText>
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
        </CustomTouchableOpacity>
      </CustomTouchableOpacity>
    </View>
  )
})
