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
    width={64}
    height={64}
    fill="none"
    {...props}
  >
    <Circle cx={32} cy={32} r={32} fill="url(#a)" opacity={0.3} />
    <Circle cx={32} cy={32} r={25.6} fill="url(#b)" />
    <Path
      fill="#fff"
      stroke="#fff"
      d="M39.873 24.148a1.645 1.645 0 0 0-2.33 0l-5.272 5.262-5.274-5.273a1.648 1.648 0 0 0-2.33 2.33l5.274 5.273-5.273 5.273a1.646 1.646 0 0 0 .534 2.686l.192-.462-.192.462a1.647 1.647 0 0 0 1.261 0l-.191-.462.191.462c.2-.082.381-.204.534-.357l5.273-5.273 5.274 5.273c.153.153.334.275.534.357l.191-.462-.19.462a1.647 1.647 0 0 0 1.26 0l-.191-.462.19.462a1.648 1.648 0 0 0 .892-.891l-.462-.191.462.19a1.647 1.647 0 0 0 0-1.26l-.462.191.462-.19a1.646 1.646 0 0 0-.357-.535L34.6 31.74l5.273-5.274a1.653 1.653 0 0 0 0-2.318Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={0}
        x2={63.744}
        y1={32}
        y2={32}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F48E62" />
        <Stop offset={1} stopColor="#E10103" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={6.4}
        x2={57.395}
        y1={32}
        y2={32}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F48E62" />
        <Stop offset={1} stopColor="#E10103" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
