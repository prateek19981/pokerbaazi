// import React, { useState } from 'react'
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Dimensions,
//   Animated,
//   StyleSheet,
//   Platform,
// } from 'react-native'
// import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
// import { Color } from '../../utils/colors'
//
// const DEFAULT_TABBAR_HEIGHT = 50
// const size = 20
//
// const style = StyleSheet.create({
//   icon: {
//     alignItems: 'center',
//     alignSelf: 'center',
//     justifyContent: 'center',
//     position: 'absolute',
//     paddingBottom: 30,
//     height: 20,
//   },
//   item: {
//     alignItems: 'center',
//     flexDirection: 'column',
//     justifyContent: 'flex-end',
//     zIndex: 1,
//   },
//   label: {
//     backgroundColor: 'transparent',
//     fontSize: 11,
//     marginBottom: 1.5,
//     textAlign: 'center',
//   },
//   slider: {
//     height: 2,
//     width: 24,
//     backgroundColor: Color.BLUE_04,
//     borderRadius: 10,
//     position: 'absolute',
//     top: 0,
//   },
//   tabContainer: {
//     backgroundColor: Color.WHITE,
//     // bottom: 0,
//     // left: 0,
//     // position: "absolute",
//     // right: 0,
//   },
// })
//
// export const TabBar = ({ state, descriptors, navigation, safeAreaInsets }: BottomTabBarProps) => {
//   const [translateValue] = useState(new Animated.Value(0))
//   const totalWidth = Dimensions.get('window').width
//   const tabWidth = totalWidth / state.routes.length
//
//   const insets = {
//     top: safeAreaInsets?.top,
//     right: safeAreaInsets?.right,
//     bottom: safeAreaInsets?.bottom,
//     left: safeAreaInsets?.left,
//   }
//   const isIOS = Platform.OS === 'ios'
//   const paddingBottom = 10 + (isIOS && insets.bottom) || 0
//
//   return (
//     <View
//       style={[
//         style.tabContainer,
//         {
//           width: totalWidth,
//         },
//       ]}
//     >
//       <View style={{ flexDirection: 'row' }}>
//         <Animated.View
//           style={[
//             style.slider,
//             {
//               transform: [{ translateX: translateValue }],
//               marginHorizontal: (totalWidth / 5 - 25) / 2,
//             },
//           ]}
//         />
//
//         {state.routes.map((route, index) => {
//           const { options } = descriptors[route.key]
//           const label =
//             options.tabBarLabel !== undefined
//               ? options.tabBarLabel
//               : options.title !== undefined
//               ? options.title
//               : route.name
//
//           const isFocused = state.index === index
//
//           const onPress = () => {
//             const event = navigation.emit({
//               type: 'tabPress',
//               target: route.key,
//               canPreventDefault: true,
//             })
//
//             if (!isFocused && !event.defaultPrevented) {
//               navigation.navigate(route.name)
//             }
//
//             Animated.spring(translateValue, {
//               toValue: index * tabWidth,
//               velocity: 10,
//               useNativeDriver: true,
//             }).start()
//           }
//
//           const onLongPress = () => {
//             navigation.emit({
//               type: 'tabLongPress',
//               target: route.key,
//             })
//           }
//
//           const activeOpacity = isFocused ? 1 : 0
//           const inactiveOpacity = isFocused ? 0 : 1
//           return (
//             <TouchableOpacity
//               accessibilityRole="button"
//               accessibilityStates={isFocused ? ['selected'] : []}
//               accessibilityLabel={options.tabBarAccessibilityLabel}
//               testID={options.tabBarTestID}
//               onPress={onPress}
//               onLongPress={onLongPress}
//               style={{
//                 flex: 1,
//                 paddingBottom,
//               }}
//               key={index}
//             >
//               <View style={[style.item, { height: DEFAULT_TABBAR_HEIGHT }]}>
//                 <View style={[style.icon, { opacity: activeOpacity }]}>
//                   {options.tabBarIcon({ focused: true, size, color: 'red' })}
//                 </View>
//                 <View style={[style.icon, { opacity: inactiveOpacity }]}>
//                   {options.tabBarIcon({ focused: false, size, color: 'blue' })}
//                 </View>
//                 <Text style={style.label} numberOfLines={1}>
//                   {' '}
//                   {label}{' '}
//                 </Text>
//               </View>
//             </TouchableOpacity>
//           )
//         })}
//       </View>
//     </View>
//   )
// }
