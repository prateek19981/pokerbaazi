import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomImage, CustomText, CustomView, CustomShadowedView, CustomTouchable } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './ofc-block.style'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'
import { useStores } from '@models'
import { addRupeeSymbolToStack } from '@constants'

interface OfcBlockProps {
  imageName: string
  blinds?: string
  ofcPromotionName?: string
  ofcPromotionCategory?: string
}

export const OfcBlock: React.FunctionComponent<OfcBlockProps> = observer((props) => {
  const { colors } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const { imageName, blinds, ofcPromotionName, ofcPromotionCategory } = props
  const handlePress = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_STAKES_CLICKED, store.AuthStore, {
      stack_category: ofcPromotionCategory,
      points: blinds,
    })
    navigation.navigate('OfcPromotionScreen', { selectedCategory: ofcPromotionCategory })
  }

  return (
    <CustomTouchable onPress={handlePress}>
      <CustomShadowedView>
        <CustomView style={styles.Container}>
          <CustomView style={styles.BlindsContainer}>
            <CustomImage source={getImage(imageName)} style={styles.MainIcon} />
            <CustomView style={styles.BlindsTextContainer}>
              <CustomText style={styles.BlindNameText}>{ofcPromotionName}</CustomText>
              <CustomView style={styles.BindsPointsContainer}>
                <CustomImage source={getImage('blinds_icon')} style={styles.BlindIcon} />
                <CustomText style={styles.BlindValueText}>{`${addRupeeSymbolToStack(blinds)} per point`}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomImage source={getImage('image_ofc_right_arrow')} style={styles.ArrowIcon} />
        </CustomView>
      </CustomShadowedView>
    </CustomTouchable>
  )
})
