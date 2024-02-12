import React, { ReactElement } from 'react'
import { View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { getAvatarIcon, images } from '@utils'

import { CustomImage, CustomImageBackground, CustomShadowedView, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './update-username-banner.styles'

interface UpdateUsernameTileViewProps {
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement
  PlotlineWidgetBottom: ReactElement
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
        <CustomText style={styles.ButtonTitle}>Keep current</CustomText>
      </CustomTouchableOpacity>
      <View style={styles.Divider} />
      <CustomTouchableOpacity onPress={onRightActionPress} style={styles.Button}>
        <CustomText style={styles.ButtonTitle}>Change username</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
}

const UsernameView = ({ userNickname }) => (
  <View style={styles.ContentContainer}>
    <CustomText style={styles.ChangeUsernameTitleText}>Hey, change your username?</CustomText>
    <View style={styles.UsernameContainer}>
      <View style={styles.UsernameBackground}>
        <CustomText style={styles.UsernameText}>{userNickname}</CustomText>
      </View>
      <CustomText style={styles.CurrentUsernameText}>Current username</CustomText>
    </View>
  </View>
)

export const UpdateUsernameBanner = observer((props: UpdateUsernameTileViewProps) => {
  const { containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props
  const navigation = useNavigation()
  const store = useStores()

  const { userNickname = '' } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore

  const onContainerPress = () => navigation.navigate('DrawerMyInfo')

  if (isUsernameChangeAllowed && userNickname) {
    return (
      <>
        {PlotlineWidgetTop}
        <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onContainerPress} activeOpacity={0.8}>
          <CustomShadowedView style={styles.MainContainer}>
            <CustomImageBackground source={images.update_username_background} style={styles.BackgroundImage} resizeMode={'cover'}>
              <View style={styles.SubContainer}>
                <CustomImageBackground source={images.update_username_avatar_background} style={styles.AvatarBackgroundImage}>
                  <CustomImage source={images[getAvatarIcon(store.AuthStore.avatarId)]} style={styles.AvatarImage}/>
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
