import React, { useCallback, useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Button, CardView, CustomTouchableOpacity, IconAvatar, icons, LoadProgress, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './drawer-my-info-modal.styles'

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

  const onBackButtonPress = () => {
    goBackRoute && navigation.goBack()
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(authDetails.avatarImage)

  const getLeftComponent = useCallback(() => (
    <CustomTouchableOpacity onPress={onBackButtonPress}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  ), [])

  const updateIcon = async () => {
    if (currentSelectedIcon !== authDetails.avatarImage) {
      const avatarId = Number(currentSelectedIcon.split('_')?.[2])
      await store.UserStore.updateProfileDetails({ avatar_img: avatarId })
      onBackButtonPress()
    }
  }

  const Footer = useCallback(() => {
    return (
      <CardView style={styles.Footer}>
        <Button
          title="APPLY"
          type="solid"
          disabled={currentSelectedIcon === authDetails.avatarImage}
          buttonStyle={styles.ButtonContainer}
          titleStyle={styles.ButtonText}
          onPress={updateIcon}
          containerStyle={styles.ButtonRadius}
        />
      </CardView>
    )
  }, [currentSelectedIcon, isDark])

  const Overlay = useRef(() => {
    return (
      <>
        <View style={styles.Overlay}/>
        <Icon name={'tick'} size={50} style={styles.TickIcon}/>
      </>
    )
  }).current

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Select Avatar'} leftComponent={getLeftComponent()} onBackButtonPress={onBackButtonPress}/>
      {isUpdatingProfileDetails ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>) : null}
      <ScrollView contentContainerStyle={styles.IconContainer} style={styles.IconContentContainer}>
        {availableIcons.map((icon) => (
          <CustomTouchableOpacity
            key={icon}
            style={styles.Icon}
            onPress={() => setCurrentSelectedIcon(icon)}
          >
            {currentSelectedIcon === icon ? <Overlay/> : null}
            <IconAvatar style={styles.AvatarImage} icon={icon} />
          </CustomTouchableOpacity>))}
      </ScrollView>
      <Footer/>
    </View>
  )
})
