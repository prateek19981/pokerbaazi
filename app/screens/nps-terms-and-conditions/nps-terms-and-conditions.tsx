import { CustomImage, CustomText, ScreenHeader } from '@components'
import { TNC_LIST } from '@constants'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { images, ScrollView } from '@utils'
import React, { observer } from 'mobx-react-lite'
import { Fragment, FunctionComponent, useRef, useCallback } from 'react'
import { View, BackHandler } from 'react-native'
import { styles } from './nps-terms-and-conditions.styles'

interface NpsTermsAndConditionsProps {}

const SubTitle = ({ subTitle }) => {
  if (!subTitle) return null
  return (
    <View style={styles.Margin}>
      {subTitle.map((item) => (
        <View style={[styles.Flex, styles.SubTitle]} key={item.id}>
          {!item.hideBullets && <CustomImage style={styles.ElipseImage} source={images['image_empty_circle']} resizeMode={'contain'} />}
          <CustomText key={item.id} style={styles.TnCText}>
            {item.title}
          </CustomText>
        </View>
      ))}
    </View>
  )
}

export const NpsTermsAndConditions: FunctionComponent<NpsTermsAndConditionsProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const onBackButtonPress = useRef(() => {
    store.AppStateStore.setShowNpsShortVideo(true)
    navigation.goBack()
  }).current

  useFocusEffect(
    useCallback(() => {
      const onHardwareBackButtonPress = () => {
        onBackButtonPress()
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onHardwareBackButtonPress)

      return () => BackHandler.removeEventListener('hardwareBackPress', onHardwareBackButtonPress)
    }, []),
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'NPS: Terms & Conditions'} onBackButtonPress={onBackButtonPress} />
      <ScrollView style={styles.ScrollViewContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.TnCContainer}>
          {TNC_LIST.map((item) => (
            <Fragment key={item.id}>
              <View style={styles.Flex}>
                {!item.showBullets && <CustomImage style={styles.ElipseImage} source={images['image_ellipses']} resizeMode={'contain'} />}
                <CustomText key={item.id} style={[styles.TnCText, item.showBullets && styles.marginLeft13]}>
                  {item.title}
                </CustomText>
              </View>
              <SubTitle subTitle={item.subTitle} />
            </Fragment>
          ))}
        </View>
      </ScrollView>
    </View>
  )
})
