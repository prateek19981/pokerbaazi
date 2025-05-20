import React, { FC } from 'react'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView } from '@components'
import { getImage } from '@assets'
import { styles } from '../psl-home.styles'

interface IPSLAuctionItemProps {
  onPress: () => void
  isLocked?: boolean | undefined
  imgUri: string | undefined
  team: { name?: string; image: string }
}
export const PSLAuctionItem: FC<IPSLAuctionItemProps> = (props): React.JSX.Element => {
  const { onPress, isLocked, team } = props
  const imgBg = getImage('psl_team_locked_bg')
  return (
    <CustomPressable style={styles.AuctionItemWrap} onPress={onPress}>
      <CustomImageBackground source={imgBg} style={styles.AuctionItemBgView} imageStyle={styles.AuctionItemBg}>
        <CustomView style={styles.LockImageWrap}>
          {isLocked
            ? (
              <CustomView style={styles.LockImageBg}>
                <CustomImage style={styles.LockImage} source={getImage('psl_team_lock')} />
              </CustomView>
            )
            : (
              <CustomImage style={styles.TeamImage} source={getImage(team.image)} resizeMode='contain' />
            )}
          <CustomText style={styles.AuctionTeamTitle}>{isLocked ? 'To Be Announced' : team.name}</CustomText>
        </CustomView>
      </CustomImageBackground>
    </CustomPressable>
  )
}
