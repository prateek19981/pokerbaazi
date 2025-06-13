import { useStores } from '@models'
import React, { FC } from 'react'
import { styles } from './psl-home.styles'
import { CustomImage, CustomText, CustomView, ReanimatedScrollView } from '@components'
import { getImage } from '@assets'
import { PSLMoreInfo } from './components/psl-more-info'
import Reanimated, { useAnimatedRef, useAnimatedScrollHandler } from 'react-native-reanimated'
import { PSLTabScreenProps } from './psl-tab-screen.props'
import { PSL_HOME_BANNER_HEIGHT } from '@constants'
import { customClampNumWorklet } from './helpers'

type UspTileItem = {
  title: string
  description: string
  image: string
}

export const PSLAbout: FC<PSLTabScreenProps> = (props) => {
  const { scrollY } = props
  const store = useStores()
  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const pslHome = store.AppStaticConfigStore.pslConfig?.pslHome
  const disclaimerText = pslHome?.pslDisclaimer ?? ''
  const aboutConfig = pslHome?.aboutPSL ?? {}

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = customClampNumWorklet(y, 0, PSL_HOME_BANNER_HEIGHT)
  })

  const renderTiles = (item: UspTileItem, index: number): React.JSX.Element => (
    <CustomView key={index.toString()}>
      <CustomView style={styles.AboutUspDivider} />
      <CustomView style={styles.AboutUspTile}>
        <CustomImage style={styles.AboutUspImage} source={getImage(item.image)} />
        <CustomView style={styles.AboutUspTitleContent}>
          <CustomText style={styles.AboutUspTitle}>{item.title}</CustomText>
          <CustomText style={styles.AboutUspDesc}>{item.description}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )

  const renderSecondaryTiles = (item: UspTileItem, index: number): React.JSX.Element => (
    <CustomView key={`${index.toString()}_sec`}>
      <CustomView style={styles.AboutUspDivider} />
      <CustomView style={styles.AboutUspSecondaryTile}>
        <CustomImage style={styles.AboutUspImage} source={getImage(item.image)} />
        <CustomView style={styles.AboutUspTitleContent}>
          <CustomText style={styles.AboutUspTitle}>{item.title}</CustomText>
          <CustomText style={styles.AboutUspDesc}>{item.description}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )

  return (
    <ReanimatedScrollView
      bounces={false}
      nestedScrollEnabled={true}
      ref={scrollRef}
      style={styles.Container}
      showsVerticalScrollIndicator={false}
      onScroll={onScrollListener}
      contentContainerStyle={styles.ContentContainer}
    >
      <CustomView style={styles.AboutWrap}>
        <CustomText style={styles.AboutTitle}>{aboutConfig.title}</CustomText>
        <CustomView style={styles.AboutUspContainer}>{aboutConfig.tiles?.map?.(renderTiles)}</CustomView>
      </CustomView>
      <CustomView style={styles.AboutSecondaryWrap}>
        <CustomText style={styles.AboutTitle}>{aboutConfig.secondaryTitle}</CustomText>
        <CustomView style={styles.AboutUspContainer}>{aboutConfig.secondaryTiles?.map?.(renderSecondaryTiles)}</CustomView>
      </CustomView>
      <PSLMoreInfo />
      <CustomView style={styles.AboutWrap}>
        <CustomText style={styles.DisclaimerTitle}>{'*Disclaimer'}</CustomText>
        <CustomText style={styles.Disclaimer}>{disclaimerText}</CustomText>
      </CustomView>
    </ReanimatedScrollView>
  )
}
