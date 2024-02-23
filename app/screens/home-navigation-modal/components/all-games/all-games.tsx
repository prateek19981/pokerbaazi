import React, { memo, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomHorizontalList, CustomImage, CustomLottieView, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate, delay, Device } from '@utils'
import { useStores } from '@models'

import { IMAGE_HEIGHT, IMAGE_WIDTH, makeStyles } from './all-games.styles'
import { BlurView } from '@react-native-community/blur'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { FlatList } from 'react-native-gesture-handler'
import { Lotties } from '@assets'

export interface AllGamesProps {
  allGamesSections: any[]
  hideModal: FunctionType
}

const showBlur = Device.isIOS
const showAnimation = Device.isIOS
const blurType = showBlur ? "xlight" : "light"
const ReanimatedFlatList = showAnimation ? Reanimated.createAnimatedComponent(FlatList) : FlatList

export const AllGamesComponent: React.FunctionComponent<AllGamesProps> = (props) => {
  const navigation: any = useNavigation()
  const store = useStores()

  const { allGamesSections, hideModal } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onItemPress = useRef(async (item: DeeplinkNavigationDataType) => {
    hideModal()
    await delay(150)
    deeplinkNavigate(navigation, item, store, 'HomeNavigationModal')
  }).current

  const renderItem = useRef(({ item, section }) => {
    const extraParams = item.redirectionParams?.extraParams || {} as ExtraParamsType
    const width = Number(extraParams?.width || section.itemWidth || IMAGE_WIDTH)
    const height = Number(extraParams?.height || section.itemHeight || IMAGE_HEIGHT)
    const imageResizeMode = extraParams?.imageResizeMode || section.imageResizeMode || 'contain'
    return (
      <CustomTouchableOpacity
        testID={`HOME_NAVIGATION_MODAL_${item.redirectionParams.gameType}`}
        style={styles.GameTypeImageContainer}
        onPress={() => onItemPress(item) }
      >
        <CustomImage source={{ uri: item.imageUri }} style={{ width, height }} resizeMode={imageResizeMode} />
      </CustomTouchableOpacity>
    )
  }).current

  const renderMainItem = useRef(({ item: section }) => {
    if (!store.AppConfigStore[section.itemsKey]?.length) {
      return null
    }
    return (
      <View key={section.itemsKey} style={styles.SectionContainer}>
        <View style={styles.TitleContainer}>
          <CustomFastText style={styles.Text}>{section.mainTitle}</CustomFastText>
          {section.showNewTag
            ? <View style={styles.NewTagContainer}>
                <CustomLottieView source={Lotties.NewTag} style={styles.NewTagLottie} autoPlay={true} loop={true} speed={0.8} />
              </View>
            : null
          }
        </View>
        <CustomHorizontalList
          data={store.AppConfigStore[section.itemsKey] || []}
          renderItem={({ item }) => renderItem({ item, section }) }
          showIndicator={false}
          indicatorBackgroundColor={showBlur ? colors.palette.grey9FA : colors.scrollIndicatorBackgroundColor}
          contentContainerStyle={styles.SectionContentContainer}
          containerStyle={styles.SectionListContainerStyle}
        />
      </View>
    )
  }).current

  return (
    <View style={[styles.Container, showBlur && styles.ContainerBlur]}>
      {showBlur ? <BlurView blurType={blurType} blurAmount={5} blurRadius={10} style={styles.BlurView} /> : null}
      <View style={styles.Header}>
        <View style={styles.Nudge} />
        <CustomFastText style={styles.Title}>All Game Formats</CustomFastText>
      </View>
      <ReanimatedFlatList
        data={allGamesSections}
        renderItem={renderMainItem}
        entering={showAnimation ? FadeInDown.delay(125) : undefined}
        contentContainerStyle={styles.FlatListContainerStyle}
      />
    </View>
  )
}

export const AllGames = memo(AllGamesComponent)
