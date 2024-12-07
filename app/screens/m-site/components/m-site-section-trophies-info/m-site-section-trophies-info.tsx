import React, { memo } from 'react'
import { CardView, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { makeStyles } from './m-site-section-trophies-info.styles'
import { useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'

interface MSiteSectionTrophiesInfoComponentProps {
  section: any
}

const MSiteSectionTrophiesInfoComponent: React.FC<MSiteSectionTrophiesInfoComponentProps> = ({ section }) => {

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const body = section?.body
  const {list, redirectionDesc, image} = body || {}

  const onPressLink = () => {
    if (redirectionDesc?.screenName){
      navigation.navigate(redirectionDesc?.screenName)
    }
  }

  const renderItem = (item: any, index: number) => (
    <CustomView key={item.id} style={index === list.length - 1 ? null : styles.Spacer}>
      <CustomText style={[styles.Title, item?.titleStyle]}>{item?.title}</CustomText>
      <CustomText style={[styles.Content, item?.contentStyle]}>{item?.content}</CustomText>
    </CustomView>
  )

  return (
    <CustomView style={[styles.Container, body?.bodyContainerStyle]}>
      {image
        ? <CustomView style={[styles.ImageContainer, image?.imageContainerStyle]}>
          <CustomImage resizeMode="cover" source={{uri: image?.imageUrl}} style={[styles.Image, image?.imageStyle]} />
        </CustomView>
        : null}
      <CardView style={[styles.CardContainer, body?.listContainerStyle]}>{list?.map(renderItem)}</CardView>
      <CustomText style={[styles.RedirectionText, redirectionDesc?.textStyle]}>{redirectionDesc?.text}</CustomText>
      <CustomTouchableOpacity  onPress={onPressLink} style={[styles.TextContainer, redirectionDesc?.linkTextContainerStyle]} >
        <CustomText style={[styles.HighlightedText, redirectionDesc?.linkTextStyle]}>{redirectionDesc?.linkText}</CustomText>
        <CustomView style={[styles.IconContainer, redirectionDesc?.iconContainerStyle]}>
          <Icon style={[styles.Icon, redirectionDesc?.icon?.iconStyle]} name={redirectionDesc?.icon?.iconName} color={redirectionDesc?.icon?.iconColor} size={redirectionDesc?.icon?.iconSize} />
        </CustomView>
      </CustomTouchableOpacity>
    </CustomView>
  )
}

export const MSiteSectionTrophiesInfo = memo(MSiteSectionTrophiesInfoComponent)
