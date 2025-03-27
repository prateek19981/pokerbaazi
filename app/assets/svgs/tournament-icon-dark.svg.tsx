import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
  RadialGradient,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={41}
    height={46}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      fillOpacity={0.2}
      d="m16.906 23.01-.064.005c-4.304.468-3.269 7.417-5.643 9.98-1.975 2.133-4.74 2.852-5.156 6.176-.437 3.501 2.528 7.327 6.171 6.776 2.755-.417 4.573-3.083 6.981-4.51 3.166-1.877 6.275-.965 9.524.042 3.97 1.23 8.415.277 8.278-4.82-.067-2.529-1.385-4.998-3.562-6.258a6.233 6.233 0 0 0-3.655-.83c-1.565.143-2.978.965-4.593.525-1.497-.409-2.29-1.786-3.023-3.059-1.004-1.743-3.054-4.215-5.26-4.027h.002Z"
    />
    <Path
      fill="url(#b)"
      d="M29.234 15.514a2.749 2.749 0 0 1-2.681-2.163 2.727 2.727 0 0 1 .374-2.068 2.726 2.726 0 0 1 1.727-1.197 2.186 2.186 0 0 0 1.67-2.596 2.186 2.186 0 0 0-2.596-1.67 2.166 2.166 0 0 0-1.373.952 2.17 2.17 0 0 0-.297 1.644.789.789 0 0 1-1.541.334 3.733 3.733 0 0 1 .512-2.832 3.738 3.738 0 0 1 2.365-1.64 3.733 3.733 0 0 1 2.832.513 3.736 3.736 0 0 1 1.64 2.365 3.764 3.764 0 0 1-2.878 4.472 1.162 1.162 0 0 0-.735.51 1.169 1.169 0 0 0 1.23 1.773.788.788 0 1 1 .333 1.54c-.195.043-.39.063-.582.063Z"
    />
    <Path
      fill="url(#c)"
      d="M5.76 15.514c-.192 0-.386-.02-.582-.063a.789.789 0 0 1 .334-1.54 1.168 1.168 0 0 0 .494-2.284A3.765 3.765 0 0 1 3.13 7.156a3.735 3.735 0 0 1 1.64-2.365 3.733 3.733 0 0 1 2.83-.513 3.735 3.735 0 0 1 2.366 1.64c.543.844.725 1.85.513 2.832a.788.788 0 1 1-1.542-.335 2.17 2.17 0 0 0-.297-1.644 2.17 2.17 0 0 0-1.373-.952 2.186 2.186 0 0 0-2.597 1.67 2.186 2.186 0 0 0 1.672 2.597c.716.155 1.329.58 1.726 1.197.396.617.53 1.35.374 2.067a2.749 2.749 0 0 1-2.681 2.163Z"
    />
    <Path
      fill="url(#d)"
      d="M17.499 27.468c1.634 0 2.96-2.001 2.96-4.469 0-2.467-1.326-4.468-2.96-4.468-1.635 0-2.96 2-2.96 4.468s1.325 4.469 2.96 4.469Z"
    />
    <Path
      fill="url(#e)"
      d="M20.23 23.944h-5.46a2.9 2.9 0 0 0-2.895 2.896v.642c0 .435.353.789.788.789h9.674a.789.789 0 0 0 .788-.789v-.642a2.9 2.9 0 0 0-2.896-2.896Z"
    />
    <Path
      fill="url(#f)"
      d="M25.924 2.723a2.686 2.686 0 0 0-1.983-.877H11.059c-.753 0-1.476.32-1.983.877A2.684 2.684 0 0 0 8.39 4.78l.942 9.851a8.187 8.187 0 0 0 2.649 5.29 8.188 8.188 0 0 0 5.518 2.133 8.188 8.188 0 0 0 5.518-2.133 8.187 8.187 0 0 0 2.649-5.29l.942-9.851c.072-.75-.178-1.5-.685-2.058Z"
    />
    <Path
      fill="url(#g)"
      d="M22.686 26.693H12.308c-1.193 0-2.163.97-2.163 2.163 0 1.194.97 2.164 2.163 2.164h10.378c1.192 0 2.163-.97 2.163-2.163 0-1.194-.97-2.164-2.163-2.164Z"
    />
    <Path
      fill="url(#h)"
      d="M26.464 4.017c-.799-.118-.894-.214-1.013-1.013-.119.799-.215.895-1.014 1.013.8.119.895.215 1.014 1.014.119-.8.214-.895 1.013-1.014Z"
    />
    <Path
      fill="#F96500"
      d="M15.617 1.983c-.8-.119-.895-.214-1.014-1.013-.118.799-.214.894-1.013 1.013.799.119.895.215 1.013 1.014.119-.8.215-.895 1.014-1.014Z"
    />
    <Path
      fill="#FC9B00"
      d="M29.738 4.441c-.8-.119-.895-.214-1.014-1.013-.118.799-.214.894-1.013 1.013.799.119.895.215 1.013 1.014.119-.8.215-.895 1.014-1.014Z"
    />
    <Path
      fill="url(#i)"
      d="M12.962 3.602c-.55-.081-.617-.148-.7-.7-.081.551-.148.618-.7.7.551.082.618.148.7.7.082-.55.148-.617.7-.7Z"
    />
    <Path
      fill="#F96500"
      d="M7.576 8.933c-.551-.081-.618-.148-.7-.7-.082.551-.148.618-.7.7.55.082.617.148.7.7.081-.55.148-.617.7-.7ZM27.89 6.343c-.613-.092-.687-.166-.779-.78-.091.614-.165.688-.779.78.614.091.688.165.78.78.09-.615.165-.689.779-.78Z"
    />
    <Path
      fill="url(#j)"
      d="M19.249.716c-.565-.084-.633-.152-.716-.716-.084.565-.153.632-.717.716.565.084.633.153.717.716.083-.564.152-.632.716-.716Z"
    />
    <Path
      fill="url(#k)"
      d="M5.886 9.677c-.721-.107-.808-.194-.916-.915-.107.72-.194.807-.915.915.72.107.807.194.915.916.107-.721.194-.808.916-.916Z"
    />
    <G
      style={{
        mixBlendMode: "screen",
      }}
    >
      <Path
        fill="url(#l)"
        d="M30.538 12.928c3.028-2.182 5.291-4.217 5.055-4.545-.236-.329-2.884 1.173-5.912 3.356-3.028 2.181-5.29 4.217-5.055 4.544.236.329 2.884-1.173 5.912-3.356Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
      <Path
        fill="url(#m)"
        d="M29.514 12.76c2.182 3.029 4.217 5.292 4.545 5.056.328-.237-1.174-2.884-3.356-5.912-2.181-3.028-4.217-5.291-4.545-5.055-.328.236 1.174 2.883 3.356 5.912Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
    </G>
    <G
      style={{
        mixBlendMode: "screen",
      }}
    >
      <Path
        fill="url(#n)"
        d="M9.792 6.811c3.028-2.181 5.291-4.217 5.055-4.544-.236-.329-2.884 1.173-5.912 3.356-3.028 2.181-5.291 4.216-5.055 4.544.236.329 2.884-1.173 5.912-3.356Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
      <Path
        fill="url(#o)"
        d="M8.768 6.645c2.181 3.029 4.217 5.292 4.545 5.055.328-.236-1.174-2.883-3.356-5.911C7.775 2.76 5.74.498 5.412.734 5.084.97 6.586 3.617 8.768 6.645Z"
        style={{
          mixBlendMode: "screen",
        }}
      />
    </G>
    <Defs>
      <LinearGradient
        id="a"
        x1={21.5}
        x2={21.5}
        y1={23}
        y2={46}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFE442" />
        <Stop offset={1} stopColor="#fff" stopOpacity={0} />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={28.19}
        x2={28.19}
        y1={5.071}
        y2={12.082}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9500" />
        <Stop offset={1} stopColor="#FFCC1E" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={6.805}
        x2={6.805}
        y1={5.072}
        y2={12.082}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9500" />
        <Stop offset={1} stopColor="#FFCC1E" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={17.499}
        x2={17.499}
        y1={21.771}
        y2={24.891}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9500" />
        <Stop offset={1} stopColor="#FFCC1E" />
      </LinearGradient>
      <LinearGradient
        id="e"
        x1={17.5}
        x2={17.5}
        y1={26.85}
        y2={24.553}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FF9500" />
        <Stop offset={1} stopColor="#FFCC1E" />
      </LinearGradient>
      <LinearGradient
        id="f"
        x1={17.5}
        x2={17.5}
        y1={22.015}
        y2={2.997}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FFBD00" />
        <Stop offset={1} stopColor="#FFF065" />
      </LinearGradient>
      <LinearGradient
        id="g"
        x1={17.497}
        x2={17.497}
        y1={30.929}
        y2={27.683}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#333" />
        <Stop offset={1} stopColor="#666" />
      </LinearGradient>
      <LinearGradient
        id="h"
        x1={25.835}
        x2={25.209}
        y1={2.717}
        y2={4.834}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="i"
        x1={11.564}
        x2={12.962}
        y1={3.602}
        y2={3.602}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="j"
        x1={18.805}
        x2={18.362}
        y1={-0.202}
        y2={1.294}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <LinearGradient
        id="k"
        x1={5.318}
        x2={4.752}
        y1={8.503}
        y2={10.414}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FC9B00" />
        <Stop offset={0.28} stopColor="#FCA900" />
        <Stop offset={0.68} stopColor="#FDB900" />
        <Stop offset={1} stopColor="#FEBF00" />
      </LinearGradient>
      <RadialGradient
        id="l"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(54.3 2.78 36.015) scale(.74319 6.75627)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="m"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(-.60353 .43368 -3.94256 -5.48666 30.611 11.97)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="n"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(54.3 -1.502 12.48) scale(.74319 6.75627)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
      <RadialGradient
        id="o"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="matrix(-.60353 .43368 -3.94256 -5.48666 9.734 5.95)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#fff" />
        <Stop offset={0.26} stopColor="#B0B0B0" stopOpacity={0.69} />
        <Stop offset={0.52} stopColor="#656565" stopOpacity={0.4} />
        <Stop offset={0.75} stopColor="#2E2E2E" stopOpacity={0.18} />
        <Stop offset={0.91} stopColor="#0C0C0C" stopOpacity={0.05} />
        <Stop offset={1} stopOpacity={0} />
      </RadialGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
