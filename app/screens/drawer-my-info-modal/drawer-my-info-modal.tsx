import React, { useCallback, useMemo, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity, IconAvatar, LoadProgress, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { AVATAR_BASE_RADIUS, makeStyles } from './drawer-my-info-modal.styles'
import { AvatarImageType, Device, getAvatarImage } from '@utils'
import { BlurView } from '@react-native-community/blur'
import { AllAvatarImages } from '../../utils/load-images/images-avatars'

export interface DrawerMyInfoModalProps {
  route?: any
}

const Footer = ({ disabled, onChangePress }) => {

  const Container = Device.isIOS ? BlurView : View

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <Container style={styles.Footer} blurType={'extraDark'} blurAmount={10}>
      <CustomTouchableOpacity
        disabled={disabled}
        style={[styles.ButtonContainer, disabled && styles.DisabledButtonContainer]}
        onPress={onChangePress}
      >
        <CustomText style={styles.ButtonText}>Change Avatar</CustomText>
      </CustomTouchableOpacity>
    </Container>
  )
}

const COLUMNS = Math.floor(Device.screenWidth / (AVATAR_BASE_RADIUS + 24))

export const DrawerMyInfoModal: React.FunctionComponent<DrawerMyInfoModalProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const store = useStores()
  const navigation = useNavigation()

  const { isUpdatingProfileDetails } = store.UserStore
  const disabledAvatars = store.AppStaticConfigStore.userAvatarConfig.disabledAvatars
  const currentAvatarImage = store.AuthStore.avatarImage

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState<AvatarImageType>(currentAvatarImage)

  const availableIcons: AvatarImageType[] = useMemo(() => {
    return (
      [...AllAvatarImages]
        .filter((avatarImageType: AvatarImageType) => avatarImageType.startsWith('image_avatar_'))
        .filter((avatarImageType: AvatarImageType) => !disabledAvatars.length || !disabledAvatars.includes(Number(avatarImageType.replace('image_avatar_', ''))))
    )
  }, [disabledAvatars])

  const onBackButtonPress = useRef(() => {
    goBackRoute && navigation.goBack()
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }).current

  const renderItem = useCallback(({ item }) => {
    const isSelected = currentSelectedIcon === item
    const onPress = () => { setCurrentSelectedIcon(item) }
    return (
      <CustomTouchableOpacity onPress={onPress} style={styles.AvatarContainer}>
         {isSelected ? <View style={styles.Overlay}/> : null}
        <IconAvatar showRing={isSelected} style={styles.AvatarImage} icon={item} />
      </CustomTouchableOpacity>
    )
  }, [currentSelectedIcon])

  const onChangePress = useCallback(async () => {
    const currentAvatarImage = store.AuthStore.avatarImage
    if (currentSelectedIcon !== currentAvatarImage) {
      const avatarId = Number(currentSelectedIcon.split('_')?.[2])
      await store.UserStore.updateProfileDetails({ avatar_img: avatarId })
      onBackButtonPress()
    }
  }, [currentSelectedIcon])

  return (
    <View style={styles.Container}>
      <CustomImage style={styles.SelectedAvatarBG} resizeMode={'cover'} source={getAvatarImage(currentSelectedIcon)} />
      {Device.isIOS
        ? <BlurView style={styles.BlurView} blurType={'extraDark'} blurAmount={10}/>
        : <View style={styles.BlurViewAndroid}/>
      }
      <ScreenHeader isModal={Device.isIOS} title={'Select Avatar'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer}/>
      {isUpdatingProfileDetails ? (<LoadProgress visible={true} absoluteCenter={true}/>) : null}
      <IconAvatar showRing={true} style={styles.SelectedAvatar} icon={currentSelectedIcon} />
      <FlatList
        data={availableIcons}
        renderItem={renderItem}
        numColumns={COLUMNS}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ListContainer}
      />
      <Footer disabled={currentSelectedIcon === currentAvatarImage} onChangePress={onChangePress} />
    </View>
  )
})
