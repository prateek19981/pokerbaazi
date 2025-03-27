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
    width={97}
    height={22}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      stroke="url(#b)"
      d="M4.46 3.512A10 10 0 0 1 11.088 1h74.837a10 10 0 0 1 6.634 2.517c4.488 3.979 4.488 10.987 0 14.966A10 10 0 0 1 85.925 21H11.088a10 10 0 0 1-6.628-2.512c-4.496-3.98-4.496-10.996 0-14.976Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={-4}
        x2={101}
        y1={11}
        y2={11}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#243B5C" />
        <Stop offset={1} stopColor="#0B2347" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={4}
        x2={97.5}
        y1={5}
        y2={18}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#45618A" />
        <Stop offset={1} stopColor="#082B5F" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
