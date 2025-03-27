import * as React from "react"
import Svg, {
  SvgProps,
  Circle,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    fill="none"
    {...props}
  >
    <Circle cx={9.6} cy={9.6} r={9.6} fill="url(#a)" />
    <Path
      fill="#fff"
      d="m10.502 4.8-.212 6.078H8.78L8.555 4.8h1.947Zm-.96 7.397c.65 0 1.143.49 1.143 1.101 0 .598-.494 1.102-1.143 1.102-.635 0-1.143-.504-1.143-1.102 0-.612.508-1.101 1.143-1.101Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={9.6}
        x2={9.6}
        y1={0}
        y2={19.2}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FBA928" />
        <Stop offset={1} stopColor="#FDCA10" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
