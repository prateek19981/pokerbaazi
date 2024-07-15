import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { images } from '@utils'

import { CustomFastText, CustomImage, CustomImageBackground, CustomShadowedView, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './update-username-banner.styles'
import { getAvatarIcon } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

interface UpdateUsernameTileViewProps {
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
}

const BannerFooter = () => {
  const navigation = useNavigation()
  const store = useStores()

  const onLeftActionPress = () => {
    store.UserStore.setNewUsername(store.AuthStore.userNickname)
    store.UserStore.setUsernameUpdateConfirmationVisible(true)
  }
  const onRightActionPress = () => {
    navigation.navigate('DrawerMyInfo')
  }

  return (
    <View style={styles.FooterContainer}>
      <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.Button}>
        <CustomFastText style={styles.ButtonTitle}>Keep current</CustomFastText>
      </CustomTouchableOpacity>
      <View style={styles.Divider} />
      <CustomTouchableOpacity onPress={onRightActionPress} style={styles.Button}>
        <CustomFastText style={styles.ButtonTitle}>Change username</CustomFastText>
      </CustomTouchableOpacity>
    </View>
  )
}

const UsernameView = ({ userNickname }) => (
  <View style={styles.ContentContainer}>
    <CustomFastText style={styles.ChangeUsernameTitleText}>Hey, change your username?</CustomFastText>
    <View style={styles.UsernameContainer}>
      <View style={styles.UsernameBackground}>
        <CustomFastText style={styles.UsernameText} numberOfLines={1} ellipsizeMode={'tail'}>{userNickname}</CustomFastText>
      </View>
      <CustomFastText style={styles.CurrentUsernameText}>Current username</CustomFastText>
    </View>
  </View>
)

export const UpdateUsernameBanner = observer((props: UpdateUsernameTileViewProps) => {
  const { containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props
  const navigation = useNavigation()
  const store = useStores()

  const { userNickname = '', avatarId, activeAvatar, avatarExternalImage } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore

  const onContainerPress = () => navigation.navigate('DrawerMyInfo')

  const imageSource = activeAvatar === ACTIVE_AVATAR.INTERNAL ? images[getAvatarIcon(avatarId)] : { uri: avatarExternalImage }

  if (isUsernameChangeAllowed && userNickname) {
    return (
      <>
        {PlotlineWidgetTop}
        <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onContainerPress} activeOpacity={0.8}>
          <CustomShadowedView style={styles.MainContainer}>
            <CustomImageBackground source={images.update_username_background} style={styles.BackgroundImage} contentFit={'cover'}>
              <View style={styles.SubContainer}>
                <CustomImageBackground source={images.update_username_avatar_background} style={styles.AvatarBackgroundImage}>
                  <CustomImage source={imageSource} style={styles.AvatarImage}/>
                </CustomImageBackground>
                <UsernameView userNickname={userNickname}/>
              </View>
              <BannerFooter/>
            </CustomImageBackground>
          </CustomShadowedView>
        </CustomTouchableOpacity>
        {PlotlineWidgetBottom}
      </>
    )
  }

  return null

})
