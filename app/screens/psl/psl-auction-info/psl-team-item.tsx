import React, { FC } from 'react'
import { CustomImage, CustomPressable, CustomText, CustomView } from '@components'
import { ITeamSection } from '@models'
import { styles } from './psl-auction-info.styles'
import { getImage } from '@assets'

export const PSLTeamItem: FC<ITeamSection> = (props): React.JSX.Element | null => {
  const { members = [], title } = props

  if (!members.length) return null
  return (
    <CustomView style={styles.TeamSectionWrap}>
      <CustomText style={styles.AuctionTeamTitle}>{title}</CustomText>
      <CustomView style={styles.TeamMemberRow}>
        {members.map((member, i) => (
          <CustomPressable key={`${member?.name}-${i}`} style={styles.TeamMemberItem}>
            <CustomImage style={styles.TeamMemberAvatar} source={getImage(member?.avatar)} />
            <CustomView style={styles.TeamMemberTextWrap}>
              <CustomText style={styles.TeamMemberName}>{member?.name}</CustomText>
              <CustomText style={styles.TeamMemberDesg}>{member?.designation}</CustomText>
            </CustomView>
          </CustomPressable>
        ))}
      </CustomView>
    </CustomView>
  )
}
