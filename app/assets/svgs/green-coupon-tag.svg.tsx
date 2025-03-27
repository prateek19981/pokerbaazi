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
    width={124}
    height={25}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M0 18h121.66c.881 0 1.331-1.055.723-1.691l-7.397-7.738 6.864-6.526c.776-.738.253-2.045-.817-2.045H4.743A4.743 4.743 0 0 0 0 4.743V18Z"
    />
    <Path fill="#182932" d="M4.587 25v-7H0l4.587 7Z" />
    <Defs>
      <LinearGradient
        id="a"
        x1={124}
        x2={0}
        y1={9}
        y2={9}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#16A365" />
        <Stop offset={1} stopColor="#0F8651" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
