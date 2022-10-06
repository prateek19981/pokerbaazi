import React, { useCallback, useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomPressable, CustomText, CustomTouchableOpacity, IconAvatar, icons, LoadProgress, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './drawer-my-info-modal.styles'
import { Device } from '@utils'

export interface DrawerMyInfoModalProps {
  route?: any
}

export const DrawerMyInfoModal: React.FunctionComponent<DrawerMyInfoModalProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const store = useStores()
  const navigation = useNavigation()

  const { isUpdatingProfileDetails } = store.UserStore
  const authDetails = store.AuthStore
  const disabledAvatars = store.AppStaticConfigStore.userAvatarConfig.disabledAvatars

  const availableIcons = useMemo(() => {
    return Object.keys(icons).filter(iconKey => !disabledAvatars.length || !disabledAvatars.includes(Number(iconKey.replace('image_avatar_', ''))))
  }, [disabledAvatars])

  const onBackButtonPress = useRef(() => {
    goBackRoute && navigation.goBack()
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }).current

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(authDetails.avatarImage)

  const updateIcon = async () => {
    if (currentSelectedIcon !== authDetails.avatarImage) {
      const avatarId = Number(currentSelectedIcon.split('_')?.[2])
      await store.UserStore.updateProfileDetails({ avatar_img: avatarId })
      onBackButtonPress()
    }
  }

  const LeftComponent = useMemo(() => (
    <CustomTouchableOpacity onPress={onBackButtonPress}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  ), [])

  const Footer = useCallback(() => {
    const disabled = currentSelectedIcon === authDetails.avatarImage
    return (
      <CardView style={styles.Footer}>
        <CustomPressable
          disabled={disabled}
          animated={true}
          style={disabled ? [styles.ButtonContainer, styles.DisabledButtonContainer] : styles.ButtonContainer}
          onPress={updateIcon}
        >
          <CustomText style={styles.ButtonText}>Change Avatar</CustomText>
        </CustomPressable>
      </CardView>
    )
  }, [currentSelectedIcon, isDark])

  const Overlay = useMemo(() => {
    return (
      <>
        <View style={styles.Overlay}/>
        <View style={styles.OverlayView}>
          <Icon name={'tick'} size={22} style={styles.TickIcon}/>
        </View>
      </>
    )
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader isModal={Device.isIOS} title={'Select Avatar'} leftComponent={LeftComponent} onBackButtonPress={onBackButtonPress}/>
      {isUpdatingProfileDetails ? (<LoadProgress visible={true} absoluteCenter={true}/>) : null}
      <ScrollView contentContainerStyle={styles.IconContainer}>
        {availableIcons.map((icon) => (
          <CustomTouchableOpacity key={icon} style={styles.Icon} onPress={() => setCurrentSelectedIcon(icon)}>
            {currentSelectedIcon === icon ? Overlay : null}
            <IconAvatar style={styles.AvatarImage} icon={icon} />
          </CustomTouchableOpacity>)
        )}
      </ScrollView>
      <Footer/>
    </View>
  )
})
