import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomImageBackground, CustomScrollView, CustomText, CustomView, ScreenHeader } from '@components'
import { BAAZI_CARE_TIPS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import React, { useState } from 'react'
import { Keyboard } from 'react-native'
import { RaiseARequest } from '../../components/raise-a-request/raise-a-request.tsx'
import { styles } from './baazi-care.style.tsx'
interface BlockInterface {
  image: string
  description: string
  index: number
}
const baaziCareTips = BAAZI_CARE_TIPS
const Block: React.FC<BlockInterface> = (props: BlockInterface) => {
  const { image, description, index } = props
  return (
    <CustomView style={[styles.Block, index != baaziCareTips.length - 1 && styles.BorderBottomWidth]}>
      <CustomImage source={getImage(image)} style={styles.Image} />
      <CustomView style={styles.BlockTextContainer}>
        <CustomText style={styles.BlockText}>{description}</CustomText>
      </CustomView>
    </CustomView>
  )
}

export const BaaziCare: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const store = useStores()
  const { updateConcernMessage } = store.ResponsibleGamingStore.BaaziCareStore
  const navigation = useNavigation()
  const onBackButtonPress = (): void => {
    navigation.goBack()
  }
  const handlePress = (): void => {
    setIsModalVisible(true)
  }
  return (
    <>
      <CustomView style={styles.flex}>
        <ScreenHeader onBackButtonPress={onBackButtonPress} />
        <CustomImageBackground source={getImage('baazi_care_gradient')} style={styles.HeaderContainer} resizeMode={'stretch'}>
          <CustomText style={styles.Heading}>{'Baazi Care'}</CustomText>
          <CustomText style={styles.Description}>{'Get expert help to regain emotional balance\nand rebuild healthy gaming habits.'}</CustomText>
        </CustomImageBackground>
        <CustomView style={[styles.MainContainer, styles.flex]}>
          <CustomScrollView showsVerticalScrollIndicator={false} bounces={false} overScrollMode="never">
            <CustomView style={styles.Container}>
              <CustomView>
                <CustomText style={styles.PrimaryText}>Get Expert Help!</CustomText>
                <CustomText style={styles.SecondaryText}>
                  Our Baazi Care counselors are here to help you maintain your gaming well-being on and off the felts.
                </CustomText>
              </CustomView>
              <CustomView style={styles.InfoContainer}>
                {baaziCareTips.map((tip, index) => (
                  <Block key={tip.id} image={tip.image} description={tip.description} index={index} />
                ))}
              </CustomView>
            </CustomView>
          </CustomScrollView>
          <CustomView>
            <CustomButton
              title={'Raise a Request'}
              containerStyle={styles.ButtonContainer}
              titleStyle={styles.ButtonText}
              onPress={handlePress}
            />
            <CustomText style={styles.InfoText}>Our experts will reach you out for Support</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <RaiseARequest
        isVisible={isModalVisible}
        onModalHide={() => {
          setIsModalVisible(false)
          Keyboard.dismiss()
          updateConcernMessage('')
        }}
        placeHolders={{
          heading: 'Request received. Our team will respond in 24 hours.',
          subHeading: ''
        }}
        enableBackdrop
      />
    </>
  )
}
