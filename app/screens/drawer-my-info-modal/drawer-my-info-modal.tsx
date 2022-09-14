import React, { useCallback, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Button, CardView, CustomTouchableOpacity, IconAvatar, icons, LoadProgress, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './drawer-my-info-modal.styles'

const screenId = 'MyProfileModal'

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

  const avatarId = Number(authDetails.avatarImage.split('-')[1])
  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(avatarId)

  const getLeftComponent = useCallback(() => (
    <CustomTouchableOpacity onPress={onBackButtonPress}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  ), [])

  const updateIcon = async (value) => {
    if (value !== avatarId) {
      await store.UserStore.updateProfileDetails(screenId, { 'avatar_img': value }, (profileDetails) => {
        authDetails.setAvatarIcon(profileDetails.personalInformation?.avatarImg)
      })
      onBackButtonPress()
    }
  }

  const renderFooter = useCallback(() => {
    return (
      <CardView style={styles.Footer}>
        <Button
          title="APPLY"
          type="solid"
          disabled={currentSelectedIcon === avatarId}
          buttonStyle={styles.ButtonContainer}
          titleStyle={styles.ButtonText}
          onPress={updateIcon.bind(null, currentSelectedIcon)}
          containerStyle={styles.ButtonRadius}
        />
      </CardView>
    )
  }, [currentSelectedIcon, isDark])

  const selectedIconHandler = (icon) => {
    setCurrentSelectedIcon(icon)
  }

  const renderOverlay = useCallback((value) => {
    return (
      <>
        {currentSelectedIcon === value && <>
          <View style={styles.Overlay}/>
          <Icon name={'tick'} size={50} style={styles.TickIcon}/>
        </>
        }
      </>
    )
  }, [currentSelectedIcon])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Select Avatar'} leftComponent={getLeftComponent()} onBackButtonPress={onBackButtonPress}/>
      {isUpdatingProfileDetails ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>) : null}
      <ScrollView contentContainerStyle={styles.IconContainer} style={styles.IconContentContainer}>
        {availableIcons.map((icon) => (
          <CustomTouchableOpacity
            key={icon}
            style={styles.Icon}
            onPress={selectedIconHandler.bind(null, Number(icon.split('-')[1]))}>
            {renderOverlay(Number(icon.split('-')[1]))}
            <IconAvatar style={styles.AvatarImage} icon={icon} />
          </CustomTouchableOpacity>))}
      </ScrollView>
      {renderFooter()}
    </View>
  )
})
