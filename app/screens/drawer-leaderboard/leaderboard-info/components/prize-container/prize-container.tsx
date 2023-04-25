// import { CustomImage, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
// import { ImageBackground, Text, View } from 'react-native'
// import backDrop from '../../../assets/leaderboard-info-prize-bg.png'
// import WinnerGlow from '../../../assets/leaderboard-winner-glow.svg'
// import Podium from '../../../assets/leaderboard-podium.svg'
// import { styles } from './prize-container.styles'

// import Arrow from '../../../assets/gradient-arrow.svg'
// import EditTime from '../../../assets/edit-time.svg'
// import { colors, fonts } from '@theme'

// type avatarType = {
//   image: string
//   name: string
// }
// interface PrizeContainerProps {
//   avatars: avatarType,
//   onInfoPress: () => void
// }

// const AvatarInfo = ({ avatar, size, marginTop }) => {
//   return (
//     <View style={[styles.Avatar, { marginBottom: -marginTop, paddingHorizontal: 10 }]}>
//       <IconAvatar icon={avatar.image} style={{ height: size, width: size, marginBottom: 20 }} />
//       <CustomText style={styles.Nametext}>{avatar.name.toUpperCase()}</CustomText>
//       <CustomText style={styles.PointsText}>{'POINT: 7560'}</CustomText>
//       <GradientText style={styles.PrizeText}>{'\u20B9'} 3.5 Cr</GradientText>
//     </View>
//   )
// }

// const PrizeContainer = (props: PrizeContainerProps) => {
//   const { avatars, onInfoPress } = props
//   return (
//     <ImageBackground source={backDrop} style={styles.Container}>
//       <WinnerGlow />
//       <Podium />

//       <View style={styles.AvatarInfo}>
//         <AvatarInfo avatar={avatars[0]} size={40} marginTop={70} />
//         <AvatarInfo avatar={avatars[0]} size={70} marginTop={0} />
//         <AvatarInfo avatar={avatars[0]} size={40} marginTop={120} />
//       </View>

//       <View style={styles.buttonsContainer}>
//         <CustomTouchableOpacity style={styles.PreviousIconContainer}>
//           <Arrow />
//         </CustomTouchableOpacity>
//         <CustomTouchableOpacity style={styles.NextIconContainer}>
//           <Arrow />
//         </CustomTouchableOpacity>
//       </View>

//       <CustomTouchableOpacity style={styles.LeaderboardUpdateView} onPress={onInfoPress}>
//         <Icon name="info-icon-big" color={colors.background} size={10} />
//       </CustomTouchableOpacity>

//       <View style={styles.TimeContainer}>
//         <Text style={styles.TimeText}>ENDS IN </Text>
//         <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>9m</Text>
//       </View>
//     </ImageBackground>
//   )
// }

// export default PrizeContainer
