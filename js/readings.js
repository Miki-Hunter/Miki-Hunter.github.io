// Catalogue titles follow the language order in locale.js.
const readings = {}
function readObjects(data) {
  for (const row of data.trim().split('\n')) {
    const [id, ...texts] = row.split('|')
    if (!english[id] || texts.length !== 5) throw Error('Object ' + id)
    readings[id] = texts.map((s) => s.split('~'))
    addWords([english[id][0], ...readings[id].map((r) => r[0])].join('|'))
  }
}
readObjects(`
weic2205a|宇宙の崖|우주의 절벽|Falaises cosmiques|Acantilados cósmicos|Kosmische Klippen
heic0506a|子持ち銀河|소용돌이 은하|Galaxie du Tourbillon|Galaxia del Remolino|Strudelgalaxie
heic0515a|かに星雲|게성운|Nébuleuse du Crabe|Nebulosa del Cangrejo|Krebsnebel
heic1307a|馬頭星雲|말머리성운|Tête de Cheval|Cabeza de Caballo|Pferdekopfnebel
heic1501a|創造の柱|창조의 기둥|Piliers de la création|Pilares de la Creación|Säulen der Schöpfung
potm2208a|幻の銀河|유령 은하|Galaxie du Fantôme|Galaxia Fantasma|Phantomgalaxie
heic0601a|オリオン大星雲|오리온 대성운|Nébuleuse d’Orion|Nebulosa de Orión|Orionnebel
opo0840a|ヘルクレス座球状星団|헤르쿨레스 구상성단|Amas d’Hercule|Cúmulo de Hércules|Herkuleshaufen
weic2209a|ウェッブ初の深宇宙画像|웹의 첫 심우주 사진|Premier champ profond de Webb|Primer campo profundo de Webb|Webbs erstes Tiefenfeld
heic1502a|アンドロメダ銀河|안드로메다은하|Galaxie d’Andromède|Galaxia de Andrómeda|Andromedagalaxie
heic0414a|キャッツアイ星雲|고양이 눈 성운|Œil de Chat|Ojo de Gato|Katzenaugennebel
weic2208a|ステファンの五つ子|스테판의 오중주|Quintette de Stephan|Quinteto de Stephan|Stephans Quintett
heic0715a|巨大星のゆりかご|거대 별의 요람|Berceau de géantes|Cuna de gigantes|Wiege der Riesen
heic0910h|蝶星雲|나비성운|Papillon|Nebulosa Mariposa|Schmetterlingsnebel
heic1608a|しゃぼん玉星雲|거품성운|Bulle|Burbuja|Blasennebel
heic1526a|原始星のジェット|원시별 제트|Jets protostellaires|Chorros protoestelares|Protostellare Jets
ngc602|小マゼラン雲の星団|소마젤란은하 성단|Amas du Petit Nuage|Cúmulo de la Pequeña Nube|Haufen der Kleinen Magellanschen Wolke
weic2207a|南のリング星雲|남쪽 고리 성운|Anneau austral|Anillo del Sur|Südlicher Ringnebel
potw1343a|プロキシマ・ケンタウリ|프록시마 센타우리|Proxima du Centaure|Próxima Centauri|Proxima Centauri
weic2323a|エウロパ|유로파|Europe|Europa|Europa
sun|太陽|태양|Soleil|Sol|Sonne
moon|月|달|Lune|Luna|Mond
mercury|水星|수성|Mercure|Mercurio|Merkur
venus|金星|금성|Vénus|Venus|Venus
earth|地球|지구|Terre|Tierra|Erde
mars|火星|화성|Mars|Marte|Mars
jupiter|木星|목성|Jupiter|Júpiter|Jupiter
saturn|土星|토성|Saturne|Saturno|Saturn
uranus|天王星|천왕성|Uranus|Urano|Uranus
neptune|海王星|해왕성|Neptune|Neptuno|Neptun
`)
function translateObject(o) {
  if (lang === 'en') return o
  const [name] = readings[o.id][Object.keys(languages).indexOf(lang) - 2]
  const distances = [
    '7 600',
    '25 000 000',
    '6 500',
    '1 300',
    '7 000',
    '32 000 000',
    '1 400',
    '25 000',
    null,
    '2 500 000',
    '3 000',
    '290 000 000',
    '20 000',
    '4 000',
    '8 000',
    '1 500',
    '200 000',
    '2 500',
    '4.24',
  ]
  const ly = distances[atlas.findIndex((a) => a.id === o.id)]
  const distance = ly ? ly + ' ' + localize('light years') : localize(o.distance)
  return {
    ...o,
    name,
    where: localize(o.where),
    cat: localize(o.cat),
    distance,
    lead: localize(o.lead),
    body: localize(o.body),
    more: localize(o.more),
  }
}
addWords(`
Guestbook|掲示板|방명록|Livre d’or|Firmas|Gästebuch
light years|光年|광년|années-lumière|años luz|Lichtjahre
4.6 billion yrs back|46億年前|46억 년 전|Il y a 4,6 milliards d’années|Hace 4600 millones de años|Vor 4,6 Mrd. Jahren
Orbits Jupiter|木星の衛星|목성 위성|Satellite de Jupiter|Satélite de Júpiter|Jupitermond
Icy moon|氷衛星|얼음 위성|Lune glacée|Luna helada|Eismond
Yellow dwarf|黄色矮星|황색 왜성|Naine jaune|Enana amarilla|Gelber Zwerg
Earth’s satellite|地球の衛星|지구 위성|Satellite terrestre|Satélite terrestre|Erdtrabant
384,400 km on average|平均384 400 km|평균 384 400 km|384 400 km en moyenne|384 400 km de media|Ø 384 400 km
8 min 19 s by light|光で8分19秒|빛으로 8분 19초|8 min 19 s de lumière|8 min 19 s de luz|8 min 19 s Lichtlaufzeit
Telescope image|観測画像|관측 사진|Observation|Observación|Aufnahme
Illustration|想像図|상상도|Illustration|Ilustración|Illustration
`)
