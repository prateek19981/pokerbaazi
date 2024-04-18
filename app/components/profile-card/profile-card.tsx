import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { palette, useTheme } from '@theme'

import { CustomPressable, CustomText } from '../custom-native-components'
import { CardView } from '../card-view'
import { IconAvatar } from '../icon-avatar'
import { Icon } from '../icon'

import { makeStyles } from './profile-card.styles'

interface ProfileCardProps {
  containerStyle?: any
}

export const ProfileCard: FunctionComponent<ProfileCardProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle } = props

  const navigation = useNavigation()
  const store = useStores()
  const { avatarImage, activeAvatar, avatarExternalImage, userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  let helperText1 = personalInformation?.mobile
  if (personalInformation?.email) {
    helperText1 += ` - ${personalInformation.email}`
  }

  const onPressMyInfo = useRef(() => navigation.navigate('DrawerMyInfo')).current

  return (
    <CustomPressable onPress={onPressMyInfo} key={'profile-card'}>
      <CardView style={[styles.ProfileContainer, containerStyle]}>
        <View style={styles.ProfileAvatarInformationContainer}>
          <View style={styles.ProfileAvatarContainer}>
            <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar = {activeAvatar} avatarExternalImage={avatarExternalImage} />
          </View>
          <View style={styles.ProfileInformationContainer}>
            <CustomText style={styles.UserNickName}>{userNickname}</CustomText>
            <CustomText ellipsizeMode='tail' numberOfLines={1} style={styles.UserNickNameHelper}>
              {helperText1}
            </CustomText>
            <CustomText style={styles.UserNickNameHelper}>Profile Information, Account Security</CustomText>
          </View>
        </View>
        <View style={styles.ProfileArrowContainer}>
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
        </View>
      </CardView>
    </CustomPressable>
  )
})
