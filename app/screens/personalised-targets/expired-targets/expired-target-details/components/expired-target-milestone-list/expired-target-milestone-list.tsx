import { CustomImage, CustomImageBackground } from '@components'
import { colors, fonts } from '@theme'
import { addCommasToNumber, images } from '@utils'
import React from 'react'
import { View, Text } from 'react-native'

export const ExpiredTargetMilestoneList = (props) => {
  const {
    milestoneId,
    totalClaimedPrizeAmount,
    totalCoinsSpent,
    claimCount
  } = props.item
  return (
        <CustomImageBackground resizeMode={'contain'} source={images['expired_target_milestone_bg']} style={{
          width: 152,
          height: 185,
          paddingVertical: 11,
        }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: 11
            }}>
                <Text style={{
                  fontFamily: fonts.medium,
                  fontSize: 10,
                  lineHeight: 12,
                  color: colors.palette.white
                }}>
                    {milestoneId}ST MILESTONE
                </Text>
                <Text style={{
                  fontSize: 10,
                  lineHeight: 12,
                  color: colors.palette.redFF9
                }}>
                    EXPIRED
                </Text>
            </View>
            <View style={{
              marginTop: 10,
              height: 20,
              maxWidth: 89,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.palette.green087,
              borderRadius: 2,
              marginHorizontal: 11
            }}>
                <Text style={{
                  fontSize: 10,
                  lineHeight: 12,
                  color: colors.palette.white
                }}>Claimed: {claimCount} times</Text>
            </View>
            <View style={{
              height: 1,
              width: "100%",
              backgroundColor: colors.palette.grey194,
              marginVertical: 12
            }} />
            <View style={{
              paddingHorizontal: 11
            }}>
                <Text style={{
                  color: colors.palette.grey065,
                  fontSize: 10,
                  lineHeight: 12
                }}>
                    Total Prize  claimed
                </Text>
                <Text style={{
                  fontFamily: fonts.medium,
                  fontSize: 14,
                  lineHeight: 16,
                  color: colors.palette.white,
                  marginTop: 4
                }}>
                    ₹ {addCommasToNumber(totalClaimedPrizeAmount)}
                </Text>
            </View>
            <View style={{
              height: 1,
              width: "100%",
              backgroundColor: colors.palette.grey194,
              marginVertical: 12
            }} />
            <View style={{
              paddingHorizontal: 11
            }}>
                <Text style={{
                  color: colors.palette.grey065,
                  fontSize: 10,
                  lineHeight: 12
                }}>
                    Total coins spent
                </Text>
                <View style={{
                  flexDirection: 'row',
                  marginTop: 4
                }}>
                    <CustomImage source={images['money_coin']} style={{
                      height: 16,
                      width: 16
                    }} />
                    <Text style={{
                      fontFamily: fonts.medium,
                      fontSize: 14,
                      lineHeight: 16,
                      color: colors.palette.white,
                      marginLeft: 4
                    }}>
                        {addCommasToNumber(totalCoinsSpent)}
                    </Text>
                </View>
            </View>
        </CustomImageBackground>
  )
}
