import React, { FC, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomPlotlineWidget,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IconAvatar,
  PoyLeaderboardDrawerTile
} from '@components'
import { getImage } from '@assets'
import { StoreRef, useStores } from '@models'
import { colors, useTheme } from '@theme'
import { images } from '@utils'

import { makeStyles } from './drawer-header.styles'
import { TrophyCabinetDrawerTileSmall } from '../../../../components/trophy-cabinet-drawer-tile'
import { PoyLeaderboardDrawerTileSmall } from '../../../../components/poy-leaderboard-drawer-tile-small'

interface DrawerHeaderProps {
  section: LobbyDrawerSectionType
  onPressNavigateToScreen: (menuItem: DeeplinkNavigationDataType) => void
  closeDrawer: () => void
}

const AIC_GRADIENT_COLORS = [colors.palette.brown200, colors.palette.orange61]

export const DrawerHeader: FC<DrawerHeaderProps> = observer(({ onPressNavigateToScreen, closeDrawer }) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { avatarImage, userNickname, activeAvatar, avatarExternalImage } = store.AuthStore
  const { isUsernameChangeAllowed, reKycStatus } = store.UserStore
  const { hasArrangedTrophies, isTrophyAvailable } = store.TrophyCabinetStore

  const aicMemberData = store.AICStore.aicMemberData
  const isAicActiveMember = aicMemberData?.aicActiveMember
  const WrapperComponent = isAicActiveMember ? CustomLinearGradient : CustomView

  const onAvatarPress = useRef(() =>
    onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'DrawerMyInfo' } })
  ).current

  const onCabinetPress = useRef(() =>
    onPressNavigateToScreen({
      redirectionType: 'SCREEN',
      redirectionParams: {
        redirectionUrl: 'TrophyAndCabinet',
        extraParams: { userId: StoreRef.store?.AuthStore.userId, userName: StoreRef.store?.AuthStore.userNickname }
      }
    })
  ).current

  const onEditIconPress = useRef(() =>
    onPressNavigateToScreen({ redirectionType: 'SCREEN', redirectionParams: { redirectionUrl: 'DrawerMyInfo' } })
  ).current

  return (
    <WrapperComponent
      colors={AIC_GRADIENT_COLORS}
      useAngle={true}
      angle={99}
      style={styles.UserInfoContainer}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0.2756, 1]}
    >
      <CustomImageBackground
        source={isAicActiveMember ? getImage('image_aic_drawer_bg') : null}
        resizeMode="stretch"
        style={styles.UserBgImageContainer}
      >
        <CustomTouchableOpacity style={styles.UserInfoContainerTouchable} onPress={onAvatarPress}>
          <CustomView>
            <IconAvatar
              style={[styles.AvatarImage, isAicActiveMember && styles.AvatarAicImage]}
              icon={avatarImage}
              activeAvatar={activeAvatar}
              showRing={true}
              avatarExternalImage={avatarExternalImage}
              showAic={isAicActiveMember}
            />
            {(isUsernameChangeAllowed || reKycStatus) && <View style={styles.UpdateUsernameNudge} />}
          </CustomView>
          <View style={styles.UserDetails}>
            <CustomFastText ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
              {userNickname}
            </CustomFastText>
            {isUsernameChangeAllowed
              ? (
                <CustomTouchableOpacity activeOpacity={0.9} onPress={onEditIconPress} style={styles.EditUsernameContainer}>
                  <CustomFastText ellipsizeMode={'tail'} numberOfLines={1} style={styles.EditUsernameText}>Edit Username</CustomFastText>
                  <CustomImage source={images.edit_icon} resizeMode={'contain'} style={styles.EditUsernameIcon} />
                </CustomTouchableOpacity>
              )
              : (
                <CustomFastText ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNicknameProfile}>Profile Information</CustomFastText>
              )}
          </View>
          <View style={styles.ProfileArrow}>
            <Icon name={'more-arrow'} size={16} color={colors.palette.white} />
          </View>
        </CustomTouchableOpacity>
        <CustomPlotlineWidget testID={'lobby_drawer_poy_top'} />
        {!isTrophyAvailable
          ? (
            <PoyLeaderboardDrawerTile onNavigateToScreen={closeDrawer} />
          )
          : (
            <View style={styles.bannerContainer}>
              <PoyLeaderboardDrawerTileSmall onNavigateToScreen={closeDrawer} />
              <TrophyCabinetDrawerTileSmall
                hasArrangedTrophies={hasArrangedTrophies}
                isAicMember={aicMemberData?.aicActiveMember}
                onPressCabinet={onCabinetPress}
              />
            </View>
          )}
        <CustomPlotlineWidget testID={'lobby_drawer_poy_bottom'} />
        {isAicActiveMember && <CustomImage source={getImage('image_aic_transparent')} style={styles.AicTransparentImage} />}
      </CustomImageBackground>
    </WrapperComponent>
  )
})
