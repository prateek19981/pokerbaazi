import { CustomImage, CustomScrollView, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { FunctionComponent, useState } from 'react'
import { makeStyles } from './pt-faq.styles'
import { getImage } from '@assets'
import { useStores } from '@models'

export const PtFaq: FunctionComponent = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { ptFaqSections } = store.AppStaticConfigStore?.personalisedTargetConfig || {}

  const [showIndex, setShowIndex] = useState(-1)

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader />
      <CustomView style={styles.HeaderContainer}>
        <CustomView style={styles.Flex1}>
          <CustomText style={styles.HeaderText}>{'My Missions'}</CustomText>
          <CustomText style={styles.HeaderSubText}>{'Frequently Asked Questions'}</CustomText>
        </CustomView>
        <CustomImage source={getImage('image_pt_faq_icon')} style={styles.FaqIcon} resizeMode={'stretch'} />
      </CustomView>
      <CustomScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollViewContentContainer}>
        {ptFaqSections?.map((item, index) => (
          <CustomShadowedView key={item.id} style={styles.ItemContainer}>
            <CustomText style={styles.Title}>{item.title}</CustomText>
            <CustomText style={styles.AnswerText} numberOfLines={showIndex !== index ? 2 : undefined}>{item.content}</CustomText>
            {showIndex !== index && <CustomTouchableOpacity style={styles.KnowMoreButton} onPress={() => setShowIndex(index)}>
              <CustomText style={styles.KnowMoreText}>{'Know more'}</CustomText>
            </CustomTouchableOpacity>}
          </CustomShadowedView>
        ) )}
      </CustomScrollView>
    </CustomView>
  )
})
