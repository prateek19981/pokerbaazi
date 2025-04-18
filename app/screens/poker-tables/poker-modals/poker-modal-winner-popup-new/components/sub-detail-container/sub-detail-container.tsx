import { getImage } from '@assets'
import { CustomFastText, CustomImage, GradientText } from '@components'
import React, { FC, JSX, memo } from 'react'
import { View } from 'react-native'
import { styles as ParentStyles } from '../../poker-modal-winner-popup-new.styles'
import { styles } from './sub-detail-container.styles'

enum ContentObjectAlign {
  LEFT = 0,
  RIGHT = 1,
  CENTER = 2
}

const getAlign = (contentsLength: number, index: number): ContentObjectAlign => {
  if (contentsLength === 3) {
    if (index === 0) {
      return ContentObjectAlign.LEFT
    } else if (index === 2) {
      return ContentObjectAlign.RIGHT
    }
  } else if (contentsLength === 2) {
    if (index === 0) {
      return ContentObjectAlign.LEFT
    } else if (index === 1) {
      return ContentObjectAlign.RIGHT
    }
  }
  return ContentObjectAlign.CENTER
}

export interface SubDetailContainerProps {
  mainText?: string
  subTexts: Array<{ text: string; label: string }>
  CustomInnerComponent?: JSX.Element | null
}

const SubDetailContainerComponent: FC<SubDetailContainerProps> = (props) => {
  const { mainText = '', subTexts = [], CustomInnerComponent } = props

  return (
    <View style={ParentStyles.PopupContainer}>
      <View style={styles.OuterContainer}>
        <View style={styles.TotalSplashAmountContainer}>
          <CustomImage source={getImage('star_gold')} style={styles.GoldStar} />
          <GradientText style={styles.MegaSplashAmount} gradientColors={['#C69F32', '#FFF1AA', '#FFF9DB']}>
            {CustomInnerComponent
              ? (
                CustomInnerComponent
              )
              : (
                <CustomFastText style={styles.MegaSplashAmount}>{mainText}</CustomFastText>
              )}
          </GradientText>
          <CustomImage source={getImage('star_gold')} style={styles.GoldStar} />
        </View>
        <View style={styles.OtherDataContainer}>
          {subTexts?.map((sub, index) => {
            const align = getAlign(subTexts.length, index)
            return (
              <View
                key={`${sub.text}-${index}`}
                style={[
                  styles.OtherDataSubContainer,
                  align === ContentObjectAlign.LEFT ? styles.OtherDataSubContainerLeft : {},
                  align === ContentObjectAlign.RIGHT ? styles.OtherDataSubContainerRight : {}
                ]}
              >
                <CustomFastText style={styles.OtherAmount}>{sub.text}</CustomFastText>
                <CustomFastText style={styles.OtherLabel}>{sub.label}</CustomFastText>
              </View>
            )
          })}
        </View>
      </View>
    </View>
  )
}

export const SubDetailContainer = memo(SubDetailContainerComponent)
