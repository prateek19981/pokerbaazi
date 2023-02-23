import { CustomImage, CustomText } from '@components'
import { NPS_PODIUM_BANNERS, NPS_PODIUM_RULES_LIST } from '@constants'
import { translate } from '@translate'
import { images } from '@utils'
import { animateTiming } from '../../../../screens/poker-tables/poker-table-view-new/blocks'
import React, { observer } from 'mobx-react-lite'
import { forwardRef, FunctionComponent, useEffect, useImperativeHandle } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './nps-podium-tab.styles'

interface NpsPodiumTabProps {
  banner?: any
  rules?: any
}

export const NpsPodiumTab = observer(
  forwardRef((props: NpsPodiumTabProps, ref) => {
    const { banner, rules } = props

    const BannerStyle = (index) =>
      useAnimatedStyle(() => {
        return {
          opacity: banner[index].value,
        }
      })

    const RulesStyle = useAnimatedStyle(() => {
      return {
        opacity: rules.value,
      }
    })

    const renderBanners = () => {
      return NPS_PODIUM_BANNERS.map((item, index) => (
        <Animated.View key={item.id} style={BannerStyle(index)}>
          <CustomImage style={styles.Banner} source={images[item.imageName]} resizeMode={'contain'} />
        </Animated.View>
      ))
    }

    const animate = async () => {
      for (const listItem in NPS_PODIUM_BANNERS) {
        await new Promise((resolve) => {
          (async () => {
            await animateTiming(banner[listItem], 1, { duration: 300 })
            resolve('true')
          })()
        })
      }
      await animateTiming(rules, 1, { duration: 300 })
    }

    useImperativeHandle(ref, () => ({ animate }))

    return (
      <View style={styles.Container}>
        {renderBanners()}
        <Animated.View style={RulesStyle}>
          <CustomText style={styles.Title}>{translate('nps.npsPodiumRules')}</CustomText>
          <View style={styles.RulesContainer}>
            <CustomText style={styles.RulesText}>{translate('nps.npsPodiumStatement1')}</CustomText>
            <CustomText style={[styles.RulesText, styles.TextMargin]}>{translate('nps.npsPodiumStatement2')}</CustomText>
            {NPS_PODIUM_RULES_LIST.map((item) => (
              <View style={styles.Flex} key={item.id}>
                <CustomImage style={styles.ElipseImage} source={images['image_ellipses']} resizeMode={'contain'} />
                <CustomText key={item.id} style={styles.RulesText}>
                  {item.title}
                </CustomText>
              </View>
            ))}
          </View>
        </Animated.View>
      </View>
    )
  }),
)
