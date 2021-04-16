import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { Button } from 'react-native-elements'

import { styles } from './drawer-my-info-modal.styles'
import { CardView, IconAvatar, icons, LoadProgress, ScreenHeader, useToaster } from '@components'
import { colors, Icon } from '@theme'

import { useStores } from '@models'

const ScreenID = 'MyProfileModal'

export interface DrawerMyInfoModalProps {
  route?: any
}

/**
 * Describe your component here
 */
export const DrawerMyInfoModal: React.FunctionComponent<DrawerMyInfoModalProps> = observer(({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams

  const rootStore = useStores()
  const navigation = useNavigation()

  const {
    personalInformation,
    updateProfileDetails,
    isUpdatingProfileDetails,
  } = rootStore.UserStore
  const authDetails = rootStore.AuthDetails

  const onBackButtonPress = () => {
    navigation.goBack()
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(personalInformation.avatarImg)

  /**
   * Will show messages for given key thrown by API call
   * */
  // useToaster(ScreenID, rootStore.UserStore)

  const getLeftComponent = useCallback(() => (
    <TouchableOpacity activeOpacity={0.6} onPress={onBackButtonPress}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  ), [])

  const updateIcon = async (value) => {
    if (value !== personalInformation.avatarImg) {
      await updateProfileDetails(ScreenID, { 'avatar_img': value.split('-')[1] }, (profileDetails) => {
        authDetails.setAvatarIcon(parseInt(profileDetails.personalInformation?.avatarImg.split('-')[1]))
      })
      navigation.goBack()
    }
  }

  const renderFooter = useCallback(() => {
    return (
      <CardView style={styles.Footer}>
        <Button
          title= {'APPLY'}
          type="solid"
          disabled={currentSelectedIcon === personalInformation.avatarImg}
          buttonStyle={styles.ButtonContainer}
          titleStyle={styles.ButtonText}
          onPress={updateIcon.bind(null, currentSelectedIcon)}
          containerStyle={styles.ButtonRadius}
        />
        {/* <TouchableOpacity */}
        {/*  disabled={currentSelectedIcon === personalInformation.avatarImg} */}
        {/*  activeOpacity={0.6} */}
        {/*  style={styles.ButtonContainer} */}
        {/*  onPress={updateIcon.bind(null, currentSelectedIcon)} */}
        {/* > */}
        {/*  <Text style={styles.ButtonText}>APPLY</Text> */}
        {/* </TouchableOpacity> */}
      </CardView>
    )
  }, [currentSelectedIcon])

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
      {isUpdatingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      <ScrollView contentContainerStyle={styles.IconContainer} style={styles.IconContentContainer}>
        {Object.keys(icons).map((icon, index) => (
          <TouchableOpacity activeOpacity={0.6}
            key={icon}
            style={styles.Icon}
            onPress={selectedIconHandler.bind(null, icon)}>
            {renderOverlay(icon)}
            <IconAvatar style={styles.AvatarImage} icon={icon} />
          </TouchableOpacity>))}
      </ScrollView>
      {renderFooter()}
    </View>
  )
})
