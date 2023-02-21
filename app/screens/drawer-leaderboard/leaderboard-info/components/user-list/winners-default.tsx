import { convertNumberToCommasKLC } from "@baazi-games/js-common-utils";


import LeaderboardTwo from '../../../assets/winner-two-icon.svg'
import LeaderboardOne from '../../../assets/winner-one-icon.svg'
import LeaderboardThree from '../../../assets/winner-three-icon.svg'


import { CustomImage, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
import { ImageBackground, Text, View } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-prize-bg.png'
import WinnerGlow from '../../../assets/leaderboard-winner-glow.svg'
import Podium from '../../../assets/leaderboard-podium.svg'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
  

import Arrow from '../../../assets/gradient-arrow.svg'
import EditTime from '../../../assets/edit-time.svg'
import { colors, fonts } from '@theme'
import { images } from "@utils";

type avatarType = {
  image: string
  name: string
}
interface PrizeContainerProps {
  avatars: avatarType,
  onInfoPress: () => void
}

interface WinnersDefaultProps {
    topUsers : any
    isPodium : boolean
    showEmptyComponentInList: boolean
    leaderboardTypeDetails: any 
    onUserPress : (data: any) => void
  }

const AvatarInfo = ({ avatar, points, winning, size, marginTop }) => {

  return (
    <View style={[styles.Avatar, { marginBottom: -marginTop, paddingHorizontal: 14 }]}>
      {/* <IconAvatar icon={avatar.image} style={{ height: size, width: size, marginBottom: 20 }} /> */}
      <CustomImage source={images['image_avatar_1']} style={{ height: size, width: size, marginBottom: 20 }}/>  
      <CustomText style={styles.Nametext}>{avatar?.username.toUpperCase()}</CustomText>
      <CustomText style={styles.PointsText}>{points}</CustomText>
      <GradientText style={styles.PrizeText}>{'\u20B9'} {winning}</GradientText>
    </View>
  )
}

export const WinnersDefault = (props: WinnersDefaultProps) => {
  const {topUsers, isPodium, showEmptyComponentInList, leaderboardTypeDetails, onUserPress } = props
  const points = leaderboardTypeDetails.pointCriteria !== 'COINS' ? 'POINTS' : 'COINS'
  return (
    <ImageBackground source={backDrop} style={styles.Container}>
      <WinnerGlow />
      <Podium />

      <View style={styles.AvatarInfo}>
        <AvatarInfo avatar={topUsers?.rank2} 
        points={points + convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
        winning={isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
        size={40} marginTop={70} />
        <AvatarInfo avatar={topUsers?.rank1} 
        points={points + convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
        winning={isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
        size={70} marginTop={0} />
        <AvatarInfo avatar={topUsers?.rank3} 
        points={points + convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
        winning={isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
        size={40} marginTop={120} />
      </View>

      <View style={styles.buttonsContainer}>
        <CustomTouchableOpacity style={styles.PreviousIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.NextIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
      </View>

      {/* <CustomTouchableOpacity style={styles.LeaderboardUpdateView} onPress={onInfoPress}>
        <Icon name="info-icon-big" color={colors.background} size={10} />
      </CustomTouchableOpacity> */}

      <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={[styles.TimeText,{fontFamily:fonts.bold}]}>9m</Text>
      </View>
    </ImageBackground>
  )
}

// export const WinnersDefault = ({styles, topUsers, isPodium, showEmptyComponentInList, leaderboardTypeDetails, onUserPress }) => (
    
//     <View style={styles.WinnerTopContainer}>
//       <View style={styles.TopWinnerView}>
//         <View style={styles.BadgeInnerView}>
//           <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>
//             {topUsers?.rank2?.username}
//           </CustomText>
//           <CustomTouchableOpacity
//             style={styles.BadgeView}
//             activeOpacity={0.9}
//             onPress={() => onUserPress(topUsers?.rank2)}>
//             <LeaderboardTwo style={styles.Badge} />
//             {topUsers?.rank2?.prize === '' ? (
//               <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
//             ) : (
//               <CustomText style={styles.PrizeText}>
//                 {'\u20B9'}
//                 {isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
//               </CustomText>
//             )}
//             {!showEmptyComponentInList && (
//               <View style={styles.TopWinnerPoints}>
//                 <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}</CustomText>
//                 <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
//               </View>
//             )}
//           </CustomTouchableOpacity>
//         </View>
//         <View style={styles.BadgeTopWinner}>
//           <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>{topUsers?.rank1?.username}</CustomText>
//           <CustomTouchableOpacity
//             style={styles.BadgeView}
//             activeOpacity={0.9}
//             onPress={() => onUserPress(topUsers?.rank1)}
//           >
//             <LeaderboardOne style={styles.Badge} />
//             {topUsers?.rank1?.prize === '' ? (
//               <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
//             ) : (
//               <CustomText style={styles.PrizeText}>
//                 {'\u20B9'}
//                 {isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
//               </CustomText>
//             )}
//             {!showEmptyComponentInList && (
//               <View style={styles.TopWinnerPoints}>
//                 <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}</CustomText>
//                 <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
//               </View>
//             )}
//           </CustomTouchableOpacity>
//         </View>
//         <View style={styles.BadgeInnerView}>
//           <CustomText style={styles.WinnerName} numberOfLines={1} ellipsizeMode={'tail'}>{topUsers?.rank3?.username}</CustomText>
//           <CustomTouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => onUserPress(topUsers?.rank3)}>
//             <LeaderboardThree style={styles.Badge} />
//             {topUsers?.rank3?.prize === '' ? (
//               <CustomText style={styles.PrizeText}>{'\u20B9'} 0</CustomText>
//             ) : (
//               <CustomText style={styles.PrizeText}>
//                 {'\u20B9'}
//                 {isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
//               </CustomText>
//             )}
//             {!showEmptyComponentInList && (
//               <View style={styles.TopWinnerPoints}>
//                 <CustomText style={styles.Points}>{convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}</CustomText>
//                 <CustomText style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</CustomText>
//               </View>
//             )}
//           </CustomTouchableOpacity>
//         </View>
//       </View>
//     </View>
//   )


  export const styles = StyleSheet.create({
    Container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    AvatarInfo: {
      flexDirection: 'row',
      position: 'absolute',
      top: 60,
      bottom: 100,
    },
    Avatar: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    PointsText: {
      fontSize: 10,
      color: colors.dim,
      fontFamily: fonts.regular
    },
    TimeText: {
      fontSize: 12,
      color: colors.background,
      fontFamily: fonts.regular
    },
    Nametext: {
      fontSize: 10,
      color: colors.text,
      fontFamily: fonts.semibold,
      paddingVertical: 2,
    },
    PrizeText: {
      fontFamily: fonts.bold,
      fontSize: 18,
      marginLeft: 5,
      includeFontPadding: false,
      color: colors.palette.white,
      paddingVertical: 2,
    } as TextStyle,
    PreviousIconContainer: {
      padding: 3,
      backgroundColor: colors.background,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      width: 30,
      height: 30,
      marginHorizontal: 5,
    } as ViewStyle,
    NextIconContainer: {
      padding: 3,
      backgroundColor: colors.background,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      width: 30,
      height: 30,
      transform: [{ rotate: '180deg' }],
    } as ViewStyle,
    buttonsContainer: {
      position: 'absolute',
      flexDirection: 'row',
      justifyContent: 'space-between',
      left: 15,
      right: 15,
      top: 80,
    },
    LeaderboardUpdateView: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#26126B',
      height: 24,
      width: 24,
      borderRadius: 10,
      position: 'absolute',
      top: 10,
      left: 10,
    },
    TimeContainer:{
      position:'absolute',
      right: 0,
      top: 0,
      backgroundColor: colors.palette.redA80,
      flexDirection:'row',
      paddingHorizontal:15,
      padding:5
    }
  })
  