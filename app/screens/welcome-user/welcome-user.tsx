import { CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { images } from '@utils'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent } from 'react'
import { View } from 'react-native'
import { styles } from './welcome-user.styles'
import mainArrowLottie from './assets/main-arrow.json'

interface WelcomeUserProps {}

export const WelcomeUser: FunctionComponent<WelcomeUserProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { setProPlayerStatus } = store.AppStateStore

  const navigateTo = () => {
    navigation.navigate('LoadingExperience', { disableAnimation: true, swipeEnabled: false })
  }

  const handleProUserStatus = () => {
    setProPlayerStatus(true)
    navigateTo()
  }

  const handleBegUserStatus = () => {
    setProPlayerStatus(false)
    navigateTo()
  }

  return (
    <CustomImageBackground source={images['welcome_page']} style={styles.Container}>
      <CustomText style={styles.WelcomeText}>{translate('tutorial.welcome')}</CustomText>
      <CustomImage source={images['image_pokerbaazi']} style={styles.PokerbaaziImage} resizeMode={'contain'} />
      <CustomText style={styles.UnderstandPokerText}>{translate('tutorial.understandPoker')}</CustomText>
      <CustomLottieView style={styles.MainArrowLottie} source={mainArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />

      <View style={styles.Flex}>
        <View>
          <CustomImage source={images['pro_player_avatar']} style={styles.ProPlayerAvatar} resizeMode={'contain'} />
          <CustomTouchableOpacity style={styles.ZIndex} activeOpacity={1} onPress={handleProUserStatus}>
            <CustomImageBackground source={images['pro_player_button']} style={styles.ProPlayerButton} resizeMode={'contain'}>
              <CustomText style={styles.ButtonText}>{translate('tutorial.pro')}</CustomText>
              <CustomImage source={images['arrow_select']} style={styles.ArrowNext} resizeMode={'contain'} />
            </CustomImageBackground>
          </CustomTouchableOpacity>
        </View>
        <View>
          <CustomImage source={images['beg_player_avatar']} style={styles.BegPlayerAvatar} resizeMode={'contain'} />
          <CustomTouchableOpacity style={styles.ZIndex} activeOpacity={1} onPress={handleBegUserStatus}>
            <CustomImageBackground source={images['beg_player_button']} style={styles.BegPlayerButton} resizeMode={'contain'}>
              <CustomText style={styles.ButtonText}>{translate('tutorial.beg')}</CustomText>
              <CustomImage source={images['arrow_select']} style={styles.ArrowNext} resizeMode={'contain'} />
            </CustomImageBackground>
          </CustomTouchableOpacity>
        </View>
      </View>
    </CustomImageBackground>
  )
})
