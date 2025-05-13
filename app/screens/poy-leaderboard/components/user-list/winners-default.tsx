import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { CustomFastText, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon, UpDownArrow } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { formatDate } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { convertNumberToCommasKLC, DATE_FORMAT } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useRef } from 'react'
import { ImageBackground, View } from 'react-native'
import { MSITE_PAGES } from '../../../m-site/m-site-pages.ts'
import { PoyLeaderboardUserData } from './user-list.props.ts'
import { makeStyles } from './winner-default.styles'

interface WinnersDefaultProps {
  calledFromPoyHomeScreen?: boolean
  isModal?: boolean
  onPressHandler: FunctionType
}

interface AvatarInfoProps {
  avatar: PoyLeaderboardUserData
}

const AvatarInfo: React.FunctionComponent<AvatarInfoProps> = ({ avatar }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const userImage = getAvatarIcon(avatar?.img)
  const userActiveAvatar = avatar?.activeAvatar
  const userAvatarExternalImage = avatar?.avatarExternalImage
  const userIconSource =
    userActiveAvatar === ACTIVE_AVATAR.EXTERNAL && userAvatarExternalImage && userAvatarExternalImage.length > 0
      ? { uri: userAvatarExternalImage }
      : getAvatarImage(userImage)

  return (
    <CustomView style={styles.Avatar}>
      <CustomView style={styles.AvatarImgBox}>
        <CustomImage source={userIconSource} style={styles.AvatarImg} />
      </CustomView>
      <CustomImage style={styles.AvatarRingImg} source={getImage('poy_leaderboard_ring_1')} />
    </CustomView>
  )
}

export const WinnersDefault: React.FunctionComponent<WinnersDefaultProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { calledFromPoyHomeScreen, isModal, onPressHandler } = props
  const store = useStores()
  const { endDate, userList, updateIsListInfoModal1Open } = store.PoyLeaderboardStore
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { userListScreen } = poyLeaderboardConfig

  const topUsers: PoyLeaderboardUserData = (userList.length && userList[0]) || {
    userId: 0,
    username: '',
    location: '',
    img: 0,
    activeAvatar: '',
    points: 0,
    rank: 0,
    prize: 0,
    rankJump: 0,
    scoreJump: 0
  }

  const navigation = useNavigation()
  const { currentRouteName } = store.NavigationState

  const onSkillScoreHelperPress = useCallback(() => {
    navigation.navigate('MSite', {
      title: 'What Is Skill Score?',
      mSiteFileName: MSITE_PAGES.POY_POINTS_HTP,
      goBackRoute: currentRouteName
    })
  }, [currentRouteName])

  const setIsInfoModalOpen = useRef(() => {
    updateIsListInfoModal1Open(true)
  }).current

  const isOpenInOtherScreen = isModal || calledFromPoyHomeScreen
  return (
    <ImageBackground
      source={getImage(calledFromPoyHomeScreen || isModal ? 'poy_leaderboard_info_home_bg' : 'poy_leaderboard_info_bg')}
      style={[styles.Container, !isOpenInOtherScreen && styles.MarginBottom10]}
      resizeMode={'cover'}
    >
      {isOpenInOtherScreen && (
        <>
          <CustomImage source={getImage('image_header_gradient_bg')} style={styles.HeaderGradient} resizeMode="stretch" />
          <CustomText style={styles.TopText}>{userListScreen.screenTitle}</CustomText>
        </>
      )}
      <View style={[styles.AvatarInfo, isOpenInOtherScreen && styles.AvatarInfoHome]}>
        <CustomView style={[styles.EndOnContainer, isOpenInOtherScreen && styles.MarginTop]}>
          <CustomImage style={styles.EndOnClock} tintColor={colors.palette.grey909} source={getImage('poy_leaderboard_clock')} />
          <CustomText style={styles.EndOnText}>{poyLeaderboardConfig?.endInTitle}</CustomText>
          <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
          <CustomView style={styles.EndOnDot} />
          <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endDate, DATE_FORMAT.hh_mm_A)}</CustomText>
        </CustomView>
        <CustomTouchableOpacity
          style={styles.AvatarInfoView}
          activeOpacity={0.9}
          onPress={() => onPressHandler(topUsers?.userId, topUsers?.username)}
        >
          <AvatarInfo avatar={topUsers} />
          <CustomFastText style={styles.UserNameText}>{topUsers?.username}</CustomFastText>
          <CustomFastText style={styles.StateText}>{topUsers?.location}</CustomFastText>
        </CustomTouchableOpacity>

        <ImageBackground resizeMode={'contain'} source={getImage('poy_leaderboard_first_prize_info')} style={styles.FirstInfoContainer}>
          <CustomView style={styles.RowStyle}>
            <CustomImage style={styles.GraphIcon} source={getImage('poy_leaderboard_graph')} />
            <CustomView>
              <CustomView style={styles.RowStyle}>
                <CustomFastText style={styles.PoyInfoTitle}>{userListScreen?.tablePointsTitle}</CustomFastText>
                <CustomTouchableOpacity onPress={onSkillScoreHelperPress} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
                  <Icon name={'info-icon-cashier'} size={14} style={styles.InfoPointsIcon} color={colors.palette.greyA2}  />
                </CustomTouchableOpacity>
              </CustomView>
              <CustomView style={styles.RowStyle}>
                <CustomFastText style={styles.PoyInfoValue}>{topUsers?.points}</CustomFastText>
                <UpDownArrow jumpValue={topUsers?.scoreJump} />
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.CellSeparatorView}>
            <CustomImage source={getImage('poy_leaderboard_vertical_line')} style={styles.CellSeparator} />
          </CustomView>
          <CustomView style={styles.RowStyle}>
            <CustomImage style={styles.GraphIcon} source={getImage('poy_leaderboard_money_icon')} />
            <CustomView>
              <CustomView style={styles.RowStyle}>
                <CustomFastText style={styles.PoyInfoTitle}>{userListScreen?.tablePrizeTitle}</CustomFastText>
                <CustomTouchableOpacity onPress={setIsInfoModalOpen} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
                  <Icon name={'info-icon-cashier'} size={14} style={styles.InfoPointsIcon} color={colors.palette.greyA2}  />
                </CustomTouchableOpacity>
              </CustomView>
              <CustomView style={styles.RowStyle}>
                <CustomFastText style={styles.PoyInfoValue}>
                  {translate('common.rupee')}
                  {convertNumberToCommasKLC(String(topUsers?.prize || '0')?.split(' ')[0], true, false)}
                </CustomFastText>
              </CustomView>
            </CustomView>
          </CustomView>
        </ImageBackground>
      </View>
    </ImageBackground>
  )
})
