import React, { useRef } from 'react'
import { Alert, Linking, ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, Divider, IconAvatar, SwipeModal } from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { deeplinkNavigate, Device, getDisplayVersion, images, isHermes, TRACK_EVENTS, trackPokerSchoolEvent } from '@utils'
import { config } from '@config'

import HandHistoryIcon from './assets/hand-history.svg'
import SettingsIcon from './assets/settings-icon.svg'

import { SocialMediaIcons } from './components/social-media-icons'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { makeStyles } from './lobby-drawer.styles'
import { ProfileDrawerTile } from '../../components/personalised-targets-profile-drawer-tile'
import { LOBBY_ID } from '@constants'
import { translate } from '@translate'

export const LobbyDrawer = observer((props:LobbyDrawerProps) => {

  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { avatarImage, userNickname } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore
  const { rewardsConfig } = store.AppStaticConfigStore
  const { isDrawerOpen } = store.AppStateStore

  const onPressLogout = useRef(() => {
    Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.HAMBURGER_MENU_CLICKED, store.AuthStore, { hamburger_menu_options: 'logout' })
    store.AuthStore.logout()
  }).current

  const handleEditIconPress = () => navigation.navigate('DrawerMyInfo')

  const closeDrawer = () => {
    store.AppStateStore.closeAppDrawer()
  }

  const openTutorial = useRef(() => {
    closeDrawer()
    if (store.PokerTables.openTables.length === 0) {
      navigation.navigate('PokerTableMain', {
        openTableIds: [
          {
            id: 'Tutorial',
            roomId: 'Tutorial',
            serverAddress: '',
            lobbyId: LOBBY_ID.TUTORIAL,
            gameId: 1,
            uniquePlayerId: 100,
            zoomConfigId: 1,
            numberOfSeats: 3,
            isSitOutDummyTable: false,
            isDummy: true,
            showTutorial: true,
          },
        ],
        disableAnimation: true,
      })
      navigation.dispatch(StackActions.popToTop())
      return
    }
    Alert.alert(
      translate(`tutorial.alreadyJoined`),
      translate(`tutorial.alreadyActiveTable`),
      [
        { text: translate(`commonMessages.continue`), onPress: () => { } }
      ]
    )
  }).current

  const onPressNavigateToScreen = useRef((screen = null, params = {}) => {
    closeDrawer()
    screen && navigation.navigate(screen, params)
  }).current

  const onAvatarPress = useRef(() => {
    onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })
    Device.isSchool && trackPokerSchoolEvent(TRACK_EVENTS.PROFILE_CLICKED, store.AuthStore)
  }).current

  const onChatWithUsPress = useRef(() => {
    closeDrawer()
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }).current

  if (!isDrawerOpen) {
    return null
  }

  return (
    <SwipeModal
      horizontal={true}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      slideDirection={'left'}
      isVisible={isDrawerOpen}
      onBackdropPress={closeDrawer}
      onModalHide={closeDrawer}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      tag={'DrawerModal'}
    >
      <View style={styles.Container}>
        <View style={styles.UserInfoContainer}>
          <CustomTouchableOpacity style={styles.UserInfoContainerTouchable} onPress={onAvatarPress}>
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
        </View>
        <Divider />
        <ScrollView showsVerticalScrollIndicator={false} {...props}>
          <ProfileDrawerTile onPress={() => onPressNavigateToScreen('PersonalisedTargetSummary', { goBackRoute: null })}/>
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

          <CustomTouchableOpacity style={styles.Button} onPress={onPressLogout} >
            <Icon name={'table-drawer-exit'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Logout</CustomText>
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.Button} onPress={openTutorial}>
            <Icon name={'more-terms'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.MenuItemText}>Open Interactive Tutorial</CustomText>
          </CustomTouchableOpacity>

        </ScrollView>

        <SocialMediaIcons/>

        <CustomTouchableOpacity style={styles.HelpContainer} onPress={onChatWithUsPress}>
          <View style={styles.HelpIconText}>
            <Icon name={'lobby-drawer-help-desk'} size={20} style={styles.MenuIconColor} />
            <CustomText style={styles.HelpText}>Chat with us</CustomText>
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
    </SwipeModal>
  )
})
