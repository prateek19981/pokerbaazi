import * as React from 'react'
import Svg, { SvgProps, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg'

const IconComponent = (props: SvgProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <Circle opacity={0.2} cx={12} cy={12} r={12} fill="#F27618" />
    <Circle cx={11.998} cy={11.999} r={9.6} fill="url(#paint0_linear)" />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.003 6.401c3.092 0 5.599 2.508 5.599 5.601 0 3.092-2.507 5.6-5.6 5.6s-5.6-2.508-5.6-5.6c0-3.093 2.507-5.601 5.6-5.601ZM11.382 8.9v3.102c0 .229.125.429.309.536l2.005 1.159c.298.171.678.07.85-.227.172-.297.07-.677-.226-.849l-1.697-.98V8.9c0-.342-.278-.62-.619-.62-.342 0-.62.278-.62.62Zm3.7.022c-1.701-1.701-4.46-1.701-6.16 0-1.701 1.701-1.701 4.459 0 6.16 1.701 1.701 4.46 1.701 6.16 0 1.701-1.7 1.701-4.459 0-6.16Z"
      fill="white"
    />
    <Defs>
      <LinearGradient id="paint0_linear" x1={11.998} y1={2.399} x2={14.998} y2={21.599} gradientUnits="userSpaceOnUse">
        <Stop stopColor="#FB7428" />
        <Stop offset={1} stopColor="#FDAD7F" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default IconComponent
