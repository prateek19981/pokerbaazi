import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate } from '@utils'
import React from 'react'
import { makeStyles } from './for-more-update.styles'

interface IListItem {
  iconImageUri: string
  title: string
  subTile: string
  bgColor: string
  sectionRedirection?: ObjectType
}
interface ForMoreUpdateProps {
  bgImageUri: string
  title: string
  list: IListItem[]
  eventFunction: (eventType: string) => void
}

export const ForMoreUpdate: React.FC<ForMoreUpdateProps> = ({ bgImageUri, title, list, eventFunction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomView style={styles.InstagramView}>
      <CustomView style={styles.InstagramViewTitle}>
        <CustomImage style={styles.InstagramViewBg} source={getImage('poy_leaderboard_instagram_bg') || { uri: bgImageUri }} />
        <CustomText style={styles.InstagramViewTitleText}>{title}</CustomText>
        <CustomImage
          style={[styles.InstagramViewBg, styles.InstagramViewBg2]}
          source={getImage('poy_leaderboard_instagram_bg') || { uri: bgImageUri }}
        />
      </CustomView>
      {list.map((item, index) => {
        const cardBgStyle = {
          backgroundColor: item.bgColor
        }

        const onPress = (): void => {
          eventFunction('Instagram')
          item.sectionRedirection && deeplinkNavigate(item.sectionRedirection)
        }

        return (
          <CustomTouchableOpacity key={index} onPress={onPress} style={[styles.InstagramViewAction, cardBgStyle]}>
            <CustomImage style={styles.InstagramIcon} source={{ uri: item.iconImageUri }} />
            <CustomView style={styles.InstagramViewActionText}>
              {/* <CustomText style={styles.InstagramTitle}>{item.title}</CustomText> */}
              <CustomText style={styles.InstagramSubTitle}>{item.subTile}</CustomText>
            </CustomView>
            <CustomView style={styles.InstagramViewActionArrow}>
              <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.grey646} />
            </CustomView>
          </CustomTouchableOpacity>
        )
      })}
    </CustomView>
  )
}
