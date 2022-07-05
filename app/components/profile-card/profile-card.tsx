import React, { FunctionComponent } from 'react'
import { Text, View } from 'react-native'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CardView } from '../card-view'
import { IconAvatar } from '../icon-avatar'
import { Icon, palette, useTheme } from '@theme'
import { useStores } from '@models'
import { makeStyles } from './profile-card.styles'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

interface ProfileCardProps {
  containerStyle?: any
}

export const ProfileCard: FunctionComponent<ProfileCardProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle } = props

  const navigation = useNavigation()
  const store = useStores()
  const { avatarImage, userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  let helperText1 = personalInformation?.mobile
  if (personalInformation?.email) {
    helperText1 += ` - ${personalInformation.email}`
  }

  return (
    <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerMyInfo')} key={'profile-card'}>
      <CardView style={[styles.ProfileContainer, containerStyle]}>
        <View style={styles.ProfileAvatarInformationContainer}>
          <View style={styles.ProfileAvatarContainer}>
            <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
          </View>
          <View style={styles.ProfileInformationContainer}>
            <Text style={styles.UserNickName}>{userNickname}</Text>
            <Text ellipsizeMode='tail' numberOfLines={1} style={styles.UserNickNameHelper}>
              {helperText1}
            </Text>
            <Text style={styles.UserNickNameHelper}>Profile Information, Account Security</Text>
          </View>
        </View>
        <View style={styles.ProfileArrowContainer}>
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
        </View>
      </CardView>
    </CustomTouchableOpacity>
  )
})
