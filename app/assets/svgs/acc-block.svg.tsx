import * as React from 'react'
import Svg, { SvgProps, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg'

const IconComponent = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <Circle opacity={0.2} cx={12} cy={12} r={12} fill="#F27618" />
    <Circle cx={11.998} cy={11.999} r={9.6} fill="url(#paint0_linear)" />
    <Path
      d="M12.903 7.2L12.691 13.278H11.182L10.956 7.2H12.903zM11.944 14.597c.649 0 1.143.49 1.143 1.1 0 .599-.494 1.102-1.143 1.102-0.635 0-1.144-.503-1.144-1.102 0-.61.509-1.1 1.144-1.1z"
      fill="white"
    />
    <Defs>
      <LinearGradient id="paint0_linear" x1={11.998} y1={2.4} x2={14.998} y2={21.6} gradientUnits="userSpaceOnUse">
        <Stop stopColor="#FB7428" />
        <Stop offset={1} stopColor="#FDAD7F" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default IconComponent
