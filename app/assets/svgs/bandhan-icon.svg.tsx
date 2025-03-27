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
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M15.532.012C6.92.269 0 7.314 0 15.986c0 8.838 7.163 16 15.992 16 2.926 0 10.872-1.226 14.615-9.487a13.759 13.759 0 0 1-5.197 1.015c-7.624 0-13.785-4.941-13.795-12.563-.008-3.917 1.176-7.068 2.99-9.392.368-.473.973-1.135 1.387-1.558-.023.002-.438.01-.46.01Z"
    />
    <Path
      fill="url(#b)"
      d="M17.427 1.558c2.399 3.202 2.955 6.262 2.955 9.405 0 7.622-6.177 12.564-13.796 12.564-1.837 0-3.587-.363-5.193-1.014C5.207 31.01 13.074 32 16 32 24.835 32 32 24.837 32 16 32 7.323 25.077.28 16.463.022c-.022 0-.446-.021-.471-.023.415.423 1.077 1.075 1.435 1.558Z"
    />
    <Path
      fill="#fff"
      d="M14.338 1.911c-1.678 2.32-2.744 5.346-2.73 8.98.015 3.99 1.719 7.319 4.398 9.517 2.663-2.198 4.426-5.463 4.374-9.445-.034-2.982-.314-5.77-2.884-9.312-.41-.565-1.125-1.297-1.499-1.65-.043 0-1.004 1.003-1.659 1.91Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={-0.06}
        x2={19.901}
        y1={1.171}
        y2={25.233}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EF3B23" />
        <Stop offset={1} stopColor="#8B131E" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={0.18}
        x2={26.98}
        y1={15.999}
        y2={15.999}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#B7212F" />
        <Stop offset={1} stopColor="#EF3B23" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
