# Fonts

A collection of standardized Myanmar fonts, each available as a small npm package with simple CSS imports.

For more information, visit [fonts.hypertant.com](https://fonts.hypertant.com).

We do not publish paid fonts or fonts whose licenses do not allow redistribution.

## Fonts

- [Aka01](https://www.npmjs.com/package/@hypertant/aka01)
- [Masterpiece CTL](https://www.npmjs.com/package/@hypertant/masterpiecectl)
- [Masterpiece Daung](https://www.npmjs.com/package/@hypertant/masterpiecedaung)
- [Masterpiece Daung Round](https://www.npmjs.com/package/@hypertant/masterpiecedaunground)
- [Masterpiece Lakwel](https://www.npmjs.com/package/@hypertant/masterpiecelakwel)
- [Masterpiece Spring Revolution](https://www.npmjs.com/package/@hypertant/masterpiecespringrev)
- [Masterpiece Stadium](https://www.npmjs.com/package/@hypertant/masterpiecestadium)
- [Masterpiece Taw Win](https://www.npmjs.com/package/@hypertant/masterpiecetawwin)
- [Masterpiece Uni HandScript](https://www.npmjs.com/package/@hypertant/masterpieceunihand)
- [Masterpiece Uni Round](https://www.npmjs.com/package/@hypertant/masterpieceuniround)
- [Masterpiece Uni Serif](https://www.npmjs.com/package/@hypertant/masterpieceuniserif)
- [Masterpiece Uni Type](https://www.npmjs.com/package/@hypertant/masterpieceunitype)
- [Masterpiece Yay Chan Zin](https://www.npmjs.com/package/@hypertant/masterpieceyaychanzin)
- [Mon3](https://www.npmjs.com/package/@hypertant/mon3)
- [Myanmar Angoun](https://www.npmjs.com/package/@hypertant/myanmarangoun)
- [Myanmar Black](https://www.npmjs.com/package/@hypertant/myanmarblack)
- [Myanmar Chatu](https://www.npmjs.com/package/@hypertant/myanmarchatu)
- [Myanmar Gantgaw](https://www.npmjs.com/package/@hypertant/myanmargantgaw)
- [Myanmar Head One](https://www.npmjs.com/package/@hypertant/myanmarheadone)
- [Myanmar Khyay](https://www.npmjs.com/package/@hypertant/myanmarkhyay)
- [Myanmar Kuttar](https://www.npmjs.com/package/@hypertant/myanmarkuttar)
- [Myanmar Nayone](https://www.npmjs.com/package/@hypertant/myanmarnayone)
- [Myanmar Njaun](https://www.npmjs.com/package/@hypertant/myanmarnjaun)
- [Myanmar Pauklay](https://www.npmjs.com/package/@hypertant/myanmarpauklay)
- [Myanmar Phetsot](https://www.npmjs.com/package/@hypertant/myanmarphetsot)
- [Myanmar Phiksel](https://www.npmjs.com/package/@hypertant/myanmarphiksel)
- [Myanmar Phiksel Smooth](https://www.npmjs.com/package/@hypertant/myanmarphikselsmooth)
- [Myanmar Ponenyet](https://www.npmjs.com/package/@hypertant/myanmarponenyet)
- [Myanmar Sabae](https://www.npmjs.com/package/@hypertant/myanmarsabae)
- [Myanmar Sagar](https://www.npmjs.com/package/@hypertant/myanmarsagar)
- [Myanmar Sanpya](https://www.npmjs.com/package/@hypertant/myanmarsanpya)
- [Myanmar Sans Pro](https://www.npmjs.com/package/@hypertant/myanmarsanspro)
- [Myanmar Square](https://www.npmjs.com/package/@hypertant/myanmarsquare)
- [Myanmar Tagu](https://www.npmjs.com/package/@hypertant/myanmartagu)
- [Myanmar Thuriya](https://www.npmjs.com/package/@hypertant/myanmarthuriya)
- [Myanmar Waso](https://www.npmjs.com/package/@hypertant/myanmarwaso)
- [Myanmar Yinmar](https://www.npmjs.com/package/@hypertant/myanmaryinmar)
- [Myanmar3](https://www.npmjs.com/package/@hypertant/myanmar3)
- [NKSSmart2](https://www.npmjs.com/package/@hypertant/nkssmart2)
- [NKSSmart3](https://www.npmjs.com/package/@hypertant/nkssmart3)
- [Noto Sans Myanmar](https://www.npmjs.com/package/@hypertant/notosansmyanmar)
- [Noto Sans Myanmar UI](https://www.npmjs.com/package/@hypertant/notosansmyanmarui)
- [Noto Serif Myanmar](https://www.npmjs.com/package/@hypertant/notoserifmyanmar)
- [Noto Zaw Decode](https://www.npmjs.com/package/@hypertant/notozawdecode)
- [NotoSanMyanmar](https://www.npmjs.com/package/@hypertant/notosanmyanmar)
- [OneType Chiang Mai](https://www.npmjs.com/package/@hypertant/onetypechiangmai)
- [OneType MMDot](https://www.npmjs.com/package/@hypertant/onetypemmdot)
- [Ours Unicode](https://www.npmjs.com/package/@hypertant/oursunicode)
- [Padauk](https://www.npmjs.com/package/@hypertant/padauk)
- [Padauk Book](https://www.npmjs.com/package/@hypertant/padaukbook)
- [Pyidaungsu](https://www.npmjs.com/package/@hypertant/pyidaungsu)
- [SM01 WaTokeLay](https://www.npmjs.com/package/@hypertant/sm01watokelay)
- [SM02 KanBaung](https://www.npmjs.com/package/@hypertant/sm02kanbaung)
- [SM03 KaWai](https://www.npmjs.com/package/@hypertant/sm03kawai)
- [SM04 Moon](https://www.npmjs.com/package/@hypertant/sm04moon)
- [SM06 LaikPyar](https://www.npmjs.com/package/@hypertant/sm06laikypar)
- [SM06 LaikPyar Straight](https://www.npmjs.com/package/@hypertant/sm06laikyparstraight)
- [SM07 Virus](https://www.npmjs.com/package/@hypertant/sm07virus)
- [SM08 AntiVirus](https://www.npmjs.com/package/@hypertant/sm08antivirus)
- [SM09 BeeZee](https://www.npmjs.com/package/@hypertant/sm09beezee)
- [Yunghkio](https://www.npmjs.com/package/@hypertant/yunghkio)

## Development

Each font keeps its original TTFs in `apps/<font>/tts/`. The shared builder in
`packages/font-tools/` generates `apps/<font>/woff2/` and a publish-ready
`apps/<font>/dist/` that matches the existing npm package layout.

```sh
pnpm build                                # build every package
pnpm --filter @hypertant/pyidaungsu build # build one font

pnpm --filter @hypertant/pyidaungsu publish
# or
pnpm font publish @hypertant/pyidaungsu
```

`pnpm publish` treats its positional argument as a folder, so publish through
`--filter` (or the `pnpm font publish` shortcut). The npm version lives in the
font's `package.json`.

Every font listed on the website is expected to have a published npm package.

## License

Repository code uses the MIT license. Font files retain their upstream licenses
and copyright notices; see each font directory for its license file.

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
