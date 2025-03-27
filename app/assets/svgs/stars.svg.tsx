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
    width={21}
    height={9}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="m16.1.054 1.117 1.843c.385.634.97 1.16 1.675 1.508L20.94 4.41c.08.036.08.144 0 .18l-2.048 1.005a4.046 4.046 0 0 0-1.675 1.508L16.1 8.946c-.04.072-.16.072-.2 0l-1.117-1.843a4.045 4.045 0 0 0-1.675-1.508L11.06 4.59a.097.097 0 0 1 0-.18l2.048-1.005a4.045 4.045 0 0 0 1.675-1.508L15.9.054c.04-.072.16-.072.2 0Z"
    />
    <Path
      fill="url(#b)"
      d="m3.57 1.038.782 1.29c.27.444.68.812 1.173 1.055l1.433.704c.056.025.056.1 0 .126l-1.433.704a2.832 2.832 0 0 0-1.173 1.055l-.782 1.29c-.028.05-.112.05-.14 0l-.782-1.29a2.832 2.832 0 0 0-1.173-1.055L.042 4.213a.068.068 0 0 1 0-.126l1.433-.704a2.832 2.832 0 0 0 1.173-1.055l.782-1.29c.028-.05.112-.05.14 0Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={16}
        x2={16}
        y1={0}
        y2={9}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.448} stopColor="#FFC004" />
        <Stop offset={1} stopColor="#FF8500" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={3.5}
        x2={3.5}
        y1={1}
        y2={7.3}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.448} stopColor="#FFC004" />
        <Stop offset={1} stopColor="#FF8500" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
