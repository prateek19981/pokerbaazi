import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={100}
    height={25}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M0 18h97.966a1 1 0 0 0 .792-1.61L92.731 8.57l5.613-6.619C98.997 1.182 98.45 0 97.44 0H4.743A4.743 4.743 0 0 0 0 4.743V18Z"
    />
    <Path fill="#182932" d="M4.587 25v-7H0l4.587 7Z" />
    <Defs>
      <LinearGradient
        id="a"
        x1={99}
        x2={0}
        y1={8}
        y2={10.5}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F24C18" />
        <Stop offset={1} stopColor="#FF8325" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
