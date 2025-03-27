import * as React from 'react'
import Svg, { SvgProps, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg'

const IconComponent = (props: SvgProps) => (
  <Svg width={72} height={72} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <Circle opacity={0.2} cx={36} cy={36} r={36} fill="#F27618" />
    <Circle cx={35.999} cy={35.999} r={28.8} fill="url(#paint0_linear)" />
    <Path
      d="M38.709 21.6L38.074 39.835H33.545L32.868 21.6H38.709ZM35.831 43.792c1.947 0 3.428 1.47 3.428 3.296 0 1.795-1.481 3.305-3.428 3.305-1.904 0-3.428-1.51-3.428-3.305 0-1.826 1.524-3.296 3.428-3.296z"
      fill="white"
    />
    <Defs>
      <LinearGradient id="paint0_linear" x1={35.999} y1={7.2} x2={44.997} y2={64.8} gradientUnits="userSpaceOnUse">
        <Stop stopColor="#FB7428" />
        <Stop offset={1} stopColor="#FDAD7F" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default IconComponent
