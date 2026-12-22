const languages = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  fr: 'Français',
  es: 'Español',
  de: 'Deutsch',
}
let lang = 'zh'
const phrases = new Map()
// English lookup key | Japanese | Korean | French | Spanish | German
function addWords(data) {
  for (const line of data.trim().split('\n')) {
    const [key, ...translations] = line.split('|')
    if (translations.length !== 5) throw Error('Invalid translation: ' + key)
    phrases.set(key, translations)
  }
}
function localize(value) {
  if (!lang || lang === 'zh' || lang === 'en') return value
  if (Array.isArray(value)) return value.map(localize)
  if (typeof value !== 'string') return value
  const i = Object.keys(languages).indexOf(lang) - 2
  let options = phrases.get(value)
  if (!options && value.startsWith('LESSON ')) return localize('LESSON') + value.slice(6)
  if (!options && value.startsWith('Scale · ')) return localize('Scale') + value.slice(5)

  if (/^\d+(?:\.\d+)?(?: AU)?$/.test(value)) return value
  if (!options?.[i]) throw new Error('Missing ' + lang + ' translation for ' + value)
  return options[i]
}
addWords(`
Home|ホーム|홈|Accueil|Inicio|Start
Journey|宇宙の旅|우주 여행|Voyage|Viaje|Reise
Atlas|天体図鑑|천체 도감|Atlas|Atlas|Atlas
Learn|天文教室|천문 교실|Cours|Clases|Kurse
Milestones|探査の歩み|탐사 기록|Découvertes|Hitos|Chronik
Night sky|星空案内|밤하늘|Ciel du soir|Cielo nocturno|Sternhimmel
Search|検索|검색|Chercher|Buscar|Suche
Bookmarks|ブックマーク|즐겨찾기|Favoris|Favoritos|Merkliste
Bookmark|保存|저장|Enregistrer|Guardar|Merken
Menu|メニュー|메뉴|Menu|Menú|Menü
Updated 21 Dec 2026|2026年12月21日更新|2026년 12월 21일 갱신|Mise à jour du 21 déc. 2026|Actualizado el 21 dic 2026|Stand 21.12.2026
About & credits|当サイトと出典|소개 및 출처|À propos et crédits|Acerca de y créditos|Über uns & Quellen
View all|一覧へ|전체 보기|Tout voir|Ver todo|Alle ansehen
Celestial Atlas|天体図鑑|천체 도감|Atlas céleste|Atlas celeste|Himmelsatlas
Astronomy Lab|天文教室|천문 교실|Atelier d’astronomie|Aula de astronomía|Astronomie-Labor
LESSON|レッスン|수업|Leçon|Lección|Lektion
Spiral Galaxy|渦巻銀河|나선 은하|Galaxie spirale|Galaxia espiral|Spiralgalaxie
Black hole|ブラックホール|블랙홀|Trou noir|Agujero negro|Schwarzes Loch
Audio|環境音|배경음|Son|Sonido|Ton
Home ambient sound|ホームの環境音|홈 배경음|Ambiance sonore|Sonido ambiental|Klangkulisse
Into the<br> Cosmos|星の海へ|별의 바다로|Vers les<br> étoiles|Hacia las<br> estrellas|Ins<br> Weltall
Into the Cosmos|星の海へ|별의 바다로|Vers les étoiles|Hacia las estrellas|Ins Weltall
From a single planet to billions of galaxies.<br>Follow light back through 13.8 billion years.|ひとつの惑星から無数の銀河へ。<br>光とともに138億年の時をさかのぼろう。|행성 하나에서 수많은 은하까지.<br>빛을 따라 138억 년을 거슬러 올라가세요.|Des planètes aux milliards de galaxies.<br>Remontez 13,8 milliards d’années de lumière.|De un planeta a miles de millones de galaxias.<br>Retrocede 13 800 millones de años con la luz.|Von Planeten zu Milliarden Galaxien.<br>Mit dem Licht 13,8 Milliarden Jahre zurück.
Start journey|旅を始める|여행 시작|En route|Viajar|Losreisen
Surprise me|おまかせ|무작위 탐색|Au hasard|Al azar|Zufallsziel
Previous slide|前の画像|이전 사진|Image précédente|Imagen anterior|Vorheriges Bild
Next slide|次の画像|다음 사진|Image suivante|Imagen siguiente|Nächstes Bild
WAVELENGTH LAB|波長の実験室|파장 실험실|Laboratoire optique|Laboratorio óptico|Lichtlabor
Through the Pillars of Creation|創造の柱を透かして見る|창조의 기둥 너머|Les Piliers de la création|Los Pilares de la Creación|Die Säulen der Schöpfung
Slide between Hubble’s visible and near-infrared views of the same pillars.|ハッブルの可視光と近赤外線画像を比較。|허블의 가시광선과 근적외선 사진을 비교하세요.|Comparez les vues de Hubble en lumière visible et proche infrarouge.|Compara las imágenes del Hubble en luz visible e infrarrojo cercano.|Vergleiche Hubbles Bilder im sichtbaren Licht und nahen Infrarot.
Compare wavelengths|波長を比べる|파장 비교|Comparer|Comparar|Vergleichen
What’s up tonight?|今夜の星空は？|오늘 밤의 별은?|Que voir ce soir ?|¿Qué ver esta noche?|Was leuchtet heute Nacht?
Set your city and time to see the stars above you.|都市と時刻を選んで星図を表示。|도시와 시간을 선택하세요.|Choisissez un lieu et une heure.|Elige ciudad y hora.|Wähle Ort und Uhrzeit.
Look closer at planets, stellar nurseries and galaxies beyond the Milky Way.|惑星、星のゆりかご、銀河系の外の世界を訪ねよう。|행성, 별의 요람, 은하수 너머의 은하를 탐험하세요.|Explorez planètes, pouponnières d’étoiles et galaxies lointaines.|Explora planetas, cunas estelares y galaxias lejanas.|Erkunde Planeten, Sternentstehungsgebiete und ferne Galaxien.
All|すべて|전체|Tout|Todo|Alle
Galaxies|銀河|은하|Galaxies|Galaxias|Galaxien
Nebulae|星雲|성운|Nébuleuses|Nebulosas|Nebel
Stars|恒星|항성|Étoiles|Estrellas|Sterne
Clusters|星団|성단|Amas|Cúmulos|Sternhaufen
Stellar remnants|星の残骸|별의 잔해|Vestiges stellaires|Remanentes|Sternreste
Solar System|太陽系|태양계|Système solaire|Sistema solar|Sonnensystem
Fly2Sun · AI-generated illustration|Fly2Sun · AIによる想像図|Fly2Sun · AI 상상도|Fly2Sun · Illustration par IA|Fly2Sun · Ilustración con IA|Fly2Sun · KI-Illustration
Illustration · textures by |想像図・テクスチャ提供 |상상도 · 텍스처 |Illustration · textures de |Ilustración · texturas de |Illustration · Texturen von
View image|画像を表示|이미지 보기|Agrandir|Ampliar|Bild öffnen
Mean radius|平均半径|평균 반지름|Rayon moyen|Radio medio|Mittlerer Radius
Orbit|公転周期|공전 주기|Période|Periodo|Umlaufzeit
days|日|일|jours|días|Tage
A closer look|もっと詳しく|더 깊이|À la loupe|Más de cerca|Genauer betrachtet
Source material|出典|출처|Source|Fuente|Quelle
Next · |次へ · |다음 · |Suite · |Siguiente · |Weiter ·
One sky, two wavelengths|ひとつの空、ふたつの波長|같은 하늘, 두 파장|Un ciel, deux longueurs d’onde|Un cielo, dos longitudes de onda|Ein Himmel, zwei Wellenlängen
Move the slider to compare visible light on the left with near-infrared on the right.|左が可視光、右が近赤外線です。|왼쪽은 가시광선, 오른쪽은 근적외선입니다.|Visible à gauche, infrarouge proche à droite.|Luz visible a la izquierda, infrarrojo cercano a la derecha.|Links sichtbares Licht, rechts nahes Infrarot.
Visible light fraction|可視光の割合|가시광선 비율|Part visible|Fracción visible|Sichtbarer Anteil
Webb infrared composite|ウェッブの赤外線画像|웹 적외선 합성|Image infrarouge de Webb|Infrarrojo de Webb|Webbs Infrarotbild
How big are the planets?|惑星の大きさ|행성의 크기|Taille des planètes|Tamaño de los planetas|Größenvergleich
Mean radii shown to scale. One AU is roughly the mean Earth–Sun distance.|平均半径を比較。1 AUは地球と太陽の平均距離にほぼ等しい。|평균 반지름 비교. 1 AU는 지구와 태양 사이의 평균 거리에 가깝습니다.|Rayons moyens à l’échelle. 1 AU vaut environ la distance moyenne Terre–Soleil.|Radios a escala. 1 AU equivale aproximadamente a la distancia media Tierra-Sol.|Mittlere Radien im Maßstab. 1 AU entspricht etwa dem mittleren Abstand Erde–Sonne.
Rocky planet|岩石惑星|암석 행성|Planète rocheuse|Planeta rocoso|Gesteinsplanet
Gas giant|巨大ガス惑星|가스 거성|Géante gazeuse|Gigante gaseoso|Gasriese
Ice giant|巨大氷惑星|얼음 거대 행성|Géante de glace|Gigante helado|Eisriese
LOOKBACK TIME|光の旅の時間|빛의 여행 시간|Temps de trajet|Tiempo de viaje|Lichtlaufzeit
Read more|詳しく|자세히|En savoir plus|Leer más|Mehr erfahren
Previous stop|前の地点|이전 지점|Étape précédente|Parada anterior|Vorige Station
Next stop|次の地点|다음 지점|Étape suivante|Parada siguiente|Nächste Station
Journey stop|旅の地点|여행 지점|Étape|Parada|Station
Slide back in time. Stops are evenly spaced. Times approximate how long the light traveled to Earth. Because space expands, present distance to a distant galaxy differs from light speed times lookback time.|各地点は等間隔で、光が地球に届くまでの概算時間を表示。宇宙膨張のため現在の距離は光速×時間とは異なります。|각 지점은 등간격이며 빛이 도달한 시간의 근삿값입니다. 우주 팽창으로 현재 거리는 빛의 속도와 시간의 곱과 다릅니다.|Étapes à intervalles égaux, durées approximatives. À cause de l’expansion, la distance actuelle diffère du produit de la durée par la vitesse de la lumière.|Etapas equidistantes y tiempos aproximados. Por la expansión, la distancia actual difiere del tiempo de viaje multiplicado por la velocidad de la luz.|Gleiche Abstände, ungefähre Laufzeiten. Durch die Expansion ist die heutige Entfernung nicht einfach Lichtgeschwindigkeit mal Laufzeit.
Redshift z|赤方偏移 z|적색편이 z|Décalage vers le rouge z|Corrimiento al rojo z|Rotverschiebung z
Planet to star radius ratio|惑星と恒星の半径比|행성과 항성의 반지름 비|Rapport des rayons planète/étoile|Razón de radios planeta/estrella|Radienverhältnis Planet/Stern
Blue shows the emitted wave. Orange shows the received wave. Colors are labels only.|青は放射時、橙は受信時の波形。色は区別用です。|파랑은 방출파, 주황은 수신파입니다. 색은 구분용입니다.|Bleu pour l’émission, orange pour la réception. Couleurs symboliques.|Azul para emisión, naranja para recepción. Colores simbólicos.|Blau zeigt die ausgesandte, Orange die empfangene Welle. Farben symbolisch.
Schematic light curve at right. Time runs left to right. A deeper dip means more light blocked.|右は光度曲線。右へ時間が進み、谷が深いほど多くの光を遮ります。|오른쪽 광도 곡선에서 시간이 오른쪽으로 흐르며 깊을수록 빛을 많이 가립니다.|À droite, la courbe de lumière. Plus le creux est profond, plus la lumière est occultée.|A la derecha, curva de luz. Una caída mayor indica más luz bloqueada.|Rechts die Lichtkurve. Je tiefer die Senke, desto mehr Licht wird verdeckt.
Further reading|参考資料|더 읽기|Pour approfondir|Más información|Weiterlesen
Next lesson|次のレッスン|다음 수업|Cours suivant|Siguiente lección|Nächste Lektion
Brightness dip|減光率|밝기 감소|Baisse de luminosité|Caída de brillo|Helligkeitsabfall
Begin with a question. Put an idea to the test.|疑問から始めて、実験してみよう。|질문을 던지고 실험해 보세요.|Partez d’une question et expérimentez.|Empieza con una pregunta y experimenta.|Mit einer Frage beginnt das Experiment.
From ancient starlight to samples of the lunar far side, revisit observations and missions that changed our view.|古代の星の光から月の裏側の試料まで。|오래된 별빛부터 달 뒷면의 시료까지.|De la lumière des premières étoiles aux échantillons lunaires.|De la luz primordial a las muestras lunares.|Vom ersten Sternenlicht bis zu Proben der Mondrückseite.
About Fly2Sun|サイトについて|사이트 소개|À propos|Acerca de|Über Fly2Sun
For everyone who looks up at the stars.|星を見上げるすべての人へ。|별을 올려다보는 모두에게.|Pour tous les curieux du ciel.|Para quienes miran las estrellas.|Für alle, die zu den Sternen schauen.
Image credits|画像の出典|이미지 출처|Crédits images|Créditos de imágenes|Bildnachweise
Data & resources|データと資料|데이터 및 자료|Données et ressources|Datos y recursos|Daten und Quellen
Search Fly2Sun|サイト内検索|검색|Recherche|Buscar|Suche
Close|閉じる|닫기|Fermer|Cerrar|Schließen
Object, ID or topic…|天体・番号・テーマ…|천체, 번호, 주제…|Astre, numéro, sujet…|Astro, código o tema…|Objekt, ID oder Thema…
Use the bookmark on any atlas card to save it here.|図鑑のしおりで保存できます。|도감에서 북마크를 눌러 저장하세요.|Utilisez le signet de l’atlas.|Guarda objetos desde el atlas.|Über das Lesezeichen im Atlas speichern.
No results. Try a different keyword.|見つかりません。|검색 결과 없음|Aucun résultat.|Sin resultados.|Keine Treffer.
Bookmarked|保存しました|저장 완료|Enregistré|Guardado|Gespeichert
Bookmark removed|解除しました|삭제 완료|Favori supprimé|Eliminado|Entfernt
Saved for this visit only|今回のみ保存|이번에만 저장|Pour cette visite|Solo esta visita|Nur vorübergehend
Audio unavailable|音声が利用できません|소리 없음|Son indisponible|Sin sonido|Kein Ton
`)
