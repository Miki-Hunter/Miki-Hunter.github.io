// Full-length article translations, keyed by source paragraph.
for (const [key, row] of Object.entries({
  'Move the slider to compare visible light on the left with near-infrared on the right.': [
    'スライダを動かして、左側の可視光と右側の近赤外線を比較します。',
    '슬라이더를 이동하여 왼쪽의 가시광선을 오른쪽에 근적외선으로 비교합니다.',
    'Déplacez le curseur pour comparer la lumière visible à gauche avec le proche infrarouge à droite.',
    'Mueva el control deslizante para comparar la luz visible a la izquierda con el infrarrojo cercano a la derecha.',
    'Bewegen Sie den Schieberegler, um das sichtbare Licht auf der linken Seite mit dem rechts nahen Infrarot zu vergleichen.',
  ],
  'Slide back in time. Stops are evenly spaced. Times approximate how long the light traveled to Earth. Because space expands, present distance to a distant galaxy differs from light speed times lookback time.':
    [
      '時間をさかのぼります。 ストップは等間隔です。 光が地球に移動した時間の概算。 空間が拡大するため、遠く離れた銀河への距離は、光速の時間のルックバック時間とは異なります。',
      '시간을 거슬러 올라갑니다. 정류장이 균일하게 간격을 두고 있습니다. 빛이 지구로 이동한 시간과 비슷합니다. 공간이 팽창하기 때문에 먼 은하까지의 현재 거리는 광속 시간 룩백 시간과 다릅니다.',
      "glisser dans le temps. Les arrêts sont régulièrement espacés. fois environ combien de temps la lumière s'est rendue sur Terre. Étant donné que l'espace se développe, la distance actuelle à une galaxie éloignée diffère du temps de retour en temps de la vitesse de la lumière.",
      'Deslízate hacia atrás en el tiempo. Las paradas están espaciadas uniformemente. tiempos aproximados cuánto tiempo la luz viajó a la Tierra. Debido a que el espacio se expande, la distancia actual a una galaxia distante difiere de los tiempos de velocidad de la luz.',
      'Rutschen Sie in der Zeit zurück. Stopps sind gleichmäßig verteilt. Zeiten ungefähr, wie lange das Licht auf die Erde gefahren ist. Da sich der Raum ausdehnt, unterscheidet sich die gegenwärtige Entfernung zu einer entfernten Galaxie von der Zeit der Lookback-Zeit der Lichtgeschwindigkeit.',
    ],
  'Blue shows the emitted wave. Orange shows the received wave. Colors are labels only.': [
    '青は放出された波を示しています。 オレンジは受信波を示しています。 色はラベルのみです。',
    '파란색은 방출된 파동을 보여줍니다. 주황색은 수신된 웨이브를 보여줍니다. 색상은 레이블입니다.',
    'Le bleu montre la vague émise. Orange montre la vague reçue. Les couleurs ne sont que des étiquettes.',
    'El azul muestra la onda emitida. Naranja muestra la onda recibida. Los colores son solo etiquetas.',
    'Blau zeigt die emittierte Welle. Orange zeigt die empfangene Welle. Farben sind nur Etiketten.',
  ],
  'Schematic light curve at right. Time runs left to right. A deeper dip means more light blocked.': [
    '右が光線図。 時間は左から右に流れます。 ディップが深いということは、より多くの光が遮られることを意味します。',
    '오른쪽의 개략적인 광 곡선. 시간은 왼쪽에서 오른쪽으로 진행됩니다. 더 깊은 딥은 더 많은 빛이 차단됨을 의미합니다.',
    'Courbe de lumière schématique à droite. Le temps est de gauche à droite. Une baisse plus profonde signifie plus de lumière bloquée.',
    'Curva de luz esquemática a la derecha. El tiempo corre de izquierda a derecha. Una caída más profunda significa más luz bloqueada.',
    'Schematische Lichtkurve rechts. Die Zeit läuft von links nach rechts. Ein tieferes Dip bedeutet mehr Licht blockiert.',
  ],
  'From ancient starlight to samples of the lunar far side, revisit observations and missions that changed our view.':
    [
      '古代の星明かりから月の向こう側のサンプルまで、私たちの見方を変えた観測とミッションを再訪してください。',
      '고대 별빛부터 달빛의 샘플까지, 우리의 시야를 바꾼 관측과 임무를 다시 방문하십시오.',
      "De l'ancienne lumière des étoiles aux échantillons de l'autre côté lunaire, revisitez les observations et les missions qui ont changé notre point de vue.",
      'Desde la antigua luz de las estrellas hasta las muestras del lado lejano lunar, revisita las observaciones y las misiones que cambiaron nuestra visión.',
      'Vom alten Sternenlicht bis hin zu Proben der fernen Seite des Mondes, überdenken Sie Beobachtungen und Missionen, die unsere Sichtweise veränderten.',
    ],
  'An independently maintained multilingual astronomy site. Reviewed through 21 December 2026. Distances are approximate and may vary across studies. Sky calculations run locally and are unsuitable for navigation. Language and bookmarks stay in your browser.':
    [
      '独立して維持管理された多言語天文学サイト。 2026 年 12 月 21 日までのレビュー。距離はおおよそのもので、研究によって異なる場合があります。 空の計算はローカルで実行され、ナビゲーションには適していません。 言語とブックマークはブラウザに残ります。',
      '독립적으로 유지 관리되는 다국어 천문학 사이트. 2026년 12월 21일까지 검토. 거리는 대략적인 것이며 연구마다 다를 수 있습니다. Sky 계산은 로컬에서 실행되며 탐색에 적합하지 않습니다. 언어와 책갈피는 브라우저에 남아 있습니다.',
      "Un site d'astronomie multilingue géré de manière indépendante. Révisé jusqu'au 21 décembre 2026. Les distances sont approximatives et peuvent varier selon les études. Les calculs du ciel s'exécutent localement et ne conviennent pas à la navigation. La langue et les signets restent dans votre navigateur.",
      'Un sitio de astronomía multilingüe mantenido de forma independiente. Revisado hasta el 21 de diciembre de 2026. Las distancias son aproximadas y pueden variar según los estudios. Los cálculos de Sky se ejecutan localmente y no son adecuados para la navegación. El idioma y los marcadores permanecen en su navegador.',
      'Eine unabhängig gepflegte mehrsprachige Astronomie-Site. bis zum 21. Dezember 2026 überprüft. Die Entfernungen sind ungefähr und können zwischen den Studien variieren. Sky-Berechnungen werden lokal ausgeführt und sind für die Navigation ungeeignet. Sprache und Lesezeichen bleiben in Ihrem Browser.',
    ],
  'The first two home covers are artistic illustrations. The atlas uses observations, mosaics and data maps. Colours may represent invisible wavelengths. Images are resized and converted to WebP. Cards may be cropped. Sources and licences appear below.':
    [
      '最初の 2 つのホーム カバーは芸術的なイラストです。 アトラスは、観測、モザイク、データ マップを使用します。 色は、目に見えない波長を表している場合があります。 画像のサイズが変更され、WebP に変換されます。 カードがトリミングされる場合があります。 ソースとライセンスは以下に表示されます。',
      '처음 두 개의 홈 커버는 예술적 삽화입니다. 아틀라스는 관측, 모자이크, 데이터 맵을 사용합니다. 색상은 보이지 않는 파장을 나타낼 수 있습니다. 이미지의 크기가 조정되고 WebP로 변환됩니다. 카드가 잘릴 수 있습니다. 소스 및 라이선스는 아래에 표시됩니다.',
      "Les deux premières couvertures de maison sont des illustrations artistiques. L'Atlas utilise des observations, des mosaïques et des cartes de données. Les couleurs peuvent représenter des longueurs d'onde invisibles. Les images sont redimensionnées et converties en WebP. Les cartes peuvent être recadrées. Les sources et licences apparaissent ci-dessous.",
      'Las dos primeras portadas de casa son ilustraciones artísticas. El Atlas utiliza observaciones, mosaicos y mapas de datos. Los colores pueden representar longitudes de onda invisibles. Las imágenes se redimensionan y se convierten a WebP. Las tarjetas pueden ser recortadas. Las fuentes y las licencias aparecen a continuación.',
      'Die ersten beiden Home Cover sind künstlerische Illustrationen. Der Atlas verwendet Beobachtungen, Mosaike und Datenkarten. Farben können unsichtbare Wellenlängen darstellen. Die Bilder werden in der Größe geändert und in WebP konvertiert. Karten können beschnitten werden. Quellen und Lizenzen werden unten angezeigt.',
    ],
  'Zenith at center, horizon at rim. Hold overhead facing north, east to the left. Approximate J2000 projection to magnitude 4.8. Sun, Moon, planets, daylight and terrain are omitted. Mean-cycle lunar phase can differ by about a day.':
    [
      'ゼニスが中央に、地平線がリムに。 頭上を北向き、東を左に押します。 J2000 プロジェクションからマグニチュード 4.8 まで。 太陽、月、惑星、日光、地形は省略されています。 平均サイクルの月の位相は、約 1 日で異なります。',
      '중앙의 천정, 가장자리의 수평선. 북쪽을 향한 머리 위, 동쪽을 향하게 하십시오. 규모 4.8에 대한 대략적인 J2000 예측. 태양, 달, 행성, 일광 및 지형은 생략됩니다. 평균 주기 음력 단계는 약 하루 정도 다를 수 있습니다.',
      "Zenith au centre, Horizon à Rim. Tenir au-dessus de la tête face au nord, est à gauche. Projection approximative J2000 à magnitude 4,8. Le soleil, la lune, les planètes, la lumière du jour et le terrain sont omis. La phase lunaire de cycle moyen peut différer d'environ une journée.",
      'Zenith en el centro, horizonte en el borde. Sostenga la cabeza orientada al norte, al este a la izquierda. Proyección J2000 aproximada a la magnitud 4.8. Se omiten el sol, la luna, los planetas, la luz del día y el terreno. La fase lunar de ciclo medio puede diferir en aproximadamente un día.',
      'Zenith in der Mitte, Horizont am Rand. Halten Sie oben nach Norden, nach Osten nach links. Ungefähre J2000-Projektion auf die Stärke 4,8. Sonne, Mond, Planeten, Tageslicht und Gelände werden weggelassen. Die Mondphase des Mittelzyklus kann sich um etwa einen Tag unterscheiden.',
    ],
  'Check cloud cover and moonlight. Go with a companion to a safe open site away from streetlights. Allow 20–30 minutes for dark adaptation. Dim your screen, avoid white lights, and look just beside a faint object to try averted vision.':
    [
      '雲量と月明かりを確認してください。 コンパニオンと一緒に、街灯から離れた安全なオープン サイトに行きましょう。 暗い適応には 20 ～ 30 分かかります。 画面を暗くし、白いライトを避け、かすかな物体のすぐそばを見て、視野をそらしてみてください。',
      '구름 덮개와 달빛을 확인하십시오. 가로등에서 떨어진 안전한 개방된 사이트로 동반자와 함께 가십시오. 어두운 적응을 위해 20-30분을 허용하십시오. 화면을 어둡게 하고 흰색 조명을 피하고 희미한 물체 옆을 바라보면 시야를 피할 수 있습니다.',
      "Vérifiez la couverture nuageuse et le clair de lune. Allez avec un compagnon à un site ouvert en toute sécurité loin des lampadaires. Prévoyez 20 à 30 minutes pour une adaptation sombre. Tapez votre écran, évitez les lumières blanches et regardez juste à côté d'un objet faible pour essayer une vision évitée.",
      'Check cloud cover and moonlight. Vaya con un compañero a un sitio abierto seguro lejos de las farolas. Espere de 20 a 30 minutos para la adaptación oscura. Atenúe su pantalla, evite las luces blancas y mire justo al lado de un objeto tenue para probar la visión evitada.',
      'Überprüfen Sie die Wolkendecke und das Mondlicht. Gehen Sie mit einem Begleiter auf eine sichere, offene Seite abseits der Straßenlaternen. Warten Sie 20–30 Minuten für die dunkle Anpassung. Dimmen Sie Ihren Bildschirm, vermeiden Sie weiße Lichter und schauen Sie neben ein schwaches Objekt, um die abgewendete Sicht zu versuchen.',
    ],
  'Learn bright stars with your eyes first, then sweep clusters with binoculars. Near quarter Moon, follow the shadow line to find craters. Never stare at the Sun or aim binoculars, a telescope or a camera at it without a proper front-mounted solar filter.':
    [
      'まず肉眼で明るい星を覚え、双眼鏡で星団を探します。上弦や下弦の月では明暗の境界にクレーターが見えます。太陽を直視しないでください。対物側に専用の太陽観測用フィルターを正しく装着していない双眼鏡、望遠鏡、カメラを太陽に向けてはいけません。',
      '먼저 눈으로 밝은 별을 배우고 쌍안경으로 클러스터를 청소하십시오. Quarter Moon 근처에서 그림자 선을 따라 분화구를 찾으십시오. 태양을 쳐다보거나 쌍안경, 망원경 또는 카메라를 조준하지 말고 전면에 장착된 태양열 필터 없이.',
      "Apprenez d'abord les étoiles brillantes avec vos yeux, puis balayez les amas avec des jumelles. Près du quart de lune, suivez la ligne d'ombre pour trouver des cratères. Ne fixez jamais le soleil ou les jumelles de visée, un télescope ou une caméra sans filtre solaire approprié.",
      'Aprende estrellas brillantes con tus ojos primero, luego barre los grupos con binoculares. Cerca del cuarto de luna, siga la línea de sombra para encontrar cráteres. Nunca mire al sol ni apunte los binoculares, un telescopio o una cámara sin un filtro solar adecuado montado en la parte delantera.',
      'Lerne zuerst helle Sterne mit deinen Augen und fege dann Cluster mit einem Fernglas. In der Nähe von Quarter Moon folgen Sie der Schattenlinie, um Krater zu finden. Starren Sie niemals auf die Sonne oder ein Zielfernglas, ein Teleskop oder eine Kamera ohne einen geeigneten vorderen Solarfilter.',
    ],
  'At mid-northern latitudes, follow Orion’s belt southeast to Sirius. Join it to reddish Betelgeuse and Procyon to outline the Winter Triangle. Try Beijing at 22:00 on December 21 and trace it on the chart.':
    [
      '北半球の中緯度では、オリオン座の三つ星を南東に延ばすとシリウスが見つかります。赤みを帯びたベテルギウス、プロキオンと結ぶと冬の大三角になります。星図を北京の12月21日22時に合わせてみましょう。',
      '중부 북부 위도에서 오리온의 벨트를 따라 시리우스로 향합니다. 붉은색 베텔게우스와 프로키온에 가입하여 겨울 삼각형의 윤곽을 그리세요. 12월 21일 22:00에 베이징을 시도하고 차트에서 추적하십시오.',
      "Aux latitudes du centre du nord, suivez la ceinture d'Orion au sud-est jusqu'à Sirius. Rejoignez-le à Bételgeuse rougeâtre et à Procyon pour décrire le triangle hivernal. Essayez Pékin à 22h00 le 21 décembre et tracez-le sur le graphique.",
      'En las latitudes del medio norte, siga el cinturón de Orión hacia el sureste hasta Sirius. Únete a Reddish Betelgeuse y Procyon para delinear el triángulo de invierno. Prueba Beijing a las 22:00 del 21 de diciembre y trazalo en el gráfico.',
      'In der Mitte nördlicher Breiten folgen Sie Orions Gürtel südöstlich bis Sirius. Verbinden Sie es mit rötlichem Betelgeuse und Procyon, um das Winterdreieck zu skizzieren. Probieren Sie Peking am 21. Dezember um 22:00 Uhr aus und verfolgen Sie es auf der Tabelle.',
    ],
  'The Geminids peaked around December 13–14. Watch a wide area of sky without a telescope for meteors. Full Moon falls on December 24 at 01:28 UTC. Bright moonlight washes out faint nebulae, making bright stars a better target on nearby nights.':
    [
      '12 月 13 ～ 14 日頃、ジェミニンスはピークに達しました。 隕石の望遠鏡なしで広い空の領域を観察してください。 満月は 12 月 24 日 01:28 UTC に落ちます。 明るい月明かりがかすかな星雲を洗い流し、近くの夜に明るい星をより良いターゲットにします。',
      '쌍둥이자리는 12월 13일부터 14일까지 최고조에 달했습니다. 유성용 망원경 없이 넓은 하늘을 감상하세요. 보름달은 12월 24일 01:28 UTC에 있습니다. 밝은 달빛은 희미한 성운을 씻어내어 밝은 별을 가까운 밤에 더 나은 목표로 만듭니다.',
      'Les Gémeaux ont culminé entre le 13 et le 14 décembre. Observez un large espace de ciel sans télescope pour météores. La pleine lune tombe le 24 décembre à 01h28 UTC. Bright Moonlight lave les nébuleuses pâles, ce qui fait des étoiles brillantes une meilleure cible les nuits à proximité.',
      'Los Gemínidos alcanzaron su punto máximo alrededor del 13 al 14 de diciembre. Observe una amplia área de cielo sin un telescopio para los meteoros. La luna llena cae el 24 de diciembre a las 01:28 UTC. La luz de la luna brillante elimina las nebulosas débiles, lo que hace que las estrellas brillantes sean un mejor objetivo en las noches cercanas.',
      'Die Geminiden erreichten zwischen dem 13. und 14. Dezember ihren Höhepunkt. Beobachten Sie einen weiten Himmel ohne Teleskop für Meteore. Vollmond fällt am 24. Dezember um 01:28 UTC. Helles Mondlicht wäscht schwache Nebel aus und macht helle Sterne in den nahen Nächten zu einem besseren Ziel.',
    ],
  'Reload to fetch the star catalog': [
    'スター カタログを取得するためにリロードします',
    '스타 카탈로그를 가져오려면 다시 로드하십시오',
    'Recharger pour récupérer le catalogue des étoiles',
    'Recargar para buscar el catálogo de estrellas',
    'Neu laden, um den Star-Katalog abzurufen',
  ],
  'Three missions in space. Practise locally and choose whether to submit your score after each run.': [
    '宇宙での 3 つのミッション。 ローカルで練習し、各実行後にスコアを送信するかどうかを選択します。',
    '우주에서의 3개의 임무. 현지에서 연습하고 각 실행 후에 점수를 제출할지 여부를 선택하십시오.',
    "Trois missions dans l'espace. Entraînez-vous localement et choisissez de soumettre votre score après chaque course.",
    'Tres misiones en el espacio. Practique localmente y elija si desea enviar su puntaje después de cada carrera.',
    'Drei Missionen im Weltraum. Übe vor Ort und wähle aus, ob du deine Punktzahl nach jedem Lauf einreichen möchtest.',
  ],
  'Submitting sends a random device identifier and the controls used during this run for server verification. The board shows only a pilot code and the best score per pilot.':
    [
      '送信するのはランダムな端末識別子と今回の操作記録です。サーバーで得点を再計算し、ランキングには識別コードと最高得点だけを表示します。',
      '제출하면 무작위 기기 식별자와 이번 게임의 조작 기록이 전송됩니다. 서버가 점수를 다시 계산합니다. 순위표에는 조종사 코드와 최고 점수만 표시됩니다.',
      "La soumission envoie un identifiant de périphérique aléatoire et les contrôles utilisés lors de cette exécution pour la vérification du serveur. Le conseil d'administration n'affiche qu'un code pilote et le meilleur score par pilote.",
      'El envío envía un identificador de dispositivo aleatorio y los controles utilizados durante esta ejecución para la verificación del servidor. El tablero muestra solo un código piloto y la mejor puntuación por piloto.',
      'Senden sendet eine zufällige Gerätekennung und die während dieses Laufs verwendeten Steuerelemente für die Serverüberprüfung. Das Board zeigt nur einen Pilotcode und die beste Punktzahl pro Pilot.',
    ],
  'Long replay saved locally only.': [
    'ローカルでのみ保存されたロング リプレイ。',
    '로컬에서만 저장된 긴 재생.',
    'Longue rediffusion enregistrée localement.',
    'La repetición larga se ha guardado localmente solamente.',
    'Lange Wiederholung nur lokal gespeichert.',
  ],
  'Upload failed. Your local score is safe.': [
    'アップロードに失敗しました。 あなたのローカルスコアは安全です。',
    '업로드에 실패했습니다. 귀하의 지역 점수는 안전합니다.',
    'Échec du téléchargement. Votre score local est sûr.',
    'Error de carga. Su puntaje local es seguro.',
    'Hochladen fehlgeschlagen. Ihre lokale Punktzahl ist sicher.',
  ],
  'Hold left or right for lateral thrust. Hold the up arrow or space for lift. Land on the cyan pad with horizontal speed at most 1.5 m/s and descent at most 2.5 m/s. Precision, gentle contact and spare fuel earn points.':
    [
      '左右のキーで横移動、上矢印かスペースキーで上向きに噴射。水色の着陸帯に水平速度1.5 m/s以下、降下速度2.5 m/s以下で着陸します。中心に近く、速度が低く、燃料が多く残るほど高得点です。',
      '좌우 키로 옆 방향 추력을, 위쪽 키나 스페이스바로 위쪽 추력을 조절하세요. 수평 속도 1.5 m/s 이하, 하강 속도 2.5 m/s 이하로 청록색 구역에 착륙하세요. 중심에 가까울수록, 부드럽게 내릴수록, 연료가 많이 남을수록 점수가 높습니다.',
      'Maintenez les flèches gauche et droite pour vous déplacer, et la flèche haut ou la barre d’espace pour freiner la descente. Posez-vous sur la zone turquoise à 1,5 m/s au maximum à l’horizontale et 2,5 m/s à la verticale. Visez le centre et économisez le carburant.',
      'Mantén pulsadas las flechas laterales para desplazarte y la flecha arriba o la barra espaciadora para frenar. Aterriza en la zona turquesa sin superar 1,5 m/s en horizontal ni 2,5 m/s al descender. Ganas puntos por precisión, suavidad y combustible restante.',
      'Steuere mit Links und Rechts. Pfeil nach oben oder Leertaste gibt Auftrieb. Lande auf dem türkisfarbenen Feld mit höchstens 1,5 m/s seitlich und 2,5 m/s abwärts. Präzision, sanftes Aufsetzen und Resttreibstoff bringen Punkte.',
    ],
  'Aim above the probe or use the sliders to set direction and speed. Dots predict only the first 1.5 seconds. Pass three gates in order for 1000 points each and a time bonus for all three. Collision, escape or timeout ends the flight.':
    [
      '探査機の上方をタップするか、スライダーで方向と速さを調整します。点線は最初の1.5秒の予測です。順番にくぐると各1000点、全部通過すると時間ボーナス。衝突、画面外への移動、時間切れで終了です。',
      '탐사선 위쪽을 누르거나 슬라이더로 각도와 속도를 조절하세요. 점선은 처음 1.5초의 예상 경로입니다. 순서대로 통과하면 고리당 1000점, 세 고리를 모두 통과하면 시간 보너스를 받습니다. 충돌하거나 화면을 벗어나거나 시간이 다 되면 끝납니다.',
      "Visez au-dessus de la sonde ou utilisez les curseurs pour définir la direction et la vitesse. Les points ne prédisent que les 1,5 premières secondes. Passez trois portes dans l'ordre pour 1 000 points chacun et un bonus de temps pour les trois. La collision, l'évasion ou le délai d'attente mettent fin au vol.",
      'Apunte por encima de la sonda o use los controles deslizantes para establecer la dirección y la velocidad. Los puntos predicen solo los primeros 1,5 segundos. Pase tres puertas para 1000 puntos cada una y una bonificación de tiempo para los tres. Colisión, escape o tiempo de espera termina el vuelo.',
      'Zielen Sie über die Sonde oder verwenden Sie die Schieberegler, um Richtung und Geschwindigkeit einzustellen. Punkte sagen nur die ersten 1,5 Sekunden voraus. Übergeben Sie drei Tore, um jeweils 1000 Punkte und einen Zeitbonus für alle drei zu erhalten. Kollision, Flucht oder Timeout beendet den Flug.',
    ],
  'Tap where a rock will be in a moment. Charges explode after about 0.43 seconds and need 0.4 seconds to reload. Aim ahead for altitude and streak bonuses. Defend for 45 seconds and lose fewer than four shields. You can also aim with arrows and fire with space.':
    [
      '隕石の進路を先読みしてタップ。迎撃弾は約0.43秒後に爆発し、次弾の装填に0.4秒かかります。高い位置での連続命中を狙いましょう。45秒間、通過を3個以内に抑えると成功。矢印キーで照準を動かし、スペースキーでも撃てます。',
      '운석이 곧 지날 곳을 누르세요. 요격탄은 약 0.43초 뒤 폭발하고 재장전에는 0.4초가 걸립니다. 높은 곳에서 연속으로 명중하면 보너스를 받습니다. 45초 동안 운석을 3개 이하로 놓치면 성공입니다. 방향키로 조준하고 스페이스바로 발사할 수도 있습니다.',
      'Visez la position future du rocher. Le tir explose après 0,43 s et le rechargement dure 0,4 s. Enchaînez les tirs réussis en altitude. Laissez passer au plus trois rochers en 45 s. Vous pouvez aussi viser avec les flèches et tirer avec la barre d’espace.',
      'Toca el punto por donde pasará la roca. La carga explota a los 0,43 s y tarda 0,4 s en recargarse. Encadena impactos a gran altura. Deja pasar como máximo tres rocas en 45 s. También puedes apuntar con las flechas y disparar con la barra espaciadora.',
      'Tippe auf die vorausberechnete Position. Die Ladung explodiert nach etwa 0,43 s und lädt in 0,4 s nach. Ziele hoch und lande mehrere Treffer in Folge. Lass in 45 s höchstens drei Brocken durch. Alternativ mit Pfeiltasten zielen und mit der Leertaste feuern.',
    ],
  'Mass and horizon radius of a nonrotating black hole': [
    '非回転ブラック ホールの質量と地平線の半径',
    '회전하지 않는 블랙홀의 질량 및 수평선 반경',
    "Masse et rayon d'horizon d'un trou noir non tournant",
    'Radio de masa y horizonte de un agujero negro no giratorio',
    'Masse und Horizontradius eines nicht rotierenden Schwarzen Lochs',
  ],
  'Relative orbital period at constant speed': [
    '一定速度での相対軌道周期',
    '일정한 속도의 상대 궤도 주기',
    'Période orbitale relative à vitesse constante',
    'Periodo orbital relativo a velocidad constante',
    'Relative Umlaufzeit bei konstanter Geschwindigkeit',
  ],
  'Relative lifetime with twice the fuel and variable luminosity': [
    '燃料と可変光度の 2 倍の相対寿命',
    '연료 및 가변 광도가 2배인 상대 수명',
    'Durée de vie relative avec deux fois le carburant et la luminosité variable',
    'Vida útil relativa con el doble de combustible y luminosidad variable',
    'Relative Lebensdauer mit doppeltem Kraftstoff und variabler Leuchtkraft',
  ],
  'Relative enclosed mass at constant orbital speed': [
    '一定の軌道速度での相対密閉質量',
    '일정한 궤도 속도에서 상대적인 밀폐된 질량',
    'Masse relative fermée à vitesse orbitale constante',
    'Masa cerrada relativa a velocidad orbital constante',
    'Relative geschlossene Masse bei konstanter Umlaufgeschwindigkeit',
  ],
  'Expansion factor since emission and temperature at emission': [
    '排出および放出時の温度からの膨張係数',
    '팽창 계수 배출 및 배출 시 온도 이후',
    "Facteur d'expansion depuis l'émission et la température à l'émission",
    'Factor de expansión desde emisión y temperatura en emisión',
    'Expansionsfaktor seit Emission und Temperatur bei Emission',
  ],
  'Relative surface area per volume for a given radius': [
    '特定の半径の体積あたりの相対表面積',
    '주어진 반경에 대한 볼륨당 상대 표면적',
    'Surface relative par volume pour un rayon donné',
    'Área superficial relativa por volumen para un radio dado',
    'Relative Oberfläche pro Volumen für einen bestimmten Radius',
  ],
  'Equatorial speed for a radius of 70000 kilometres and a variable rotation period': [
    '半径 70000 キロメートルの赤道速度と可変回転周期',
    '반경 70000km의 적도 속도와 가변 회전 주기',
    'Vitesse équatoriale pour un rayon de 70 000 kilomètres et une période de rotation variable',
    'Velocidad ecuatorial para un radio de 70000 kilómetros y un período de rotación variable',
    'Äquatoriale Geschwindigkeit für einen Radius von 70000 Kilometern und eine variable Drehdauer',
  ],
  'Orbital period at different ring radii around the same planet': [
    '同じ惑星の周りの異なるリング半径での軌道周期',
    '같은 행성의 다른 고리 반경에서 궤도 주기',
    "Période orbitale à différents rayons de l'anneau autour de la même planète",
    'Período orbital en diferentes radios de anillo alrededor del mismo planeta',
    'Umlaufzeit an verschiedenen Ringradien um denselben Planeten',
  ],
  'Orbits per Jupiter year and the radius of the resonance': [
    '木星あたりの軌道と共鳴の半径',
    '목성 연도별 궤도 및 공명 반경',
    'Orbites par année de Jupiter et rayon de résonance',
    'órbitas por año de Júpiter y el radio de la resonancia',
    'Umlaufbahnen pro Jupiterjahr und der Resonanzradius',
  ],
  'Solar flux relative to Earth at a given distance': [
    '特定の距離での地球に対する太陽フラックス',
    '주어진 거리에서 지구에 대한 태양 플럭스',
    'Flux solaire par rapport à la Terre à une distance donnée',
    'Flujo solar relativo a la Tierra a una distancia dada',
    'Sonnenfluss relativ zur Erde in einer bestimmten Entfernung',
  ],
  'Period for a given semimajor axis ignoring perturbations': [
    '摂動を無視する特定の長半径の周期',
    '섭동을 무시하는 주어진 반장축에 대한 기간',
    "Période d'un semi-grandeur donné en ignorant les perturbations",
    'Periodo para un semieje mayor dado ignorando las perturbaciones',
    'Zeitraum für eine bestimmte Halbmajor-Achse ignorieren Störungen',
  ],
  'Travel time across one astronomical unit at constant solar wind speed': [
    '一定の太陽風速度で 1 つの天文ユニットを移動する時間',
    '일정한 태양풍 속도에서 하나의 천문 단위를 가로지르는 이동 시간',
    'Temps de déplacement à travers une unité astronomique à vitesse solaire constante du vent',
    'Tiempo de viaje a través de una unidad astronómica a la velocidad del viento solar constante',
    'Fahrzeit über eine astronomische Einheit bei konstanter Sonnenwindgeschwindigkeit',
  ],
  'One way distance from the round trip time of a laser pulse': [
    'レーザーパルスの往復時間から一方向の距離',
    '레이저 펄스의 왕복 시간으로부터의 편도 거리',
    "Distance aller simple de la durée du trajet aller-retour d'une impulsion laser",
    'Distancia de ida del tiempo de ida y vuelta de un pulso láser',
    'Einweg von der Umlaufzeit eines Laserpulses',
  ],
  'Radius after one year of expansion at a constant speed': [
    '半径 一定速度での 1 年間の膨張後',
    '일정한 속도로 확장 1년 후 반경',
    "Rayon après un an d'expansion à vitesse constante",
    'Radio después de un año de expansión a una velocidad constante',
    'Radius nach einem Jahr Ausdehnung bei konstanter Geschwindigkeit',
  ],
  'Transit depth for a radius ratio expressed as a percentage': [
    '半径比の通過深さをパーセンテージで表します',
    '백분율로 표시되는 반경 비율에 대한 통과 깊이',
    'Profondeur de transit pour un rapport de rayon exprimé en pourcentage',
    'Profundidad de tránsito para una relación de radio expresada como porcentaje',
    'Transittiefe für ein Radiusverhältnis, ausgedrückt als Prozentsatz',
  ],
  'Average interval between oppositions for a given orbital period': [
    '外惑星の公転周期と衝から次の衝までの平均日数',
    '외행성의 공전 주기와 연속한 두 충 사이의 평균 일수',
    'Période orbitale et intervalle moyen entre deux oppositions',
    'Período orbital e intervalo medio entre oposiciones',
    'Umlaufzeit und mittlerer Abstand zwischen zwei Oppositionen',
  ],
  'Apparent lunar diameter at different distances compared with the Sun at about 0.53 degrees': [
    '約 0.53 度の太陽と比較して、異なる距離での見かけの月の直径',
    '약 0.53도에서 태양과 비교하여 다른 거리에서 겉보기 달 직경',
    'Diamètre lunaire apparent à différentes distances par rapport au soleil à environ 0,53 degrés',
    'Diámetro lunar aparente a diferentes distancias en comparación con el sol a unos 0,53 grados',
    'Scheinbarer Monddurchmesser in unterschiedlichen Abständen im Vergleich zur Sonne bei ca. 0,53 Grad',
  ],
  'Distance travelled by the centre of the Moon during an eclipse at one kilometre per second': [
    '月食中に月の中心が秒速1 kmで移動する距離',
    '월식 때 달의 중심이 초속 1 km로 움직인 거리',
    'Distance parcourue par le centre de la Lune à 1 km/s pendant une éclipse lunaire',
    'Distancia recorrida por el centro de la Luna a 1 km/s durante un eclipse lunar',
    'Weg des Mondmittelpunkts bei einer Mondfinsternis mit 1 km/s',
  ],
  'What looks like mist rising from mountain peaks is the edge of a cavity cut into a molecular cloud.': [
    '山の頂上から立ち上がる霧のように見えるのは、空洞の端が分子雲に切り込まれているように見えます。',
    '산봉우리에서 솟아오른 안개처럼 보이는 것은 분자 구름으로 절단된 공동의 가장자리입니다.',
    "Ce qui ressemble à de la brume s'élevant des sommets des montagnes est le bord d'une cavité coupée en un nuage moléculaire.",
    'Lo que parece una niebla que se levanta de los picos de las montañas es el borde de una cavidad cortada en una nube molecular.',
    'Was wie Nebel aus Berggipfeln aussieht, ist der Rand eines in eine molekulare Wolke geschnittene Hohlraum.',
  ],
  'Hot young stars above the ridge scour the cloud with ultraviolet light and stellar winds. Dense knots erode slowly and stand out as towers. The luminous haze traces heated material flowing away.':
    [
      '尾根の上にあるホットな若い星が、紫外線と恒星風で雲をかき回します。 密な結び目はゆっくりと侵食され、塔のように目立ちます。 光るヘイズは、流れ出る加熱された物質を痕跡します。',
      '능선 위의 뜨거운 젊은 별들이 자외선과 별의 바람으로 구름을 샅샅이 뒤집니다. 빽빽한 매듭이 천천히 침식되어 탑처럼 눈에 띕니다. 빛나는 안개는 가열된 물질을 흘러나옵니다.',
      "De jeunes étoiles chaudes au-dessus de la crête parcourent le nuage avec une lumière ultraviolette et des vents stellaires. Les nœuds denses s'érodent lentement et se démarquent comme des tours. La brume lumineuse retrace le matériau chauffé qui s'écoule.",
      'Estrellas jóvenes y calientes sobre la cresta recorren la nube con luz ultravioleta y vientos estelares. Los nudos densos se erosionan lentamente y se destacan como torres. La neblina luminosa traza el material calentado que fluye.',
      'Heiße junge Sterne über dem Kamm durchstöbern die Wolke mit ultraviolettem Licht und Sternwind. Dichte Knoten erodieren langsam und stechen als Türme hervor. Der leuchtende Haze spürt erwärmtes Material ab, das wegfließt.',
    ],
  'Look along the ridgeline for tiny jets. Growing stars take in gas while ejecting some of it. These streaks reveal activity still hidden inside the dust.':
    [
      '小さなジェット機の稜線に沿って見てください。 成長する星は、ガスの一部を排出しながらガスを取り込みます。 これらの縞模様は、まだほこりの中に隠されている活動を明らかにします。',
      '작은 제트기를 위해 능선을 따라 살펴보십시오. 성장하는 별은 일부를 배출하는 동안 가스를 흡수합니다. 이 줄무늬는 여전히 먼지 속에 숨겨져 있는 활동을 나타냅니다.',
      'Regardez le long de la ligne de crête pour de minuscules jets. Les étoiles en croissance absorbent du gaz tout en éjectant une partie. Ces stries révèlent une activité encore cachée dans la poussière.',
      'Mire a lo largo de la línea de la cresta para ver pequeños chorros. Las estrellas en crecimiento toman gas mientras expulsan parte de él. Estas rayas revelan actividad todavía escondida dentro del polvo.',
      'Suchen Sie entlang der Kammlinie nach winzigen Jets. Wachsende Sterne nehmen Gas auf, während sie etwas davon auswerfen. Diese Streifen zeigen Aktivität, die immer noch im Staub verborgen ist.',
    ],
  'Can you spot a second galaxy? The smaller companion, NGC 5195, seems to hang from the end of a spiral arm.':
    [
      '第二の銀河を見つけることができますか? 小さなコンパニオンである NGC 5195 は、らせん腕の端からぶら下がっているようです。',
      '두 번째 은하를 찾을 수 있습니까? 작은 동반자 NGC 5195는 나선형 팔의 끝에 매달려 있는 것 같습니다.',
      "Pouvez-vous repérer une deuxième galaxie ? Le petit compagnon, NGC 5195, semble être suspendu à l'extrémité d'un bras en spirale.",
      '¿Puedes ver una segunda galaxia? El compañero más pequeño, NGC 5195, parece colgar del extremo de un brazo en espiral.',
      'Kannst du eine zweite Galaxie erkennen? Der kleinere Begleiter, NGC 5195, scheint am Ende eines Spiralarms zu hängen.',
    ],
  'Trace the dark lanes of dust and look for patches of pink ionized gas and bright blue clusters. Massive blue stars live so briefly that they rarely travel far from their birthplaces.':
    [
      'ほこりの暗い車線をトレースし、ピンクのイオン化ガスと明るい青色のクラスターのパッチを探します。 巨大な青い星は、生まれた場所から遠く離れて移動することはめったにありません。',
      '먼지의 어두운 차선을 추적하고 분홍색 이온화된 가스와 밝은 파란색 클러스터의 패치를 찾으십시오. 거대한 푸른 별은 너무 짧게 살아서 출생지에서 멀리 여행하는 경우가 거의 없습니다.',
      "Tracez les ruelles sombres de la poussière et recherchez des plaques de gaz ionisé rose et des amas bleu vif. Les étoiles bleues massives vivent si brièvement qu'elles voyagent rarement loin de leur lieu de naissance.",
      'Traza los carriles oscuros de polvo y busca parches de gas ionizado rosa y cúmulos azules brillantes. Las enormes estrellas azules viven tan brevemente que rara vez viajan lejos de sus lugares de nacimiento.',
      'Verfolgen Sie die dunklen Staubspuren und suchen Sie nach Flecken aus rosa ionisiertem Gas und hellblauen Büscheln. Massive blaue Sterne leben so kurz, dass sie selten weit von ihren Geburtsorten reisen.',
    ],
  'Spiral patterns can act like a traffic jam. Different cars enter and leave while the pattern persists. Tidal forces from the companion may help amplify these arms.':
    [
      'スパイラル パターンは、交通渋滞のように機能します。 パターンが続く間、さまざまな車が出入りします。 コンパニオンからの潮汐力が、これらの武器を増幅するのに役立つ場合があります。',
      '나선형 패턴은 교통 체증처럼 작동할 수 있습니다. 패턴이 지속되는 동안 다른 자동차가 들어오고 나갑니다. 동반자의 조석력이 이 팔을 증폭하는 데 도움이 될 수 있습니다.',
      'Les motifs en spirale peuvent agir comme un embouteillage. Différentes voitures entrent et sortent pendant que le modèle persiste. Les forces de marée du compagnon peuvent aider à amplifier ces bras.',
      'Los patrones en espiral pueden actuar como un atasco de tráfico. Diferentes autos entran y salen mientras el patrón persiste. Las fuerzas de marea del compañero pueden ayudar a amplificar estos brazos.',
      'Spiralmuster können wie ein Stau wirken. Verschiedene Autos fahren ein und verlassen, während das Muster anhält. Gezeitenkräfte des Begleiters können helfen, diese Waffen zu verstärken.',
    ],
  'In 1054 observers recorded a temporary “guest star”. Debris from that supernova is still moving outward.':
    [
      '1054 年、オブザーバーは一時的な「ゲスト スター」を記録しました。 その超新星からの破片は、まだ外側に向かって動いています。',
      '1054년에 관찰자들은 일시적인 "손님 별"을 기록했습니다. 그 초신성의 파편은 여전히 바깥쪽으로 움직이고 있습니다.',
      "En 1054, les observateurs ont enregistré une « étoile invitée » temporaire. Les débris de cette supernova continuent de se déplacer vers l'extérieur.",
      'En 1054, los observadores registraron una "estrella invitada" temporal. Los escombros de esa supernova todavía se están moviendo hacia afuera.',
      'Im Jahr 1054 zeichneten Beobachter einen vorübergehenden „Gaststar“ auf. Trümmer aus dieser Supernova bewegen sich immer noch nach außen.',
    ],
  'Orange filaments contain elements forged by the star. Electrons spiralling in magnetic fields at nearly light speed produce the diffuse blue synchrotron glow.':
    [
      'オレンジ色のフィラメントには、星によって鍛造された要素が含まれています。 磁場をほぼ光速で渦巻き状にする電子は、拡散した青色のシンクロトロン グローを生成します。',
      '주황색 필라멘트에는 별에 의해 단조된 요소가 포함되어 있습니다. 거의 광속으로 자기장에서 나선형으로 흐르는 전자는 확산된 청색 싱크로트론 글로우를 생성합니다.',
      "Les filaments orange contiennent des éléments forgés par l'étoile. Les électrons en spirale dans les champs magnétiques à une vitesse presque légère produisent la lueur synchrotron bleue diffuse.",
      'Los filamentos naranjas contienen elementos forjados por la estrella. Los electrones en espiral en campos magnéticos a una velocidad casi a la luz producen el brillo de sincrotrón azul difuso.',
      'Orangenfilamente enthalten vom Stern geschmiedete Elemente. Elektronen, die in Magnetfeldern mit nahezu Lichtgeschwindigkeit spiralförmig sind, erzeugen das diffuse blaue Synchrotronglühen.',
    ],
  'A neutron star at the core turns about 30 times each second. Beams sweep past us like a lighthouse. Timing their pulses reveals how the star loses rotational energy.':
    [
      'コアの中性子星は、毎秒約 30 回回転します。 ビームが灯台のように私たちを通り過ぎます。 パルスのタイミングを合わせると、星がどのように回転エネルギーを失うかが明らかになります。',
      '코어의 중성자별은 초당 약 30번 회전합니다. 광선이 등대처럼 우리를 휩쓸고 있습니다. 펄스 타이밍은 별이 회전 에너지를 잃는 방법을 보여줍니다.',
      "Une étoile à neutrons au cœur tourne environ 30 fois par seconde. Les faisceaux nous balayent comme un phare. La synchronisation de leurs pouls révèle comment l'étoile perd de l'énergie de rotation.",
      'Una estrella de neutrones en el núcleo gira unas 30 veces cada segundo. Las vigas pasan junto a nosotros como un faro. El cronometraje de sus pulsos revela cómo la estrella pierde energía de rotación.',
      'Ein Neutronenstern am Kern dreht sich ungefähr 30 Mal pro Sekunde. Strahlen fegen wie ein Leuchtturm an uns vorbei. Das Timing ihrer Impulse zeigt, wie der Stern die Rotationsenergie verliert.',
    ],
  'In visible light the horse is a silhouette. Hubble’s infrared view reveals the mane and stars behind it.':
    [
      '可視光では、馬はシルエットです。 ハッブルの赤外線図は、その背後にあるたてがみと星を明らかにします。',
      '가시광선에서 말은 실루엣입니다. 허블의 적외선 전망은 그 뒤에 있는 갈기와 별을 보여줍니다.',
      'En lumière visible, le cheval est une silhouette. La vue infrarouge de Hubble révèle la crinière et les étoiles derrière.',
      'En luz visible el caballo es una silueta. La vista infrarroja del Hubble revela la melena y las estrellas detrás de ella.',
      'Im sichtbaren Licht ist das Pferd eine Silhouette. Die Infrarotansicht von Hubble zeigt die Mähne und die Sterne dahinter.',
    ],
  'Longer wavelengths usually pass more easily through interstellar dust. Compare the translucent rim with the still opaque neck, where more material blocks our view.':
    [
      '通常、より長い波長は星間ダストを通過しやすくなります。 半透明の縁と、まだ不透明なネックと比較してください。そこでは、より多くの素材が私たちの視界を妨げています。',
      '더 긴 파장은 일반적으로 성간 먼지를 더 쉽게 통과합니다. 반투명 테두리를 더 많은 재료가 우리의 시야를 차단하는 여전히 불투명한 목과 비교하십시오.',
      "Les longueurs d'onde plus longues passent généralement plus facilement à travers la poussière interstellaire. Comparez la jante translucide avec le col encore opaque, où plus de matériaux bloque notre vue.",
      'Las longitudes de onda más largas suelen pasar más fácilmente a través del polvo interestelar. Compare el borde translúcido con el cuello aún opaco, donde más material bloquea nuestra vista.',
      'Längere Wellenlängen passieren normalerweise leichter durch interstellaren Staub. Vergleichen Sie den durchscheinenden Rand mit dem noch undurchsichtigen Hals, bei dem mehr Material unsere Sicht blockiert.',
    ],
  'Stars behind a cloud appear dimmer and redder than similar unobscured stars. Comparing brightness across filters lets astronomers measure extinction.':
    [
      '雲の背後にある星は、同様の目立たない星よりも暗く、赤く見えます。 フィルター間で明るさを比較すると、天文学者は絶滅を測定できます。',
      '구름 뒤에 있는 별은 가려지지 않은 유사한 별보다 어둡고 붉어 보입니다. 필터의 밝기를 비교하면 천문학자가 멸종을 측정할 수 있습니다.',
      "Les étoiles derrière un nuage semblent plus sombres et plus rouges que les étoiles non obscurcies similaires. La comparaison de la luminosité à travers les filtres permet aux astronomes de mesurer l'extinction.",
      'Las estrellas detrás de una nube aparecen más tenues y más rojas que estrellas similares despejadas. La comparación del brillo entre filtros permite que los astrónomos midan la extinción.',
      'Sterne hinter einer Wolke erscheinen dunkler und röter als ähnliche, ungedeckte Sterne. Der Vergleich der Helligkeit über Filter ermöglicht es Astronomen, das Aussterben zu messen.',
    ],
  'Slide between two exposures to see stars shine through dust at infrared wavelengths.': [
    '2 つの露出の間をスライドして、赤外線波長での粉塵を通して星が輝くのを確認します。',
    '적외선 파장에서 먼지를 통해 빛나는 별을 보려면 두 노출 사이를 슬라이드하십시오.',
    "Faites glisser entre deux expositions pour voir les étoiles briller à travers la poussière aux longueurs d'onde infrarouge.",
    'Deslícese entre dos exposiciones para ver las estrellas brillar a través del polvo a longitudes de onda infrarrojas.',
    'Schieben Sie zwischen zwei Belichtungen, um zu sehen, wie Sterne bei Infrarotwellenlängen durch Staub leuchten.',
  ],
  'Radiation from massive stars ionizes and erodes these pillars in the Eagle Nebula. Dense caps shield the material below them.':
    [
      '巨大な星からの放射は、ワシの星雲のこれらの柱をイオン化し、侵食します。 密なキャップがその下の素材を覆います。',
      '거대한 별의 방사선은 독수리 성운에서 이 기둥을 이온화하고 침식합니다. 조밀한 캡은 그 아래의 재료를 보호합니다.',
      "Le rayonnement des étoiles massives ionise et érode ces piliers dans la nébuleuse de l'aigle. Des bouchons denses protègent le matériau en dessous d'eux.",
      'La radiación de estrellas masivas ioniza y erosiona estos pilares en la nebulosa del águila. Las tapas densas protegen el material debajo de ellos.',
      'Strahlung von massiven Sternen ionisiert und erodiert diese Säulen im Adlernebel. Dichte Kappen schützen das Material darunter.',
    ],
  'Some knots stay dark even in infrared. Some newly visible stars lie far behind the pillars. Position alone cannot prove where a star was born.':
    [
      '一部の結び目は、赤外線でも暗いままです。 いくつかの新しく見える星が柱のはるか後ろにあります。 位置だけでは、星が生まれた場所を証明することはできません。',
      '일부 매듭은 적외선에서도 어둡게 유지됩니다. 새롭게 보이는 몇 개의 별이 기둥 뒤에 멀리 있습니다. 지위만으로는 별이 어디에서 태어났는지 증명할 수 없습니다.',
      'Certains nœuds restent sombres même en infrarouge. Certaines étoiles nouvellement visibles se trouvent loin derrière les piliers. La position seule ne peut pas prouver où une étoile est née.',
      'Algunos nudos permanecen oscuros incluso en infrarrojos. Algunas estrellas recién visibles yacen muy detrás de los pilares. La posición por sí sola no puede probar dónde nació una estrella.',
      'Einige Knoten bleiben auch im Infrarot dunkel. Einige neu sichtbare Sterne liegen weit hinter den Säulen. Die Position allein kann nicht beweisen, wo ein Stern geboren wurde.',
    ],
  'A nearly face-on view reveals arms winding all the way from the nucleus to the outskirts.': [
    'ほぼ正面から見ると、核から郊外までずっと腕が曲がっていることがわかります。',
    '거의 얼굴을 흔드는 모습은 핵에서 외곽까지 구불구불한 팔을 보여줍니다.',
    'Une vue presque cadrée révèle des bras qui serpentent du noyau à la périphérie.',
    'Una vista casi cara a cara revela los brazos que se deslizan desde el núcleo hasta las afueras.',
    'Eine fast direkte Ansicht zeigt die Arme, die sich vom Kern bis zum Stadtrand winden.',
  ],
  'Webb’s mid-infrared camera picks up emission from dust and large molecules. Filaments outline the interstellar medium around a compact nuclear star cluster.':
    [
      'Webb の中赤外線カメラは、ほこりや大きな分子から放出されます。 フィラメントは、コンパクトな核星クラスターの周囲の星間媒体の概要を示しています。',
      'Webb의 중간 적외선 카메라는 먼지와 큰 분자에서 방출을 포착합니다. 필라멘트는 조밀한 핵 성단 클러스터 주변의 성간 매질을 설명합니다.',
      "La caméra infrarouge moyenne de Webb capte les émissions de poussière et de grosses molécules. Les filaments décrivent le milieu interstellaire autour d'un amas d'étoiles nucléaires compact.",
      'La cámara de infrarrojo medio de Webb recoge la emisión de polvo y moléculas grandes. Los filamentos delinean el medio interestelar alrededor de un cúmulo estelar nuclear compacto.',
      'Die Mid-Infrarot-Kamera von Webb nimmt die Emission von Staub und großen Molekülen auf. Filamente umreißen das interstellare Medium um einen kompakten nuklearen Sternhaufen.',
    ],
  'Compare visible images with this view. Dusty regions with few bright stars may hold the raw material for a new generation of stars.':
    [
      'このビューで表示画像を比較します。 明るい星が少ないほこりっぽい地域は、新世代の星の原料を保持する可能性があります。',
      '이 보기와 보이는 이미지를 비교하십시오. 밝은 별이 거의 없는 먼지가 많은 지역은 새로운 세대의 별을 위한 원료를 보유할 수 있습니다.',
      "Comparez les images visibles avec cette vue. Les régions poussiéreuses avec peu d'étoiles brillantes peuvent contenir la matière première d'une nouvelle génération d'étoiles.",
      'Compare las imágenes visibles con esta vista. Las regiones polvorientas con pocas estrellas brillantes pueden contener la materia prima para una nueva generación de estrellas.',
      'Vergleichen Sie sichtbare Bilder mit dieser Ansicht. Staubige Regionen mit wenigen hellen Sternen können den Rohstoff für eine neue Generation von Sternen halten.',
    ],
  'Under dark skies, look for a hazy patch in the sword below Orion’s belt.': [
    '暗い空の下で、オリオンズ ベルトの下の剣でかすんだパッチを探します。',
    '어두운 하늘 아래에서 오리온의 벨트 아래 검에서 흐릿한 패치를 찾으십시오.',
    "Sous un ciel sombre, recherchez un patch brumeux dans l'épée sous la ceinture d'Orion.",
    'Bajo cielos oscuros, busque un parche confuso en la espada debajo del cinturón de Orión.',
    'Suchen Sie unter dunklen Himmeln nach einem dunstigen Fleck im Schwert unter dem Gürtel von Orion.',
  ],
  'The young Trapezium cluster lights the surrounding gas. Much of the glowing surface lies in front of a colder, thicker molecular cloud.':
    [
      '若い台形クラスターが周囲のガスを照らします。 光る表面の多くは、より冷たく厚い分子雲の前にあります。',
      '어린 사다리꼴 클러스터가 주변 가스에 불을 붙입니다. 빛나는 표면의 대부분은 더 차갑고 두꺼운 분자 구름 앞에 있습니다.',
      'Le jeune amas de trapèze allume le gaz environnant. Une grande partie de la surface incandescente se trouve devant un nuage moléculaire plus froid et plus épais.',
      'El clúster joven del trapecio ilumina el gas circundante. Gran parte de la superficie brillante se encuentra frente a una nube molecular más fría y gruesa.',
      'Der junge Trapezcluster entzündet das umgebende Gas. Ein Großteil der glühenden Oberfläche liegt vor einer kälteren, dickeren Molekülwolke.',
    ],
  'Look for tiny silhouettes and arcs near the bright core. Astronomers have identified many disks around young stars here, a close look at the environments where planets grow.':
    [
      '明るいコアの近くにある小さなシルエットと弧を探します。 天文学者は、ここで若い星の周りに多くの円盤を特定しており、惑星が成長する環境を詳しく調べています。',
      '밝은 코어 근처에서 작은 실루엣과 호를 찾으십시오. 천문학자들은 행성이 자라는 환경을 자세히 살펴보면 여기 어린 별 주변의 많은 디스크를 식별했습니다.',
      'Recherchez de minuscules silhouettes et arcs près du noyau lumineux. Les astronomes ont identifié de nombreux disques autour de jeunes étoiles ici, un regard attentif sur les environnements où les planètes se développent.',
      'Busque pequeñas siluetas y arcos cerca del núcleo brillante. Los astrónomos han identificado muchos discos alrededor de estrellas jóvenes aquí, una mirada de cerca a los entornos donde crecen los planetas.',
      'Suchen Sie nach winzigen Silhouetten und Bögen in der Nähe des hellen Kerns. Astronomen haben hier viele Scheiben um junge Sterne identifiziert, ein genauer Blick auf die Umgebungen, in denen Planeten wachsen.',
    ],
  'What looks like fog through binoculars dissolves into individual stars.': [
    '双眼鏡を通して霧のように見えるものは、個々の星に溶けます。',
    '쌍안경을 통해 안개처럼 보이는 것이 개별 별으로 용해됩니다.',
    'Ce qui ressemble à du brouillard à travers des jumelles se dissout dans des étoiles individuelles.',
    'Lo que parece niebla a través de binoculares se disuelve en estrellas individuales.',
    'Was wie Nebel durch ein Fernglas aussieht, löst sich in einzelne Sterne auf.',
  ],
  'Gravity binds ancient stars together in this globular cluster. Its center looks crowded both because stars are packed closely and because our line of sight crosses more stars.':
    [
      '重力は、この球状星団で古代の星を結びつけます。 星が密集していて、私たちの視線がより多くの星を横切っているため、その中心は混み合っているように見えます。',
      '중력은 이 구형 클러스터에서 고대 별을 함께 묶습니다. 그 중심은 별이 꽉 차 있고 우리의 시선이 더 많은 별을 가로지르기 때문에 둘 다 붐비는 것처럼 보입니다.',
      "La gravité lie les étoiles anciennes dans cet amas globulaire. Son centre a l'air bondé à la fois parce que les étoiles sont serrées et que notre ligne de mire croise plus d'étoiles.",
      'La gravedad une a las estrellas antiguas en este cúmulo globular. Su centro parece lleno de gente porque las estrellas están llenas de cerca y porque nuestra línea de visión cruza más estrellas.',
      'Die Schwerkraft bindet alte Sterne in diesem kugelförmigen Cluster zusammen. Das Zentrum sieht überfüllt aus, weil die Sterne eng gepackt sind und weil unsere Sichtlinie mehr Sterne durchquert.',
    ],
  'Plot stellar color against brightness and find where stars begin leaving the main sequence. Their lifetimes tell us the age of the cluster.':
    [
      '恒星の色を明るさに対してプロットし、星がメイン シーケンスを離れるところを見つけます。 彼らの生涯は、クラスターの年齢を教えてくれます。',
      '밝기에 대해 별색을 표시하고 별이 주계열을 떠나기 시작하는 위치를 찾으십시오. 그들의 생애는 클러스터의 나이를 알려줍니다.',
      "Tracez la couleur stellaire en fonction de la luminosité et trouvez où les étoiles commencent à quitter la séquence principale. Leur vie nous indique l'âge du cluster.",
      'Trace el color estelar contra el brillo y encuentre dónde comienzan las estrellas a dejar la secuencia principal. Sus vidas nos dicen la edad del grupo.',
      'Zeichnen Sie die stellare Farbe gegen die Helligkeit und finden Sie heraus, wo Sterne die Hauptsequenz verlassen. Ihre Lebenszeiten geben uns das Alter des Clusters an.',
    ],
  'Thousands of galaxies fit behind a grain of sand held at arm’s length.': [
    '何千もの銀河が、腕の長さで保持されている砂粒の後ろに収まります。',
    '수천 개의 은하가 팔 길이로 고정된 모래알 뒤에 맞습니다.',
    'Des milliers de galaxies tiennent derrière un grain de sable tenu à bout de bras.',
    'Miles de galaxias caben detrás de un grano de arena sostenido a la longitud del brazo.',
    'Tausende Galaxien passen hinter ein auf Armlänge gehaltenes Sandkorn.',
  ],
  'The time shown is for the foreground cluster. Its mass, including dark matter, bends spacetime. Even more distant galaxies appear magnified, stretched or repeated.':
    [
      '表示される時間は、前景クラスタの場合です。 暗黒物質を含むその質量は、時空を曲げます。 さらに遠くの銀河は、拡大、伸び、または繰り返されているように見えます。',
      '표시된 시간은 전경 클러스터에 대한 것입니다. 암흑 물질을 포함한 그 질량은 시공간을 구부립니다. 훨씬 더 먼 은하가 확대되거나 늘어나거나 반복되는 것처럼 보입니다.',
      "Le temps indiqué est celui du cluster de premier plan. Sa masse, y compris la matière noire, plie l'espace-temps. Les galaxies encore plus éloignées semblent amplifiées, étirées ou répétées.",
      'El tiempo mostrado es para el clúster de primer plano. Su masa, incluida la materia oscura, dobla el espacio-tiempo. Las galaxias aún más distantes aparecen magnificadas, estiradas o repetidas.',
      'Die angezeigte Zeit ist für den Vordergrund-Cluster. Seine Masse, einschließlich dunkler Materie, biegt die Raumzeit. Noch weiter entfernte Galaxien erscheinen vergrößert, gedehnt oder wiederholt.',
    ],
  'Find the curved arcs around the center. Sharp diffraction spikes often mark much closer foreground stars in our Milky Way.':
    [
      '中心の周りの曲線の円弧を見つけます。 急激な回折スパイクは、天の川の前景の星をより近くに示すことがよくあります。',
      '중심 주변의 곡선 호를 찾습니다. 날카로운 회절 스파이크는 종종 우리 은하수에서 훨씬 더 가까운 전경 별을 표시합니다.',
      'Trouvez les arcs courbes autour du centre. Les pics de diffraction pointues marquent souvent des étoiles de premier plan beaucoup plus rapprochées dans notre voie lactée.',
      'Encuentra los arcos curvos alrededor del centro. Los picos de difracción afilados a menudo marcan estrellas en primer plano mucho más cercanas en nuestra Vía Láctea.',
      'Finden Sie die gekrümmten Bögen in der Mitte. Scharfe Beugungsspitzen markieren in unserer Milchstraße oft viel nähere Vordergrundsterne.',
    ],
  'This panorama runs from the bright inner galaxy to blue clusters in the outer disk. The light left before modern humans existed.':
    [
      'このパノラマは、明るい内側の銀河から外側の円盤の青いクラスターまで走ります。 現代人の前に残された光。',
      '이 파노라마는 밝은 내부 은하에서 외부 디스크의 파란색 클러스터까지 이어집니다. 현대인이 존재하기 전에 남겨진 빛.',
      "Ce panorama s'étend de la galaxie intérieure brillante aux amas bleus dans le disque externe. La lumière est partie avant que les humains modernes n'existent.",
      'Este panorama va desde la galaxia interior brillante hasta los grupos azules en el disco exterior. La luz dejó antes de que existieran los humanos modernos.',
      'Dieses Panorama verläuft von der hellen inneren Galaxie zu blauen Clustern in der äußeren Scheibe. Das Licht, das vor modernen Menschen existierte.',
    ],
  'Andromeda shares the Local Group with our Milky Way. Hubble resolves individual stars across its disk despite the enormous distance.':
    [
      'Andromeda は、私たちの天の川と地元のグループを共有しています。 Hubble は、大きな距離にもかかわらず、ディスク全体で個々の星を解決します。',
      'Andromeda는 우리 은하수와 지역 그룹을 공유합니다. 허블은 엄청난 거리에도 불구하고 디스크 전체에서 개별 별을 해결합니다.',
      'Andromeda partage le groupe local avec notre voie lactée. Hubble résout les étoiles individuelles sur son disque malgré la distance énorme.',
      'Andromeda comparte el grupo local con nuestra Vía Láctea. Hubble resuelve estrellas individuales en todo su disco a pesar de la enorme distancia.',
      'Andromeda teilt die lokale Gruppe mit unserer Milchstraße. Hubble löst trotz der enormen Entfernung einzelne Sterne auf der Festplatte auf.',
    ],
  'The pulsation period of a Cepheid reveals its intrinsic luminosity. Compare it with the light received and correct for obscuring dust to estimate distance.':
    [
      'セファイドの脈動期間は、その固有の光度を明らかにします。 それを受け取った光と比較し、ほこりを隠して距離を見積もった場合に適しています。',
      '세페이드의 맥동 기간은 본질적인 광도를 나타냅니다. 거리를 추정하기 위해 가려진 먼지에 대해 수신 및 수정된 빛과 비교하십시오.',
      "La période de pulsation d'une céphoïde révèle sa luminosité intrinsèque. Comparez-le avec la lumière reçue et correcte pour obscurcir la poussière pour estimer la distance.",
      'El período de pulsación de una cefeida revela su luminosidad intrínseca. Compáralo con la luz recibida y corrige para oscurecer el polvo para estimar la distancia.',
      'Die Pulsationsperiode einer Cepheid zeigt ihre intrinsische Leuchtkraft. Vergleichen Sie es mit dem erhaltenen Licht und korrigieren Sie es, um Staub zu schätzen, um die Entfernung abzuschätzen.',
    ],
  'Concentric ripples record repeated ejections from an aging star.': [
    '同心円の波紋は、年老いた星からの反復射出を記録します。',
    '동심원 잔물결은 노화 별의 반복적인 방출을 기록합니다.',
    "Les ondulations concentriques enregistrent les éjections répétées d'une étoile vieillissante.",
    'Las ondas concéntricas registran eyecciones repetidas de una estrella envejecida.',
    'Konzentrische Welligkeiten zeichnen wiederholte Auswurf eines alternden Sterns auf.',
  ],
  'Planetary nebulae got their name from their round appearance in small telescopes. Ultraviolet light from the exposed hot core makes the expelled gas glow.':
    [
      '惑星状星雲は、小さな望遠鏡での丸い外観からその名前が付けられました。 露出したホット コアからの紫外線により、排出ガスが光ります。',
      '행성 성운은 작은 망원경의 둥근 모양에서 이름을 얻었습니다. 노출된 핫 코어의 자외선 빛은 방출된 가스를 빛나게 합니다.',
      'Les nébuleuses planétaires tirent leur nom de leur apparition ronde dans de petits télescopes. La lumière ultraviolette du noyau chaud exposé fait briller le gaz expulsé.',
      'Las nebulosas planetarias obtuvieron su nombre de su apariencia redonda en pequeños telescopios. La luz ultravioleta del núcleo caliente expuesto hace que el gas expulsado brille.',
      'Planetarische Nebel haben ihren Namen von ihrem runden Erscheinungsbild in kleinen Teleskopen. Ultraviolettes Licht des freiliegenden heißen Kerns lässt das ausgestoßene Gas zum Leuchten bringen.',
    ],
  'Divide the physical separation of two shells by their expansion speed to estimate time between ejections. Projection and acceleration complicate the result.':
    [
      '2 つのシェルの物理的な分離を膨張速度で除算して、射出間の時間を推定します。 投影と加速度が結果を複雑にします。',
      '두 쉘의 물리적 분리를 확장 속도로 나눕니다. 방출 사이의 시간을 추정합니다. 투영과 가속은 결과를 복잡하게 만듭니다.',
      "Divisez la séparation physique de deux coquilles par leur vitesse d'expansion pour estimer le temps entre les éjections. La projection et l'accélération compliquent le résultat.",
      'Divida la separación física de dos capas por su velocidad de expansión para estimar el tiempo entre las eyecciones. La proyección y la aceleración complican el resultado.',
      'Teilen Sie die physische Trennung zweier Schalen durch ihre Expansionsgeschwindigkeit, um die Zeit zwischen den Auswürfen zu schätzen. Projektion und Beschleunigung erschweren das Ergebnis.',
    ],
  'Five galaxies appear to crowd together. One is simply closer to us.': [
    '5 つの銀河が集まっているように見えます。 1つは単に私たちに近づいています。',
    '5개의 은하가 함께 모이는 것처럼 보입니다. 하나는 단순히 우리에게 더 가깝습니다.',
    "Cinq galaxies semblent se rassembler. L'un est tout simplement plus proche de nous.",
    'Cinco galaxias parecen agolparse. Uno simplemente está más cerca de nosotros.',
    'Fünf Galaxien scheinen sich zusammenzudrängen. Einer ist uns einfach näher.',
  ],
  'NGC 7320 on the left lies about 40 million light-years away. Tidal tails and shock-heated gas reveal interactions among the more distant members.':
    [
      'NGC 7320 の左側は約 4000 万光年離れています。 潮の尾と衝撃加熱ガスは、より遠くのメンバー間の相互作用を明らかにします。',
      '왼쪽의 NGC 7320은 약 4천만 광년 떨어져 있습니다. 조수 꼬리와 충격 가열 가스는 더 먼 구성원 간의 상호 작용을 나타냅니다.',
      "NGC 7320 sur la gauche se trouve à environ 40 millions d'années-lumière. Les queues de marée et les gaz chauffés par les chocs révèlent des interactions entre les membres les plus éloignés.",
      'NGC 7320 a la izquierda se encuentra a unos 40 millones de años luz de distancia. Las colas de marea y el gas calentado por golpes revelan interacciones entre los miembros más distantes.',
      'NGC 7320 auf der linken Seite liegt etwa 40 Millionen Lichtjahre entfernt. Gezeitenschwänze und schockbeheiztes Gas zeigen Wechselwirkungen zwischen den weiter entfernten Mitgliedern.',
    ],
  'A photograph flattens space. Redshift measurements help separate the foreground galaxy from this apparent family.':
    [
      '写真は空間を平らにします。 赤方偏移の測定は、前景の銀河をこの明らかなファミリーから分離するのに役立ちます。',
      '사진은 공간을 평평하게 만듭니다. 적색편이 측정은 전경 은하를 이 명백한 가족과 분리하는 데 도움이 됩니다.',
      "Une photographie aplatit l'espace. Les mesures de décalage vers le rouge aident à séparer la galaxie de premier plan de cette famille apparente.",
      'Una fotografía aplana el espacio. Las mediciones de corrimiento al rojo ayudan a separar la galaxia en primer plano de esta aparente familia.',
      'Ein Foto flacht den Raum ab. Rotverschiebungsmessungen trennen die Vordergrundgalaxie von dieser scheinbaren Familie.',
    ],
  'A young cluster of hot stars is clearing a huge cavity in its cloud.': [
    'ホット スターの若いクラスターが、その雲の巨大な空洞を一掃しています。',
    '뜨거운 별의 젊은 클러스터가 구름의 거대한 구멍을 제거하고 있습니다.',
    "Un jeune groupe d'étoiles chaudes dégage une énorme cavité dans son nuage.",
    'Un joven grupo de estrellas calientes está limpiando una enorme cavidad en su nube.',
    'Ein junger Haufen heißer Sterne räumt einen riesigen Hohlraum in seiner Wolke.',
  ],
  'Many stars here formed only about a million years ago. Massive stars have hotter cores and burn through their fuel faster.':
    [
      'ここの多くの星は、ほんの約 100 万年前に形成されました。 巨大な星はコアが熱くなり、燃料の燃焼が速くなります。',
      '여기에서 많은 별이 형성되었습니다. 약 100만 년 전에. 거대한 별은 더 뜨거운 코어를 가지고 있으며 연료를 더 빨리 연소시킵니다.',
      "Beaucoup d'étoiles ici ne se sont formées qu'il y a un million d'années. Les étoiles massives ont des noyaux plus chauds et brûlent plus rapidement leur carburant.",
      'Muchas estrellas aquí se formaron hace solo un millón de años. Las estrellas masivas tienen núcleos más calientes y queman su combustible más rápido.',
      'Viele Sterne hier entstanden erst vor etwa einer Million Jahren. Massive Sterne haben heißere Kerne und verbrennen ihren Kraftstoff schneller.',
    ],
  'Stars of different masses with similar ages make a natural experiment. Crowded neighborhoods also let astronomers study encounters and binary systems.':
    [
      '同じ年齢の異なる質量の星は、自然な実験を行います。 混雑した地域では、天文学者に遭遇と二元系を研究させます。',
      '비슷한 연령대의 다른 질량의 별이 자연스러운 실험을 합니다. 붐비는 이웃은 또한 천문학자들이 조우와 이진 시스템을 연구할 수 있도록 합니다.',
      "Les étoiles de différentes masses d'âges similaires font une expérience naturelle. Les quartiers bondés laissent également les astronomes étudier les rencontres et les systèmes binaires.",
      'Estrellas de diferentes masas con edades similares hacen un experimento natural. Los vecindarios abarrotados también permiten a los astrónomos estudiar encuentros y sistemas binarios.',
      'Stars verschiedener Massen mit ähnlichen Altersstufen machen ein natürliches Experiment. In überfüllten Nachbarschaften können Astronomen auch Begegnungen und binäre Systeme studieren.',
    ],
  'Two wings of gas extend in opposite directions from a narrow belt of dust.': [
    'ガスの 2 つの翼が、狭いダストのベルトから反対方向に伸びています。',
    '가스의 두 날개는 좁은 먼지 벨트에서 반대 방향으로 확장됩니다.',
    "Deux ailes de gaz s'étendent dans des directions opposées à partir d'une étroite ceinture de poussière.",
    'Dos alas de gas se extienden en direcciones opuestas desde una estrecha cinta de polvo.',
    'Zwei Gasflügel erstrecken sich von einem schmalen Staubband in entgegengesetzte Richtungen.',
  ],
  'Dense material around the equator resists expansion while gas escapes more freely over the poles. This can sculpt a bipolar nebula.':
    [
      '赤道の周囲の高密度の材料は膨張に抵抗し、ガスは極から自由に逃げます。 これにより、双極性星雲が形成されます。',
      '적도 주변의 조밀한 물질은 팽창에 저항하는 반면 가스는 극 위로 더 자유롭게 빠져나갑니다. 이것은 양극성 성운을 조각할 수 있습니다.',
      "Le matériau dense autour de l'équateur résiste à l'expansion tandis que le gaz s'échappe plus librement sur les pôles. Cela peut sculpter une nébuleuse bipolaire.",
      'El material denso alrededor del ecuador resiste la expansión, mientras que el gas escapa más libremente sobre los polos. Esto puede esculpir una nebulosa bipolar.',
      'Dichtes Material um den Äquator widersteht der Expansion, während Gas frei über die Pole austritt. Dies kann einen bipolaren Nebel formen.',
    ],
  'Imagine one wing pointing at you. The butterfly might look like a ring. Velocity measurements from spectra help reconstruct its three-dimensional shape.':
    [
      '1 つの翼があなたを指していると想像してみてください。 バタフライはリングのように見えるかもしれません。 スペクトルからの速度測定は、その 3 次元形状の再構築に役立ちます。',
      '한 날개가 당신을 가리키고 있다고 상상해보십시오. 나비는 반지처럼 보일 수 있습니다. 스펙트럼의 속도 측정은 3차원 모양을 재구성하는 데 도움이 됩니다.',
      'Imaginez une aile pointant vers vous. Le papillon peut ressembler à une bague. Les mesures de vitesse des spectres aident à reconstruire sa forme tridimensionnelle.',
      'Imagina un ala apuntándote. La mariposa puede parecer un anillo. Las mediciones de velocidad de Spectra ayudan a reconstruir su forma tridimensional.',
      'Stellen Sie sich einen Flügel vor, der auf Sie zeigt. Der Schmetterling könnte wie ein Ring aussehen. Geschwindigkeitsmessungen aus Spektren helfen dabei, ihre dreidimensionale Form zu rekonstruieren.',
    ],
  'A hot star sends out fast particles, blowing a bubble in the surrounding gas.': [
    '熱い星が素早い粒子を送り出し、周囲のガスに気泡を吹き込みます。',
    '뜨거운 별은 빠른 입자를 보내 주변 가스에 기포를 불어 넣습니다.',
    'Une étoile chaude envoie des particules rapides, soufflant une bulle dans le gaz environnant.',
    'Una estrella caliente envía partículas rápidas, soplando una burbuja en el gas circundante.',
    'Ein heißer Stern sendet schnelle Partikel aus und bläst eine Blase in das umgebende Gas.',
  ],
  'Look above and left of center for the source. Its wind sweeps gas into a shell. Uneven density makes the star look off-center.':
    [
      'ソースの中央の左上と左をご覧ください。 その風がガスをシェルに一掃します。 密度が不均一になると、星が中心からずれているように見えます。',
      '소스는 중앙의 위와 왼쪽을 참조하십시오. 그 바람은 가스를 껍질 속으로 쓸어 버립니다. 고르지 않은 밀도로 인해 별이 중심에서 벗어난 것처럼 보입니다.',
      "Regardez au-dessus et à gauche du centre pour la source. Son vent balaie le gaz dans une coquille. Une densité irrégulière donne à l'étoile un aspect décentré.",
      'Mire arriba y a la izquierda del centro para la fuente. Su viento barre el gas en un caparazón. La densidad desigual hace que la estrella se vea descentrada.',
      'Suchen Sie oben und links von der Mitte nach der Quelle. Sein Wind fegt Gas in eine Schale. Ungleichmäßige Dichte lässt den Stern außermittig aussehen.',
    ],
  'Our sightline passes through more glowing material along the edge of a thin shell. This is called limb brightening.':
    [
      '私たちの視線は、薄いシェルの端に沿って、より輝く素材を通過します。 これを手足の明るさといいます。',
      '우리의 시야는 얇은 껍질의 가장자리를 따라 더 빛나는 물질을 통과합니다. 이것을 사지 브라이트닝이라고 합니다.',
      "Notre ligne de visée passe à travers un matériau plus lumineux le long du bord d'une mince coque. C'est ce qu'on appelle un éclaircissement de branche.",
      'Nuestra línea de visión pasa a través de un material más brillante a lo largo del borde de una delgada concha. Esto se llama brillo de extremidades.',
      'Unsere Sichtlinie geht durch mehr glühendes Material entlang der Kante einer dünnen Schale. Dies wird als Gliedmaßenaufhellung bezeichnet.',
    ],
  'Dust hides a growing star, but two slender jets point to its location.': [
    'ダストは成長する星を隠しますが、2 つの細いジェットがその位置を指しています。',
    '먼지는 성장하는 별을 숨기지만 두 개의 가느다란 제트기가 그 위치를 가리킵니다.',
    'La poussière cache une étoile en pleine croissance, mais deux jets minces pointent vers son emplacement.',
    'El polvo oculta una estrella en crecimiento, pero dos chorros delgados apuntan a su ubicación.',
    'Staub verbirgt einen wachsenden Stern, aber zwei schlanke Jets zeigen auf seine Position.',
  ],
  'Infalling material forms a rotating disk. Magnetic fields help launch material along the rotation axis, where it collides with surrounding gas.':
    [
      '落下する物質が回転ディスクを形成します。 磁場は、周囲のガスと衝突する回転軸に沿って物質を発射するのに役立ちます。',
      '유입되는 재료는 회전 디스크를 형성합니다. 자기장은 주변 가스와 충돌하는 회전 축을 따라 재료를 발사하는 데 도움이 됩니다.',
      "Le matériau qui tombe forme un disque rotatif. Les champs magnétiques aident à lancer le matériel le long de l'axe de rotation, où il entre en collision avec le gaz environnant.",
      'El material que cae forma un disco giratorio. Los campos magnéticos ayudan a lanzar material a lo largo del eje de rotación, donde choca con el gas circundante.',
      'Einfallendes Material bildet eine rotierende Scheibe. Magnetfelder helfen dabei, Material entlang der Rotationsachse zu starten, wo es mit dem umgebenden Gas kollidiert.',
    ],
  'Bright knots trace changes in speed. Measure their angular motion between exposures taken years apart, then use distance to infer sideways velocity.':
    [
      '明るい結び目は速度の変化を示します。 何年も離れた露出間の角度運動を測定し、距離を使用して横方向の速度を推測します。',
      '밝은 매듭은 속도의 변화를 추적합니다. 몇 년 간격으로 찍은 노출 사이의 각 운동을 측정한 다음 거리를 옆으로 추론하기 위해 거리를 사용합니다.',
      "Les nœuds brillants tracent les changements de vitesse. Mesurez leur mouvement angulaire entre les expositions prises à des années d'intervalle, puis utilisez la distance pour déduire la vitesse latérale.",
      'Los nudos brillantes rastrean los cambios de velocidad. Mida su movimiento angular entre las exposiciones que se desprenden años, luego use la distancia para inferir la velocidad lateral.',
      'Helle Knoten verfolgen Änderungen in der Geschwindigkeit. Messen Sie ihre Winkelbewegung zwischen den Expositionen, die Jahre auseinander genommen wurden, und verwenden Sie dann die Entfernung, um die Geschwindigkeit der seitlichen Geschwindigkeit abzuleiten.',
    ],
  'Young stars reshape their surroundings in the Small Magellanic Cloud.': [
    '若い星は、小マゼラン雲の中で周囲を再形成します。',
    '젊은 별들은 소마젤란은하에서 주변을 재형성합니다.',
    'Les jeunes étoiles refaçonnent leur environnement dans le petit nuage de Magellan.',
    'Las estrellas jóvenes remodelan su entorno en la pequeña nube de Magallanes.',
    'Junge Sterne formen ihre Umgebung in der kleinen Magellanschen Wolke um.',
  ],
  'This view combines Chandra X-rays, Hubble visible light and Spitzer infrared. Purple traces energetic emission, while red highlights heated dust.':
    [
      'このビューは、チャンドラ X 線、ハッブル可視光、スピッツァー赤外線を組み合わせたものです。 紫はエネルギッシュな発光をトレースし、赤は加熱されたダストを強調します。',
      '이 보기는 Chandra X-ray, Hubble 가시광선 및 Spitzer 적외선을 결합합니다. 보라색은 에너지 방출을 추적하고 빨간색은 가열된 먼지를 강조합니다.',
      "Cette vue combine les rayons X de Chandra, la lumière visible Hubble et l'infrarouge Spitzer. Pourpre trace une émission énergétique, tandis que le rouge met en évidence la poussière chauffée.",
      'Esta vista combina rayos X de Chandra, luz visible Hubble y Spitzer infrarrojos. Púrpura traza la emisión energética, mientras que el rojo resalta el polvo calentado.',
      'Diese Ansicht kombiniert Chandra-Röntgenstrahlen, Hubble sichtbares Licht und Spitzer-Infrarot. Purple spürt energetische Emission, während rot erhitzten Staub hervorhebt.',
    ],
  'The Small Magellanic Cloud contains relatively few heavy elements. It lets us study clustered star formation under different dust and cooling conditions.':
    [
      '小マゼラン雲には重元素が比較的少なく、塵の量やガスの冷え方が異なる環境で星団がどう生まれるかを調べられます。',
      '소마젤란은하은 상대적으로 적은 수의 무거운 원소를 포함합니다. 이를 통해 다양한 먼지 및 냉각 조건에서 클러스터된 별 형성을 연구할 수 있습니다.',
      "Le petit nuage de Magellan contient relativement peu d'éléments lourds. Il nous permet d'étudier la formation d'étoiles groupées dans différentes conditions de poussière et de refroidissement.",
      'La pequeña nube de Magallanes contiene relativamente pocos elementos pesados. Nos permite estudiar la formación de estrellas agrupadas bajo diferentes condiciones de polvo y enfriamiento.',
      'Die kleine Magellansche Wolke enthält relativ wenige schwere Elemente. Es ermöglicht uns, die geclusterte Sternentstehung unter verschiedenen Staub- und Kühlbedingungen zu untersuchen.',
    ],
  'One telescope, two wavelength ranges. Watch how the stars and shells change.': [
    '1 つの望遠鏡、2 つの波長範囲。 星と殻がどのように変化するかを見てください。',
    '하나의 망원경, 두 개의 파장 범위. 별과 껍질이 어떻게 변하는지 지켜보십시오.',
    "Un télescope, deux plages de longueurs d'onde. Regardez comment les étoiles et les coquilles changent.",
    'Un telescopio, dos rangos de longitud de onda. Mira cómo cambian las estrellas y las conchas.',
    'Ein Teleskop, zwei Wellenlängenbereiche. Beobachten Sie, wie sich die Sterne und Muscheln verändern.',
  ],
  'Near-infrared light on the left reveals layers of shells. Mid-infrared light on the right highlights dust. The fainter central star shed the material, while its brighter companion helped shape it.':
    [
      '左側の近赤外光は、シェルの層を明らかにします。 右側の中赤外光がほこりを強調表示します。 かすかな中央の星が素材を脱ぎ捨て、より明るい仲間がそれを形作るのに役立ちました。',
      '왼쪽의 근적외선은 껍질의 층을 드러냅니다. 오른쪽의 중간 적외선 조명이 먼지를 강조 표시합니다. 희미한 중앙 별은 재료를 흘렸고 더 밝은 동반자는 그것을 형성하는 데 도움이되었습니다.',
      "La lumière proche infrarouge à gauche révèle des couches de coquilles. La lumière infrarouge moyenne sur la droite met en évidence la poussière. L'étoile centrale plus faible a perdu le matériau, tandis que son compagnon plus brillant a contribué à le façonner.",
      'La luz infrarroja cercana a la izquierda revela capas de conchas. La luz infrarroja media a la derecha resalta el polvo. La estrella central más débil derramó el material, mientras que su compañero más brillante ayudó a darle forma.',
      'Nahe-Infrarot-Licht auf der linken Seite zeigt Schichten von Muscheln. Das mittlere Infrarotlicht rechts hebt Staub hervor. Der schwächere Zentralstern löste das Material auf, während sein hellerer Begleiter es prägte.',
    ],
  'Astronomers assign visible colors to invisible wavelengths. Check the instrument and filters before interpreting a color physically.':
    [
      '天文学者は目に見えない波長に可視色を割り当てます。 色を物理的に解釈する前に、楽器とフィルターを確認してください。',
      '천문학자는 보이지 않는 파장에 가시적인 색상을 할당합니다. 색상을 물리적으로 해석하기 전에 기기와 필터를 확인하십시오.',
      "Les astronomes attribuent des couleurs visibles aux longueurs d'onde invisibles. Vérifiez l'instrument et les filtres avant d'interpréter physiquement une couleur.",
      'Los astrónomos asignan colores visibles a longitudes de onda invisibles. Compruebe el instrumento y los filtros antes de interpretar un color físicamente.',
      'Astronomen ordnen unsichtbaren Wellenlängen sichtbare Farben zu. Überprüfen Sie das Instrument und die Filter, bevor Sie eine Farbe physisch interpretieren.',
    ],
  'The Sun’s nearest stellar neighbor is too faint to see without optical aid. It is a small, cool red dwarf.':
    [
      '太陽の最も近い恒星の隣人は、光学補助なしでは見ることができません。 小さくてクールな赤色のドワーフです。',
      '태양의 가장 가까운 별인 이웃은 너무 희미하여 광학 보조 장치 없이는 볼 수 없습니다. 작고 시원한 붉은 난쟁이입니다.',
      "Le voisin le plus proche du soleil est trop faible pour être vu sans aide optique. C'est une petite naine rouge froide.",
      'El vecino estelar más cercano del Sol es demasiado débil para verlo sin ayuda óptica. Es una pequeña enana roja fresca.',
      'Der nächste Sternnachbar der Sonne ist zu schwach, um sie ohne optische Hilfe zu sehen. Es ist ein kleiner, kühler Roter Zwerg.',
    ],
  'Long exposures make it blaze in this image. The spikes come from light diffracting around supports in the telescope.':
    [
      '長時間露光すると、この画像でそれが爆発します。 スパイクは、望遠鏡のサポートの周りの回折による光によるものです。',
      '긴 노출은 이 이미지에서 타오르게 합니다. 스파이크는 망원경의 지지대 주변의 빛 회절로 인해 발생합니다.',
      'Les longues expositions le rendent flamboyant dans cette image. Les pointes proviennent de la lumière diffractante autour des supports du télescope.',
      'Las exposiciones largas lo hacen resplandecer en esta imagen. Los picos provienen de la difracción de luz alrededor de los soportes en el telescopio.',
      'Lange Belichtungen lassen es in diesem Bild lodern. Die Spikes stammen aus Lichtbeugung um Stützen im Teleskop.',
    ],
  'Faint stars like this are common nearby. Counting only bright stars would overestimate how common massive stars are.':
    [
      'このようなかすかな星は、近くによく見られます。 明るい星だけを数えると、大質量星がいかに一般的であるかを過大評価します。',
      '이와 같은 희미한 별이 근처에서 일반적입니다. 밝은 별만 계산하면 거대한 별이 얼마나 흔한지 과대평가할 것입니다.',
      'Les étoiles faibles comme celle-ci sont courantes à proximité. Compter uniquement les étoiles brillantes surestimerait la fréquence des étoiles massives.',
      'Estrellas débiles como esta son comunes cerca. Contar solo las estrellas brillantes sobrestimaría cuán comunes son las estrellas masivas.',
      'Schwache Sterne wie diese sind in der Nähe üblich. Nur helle Sterne zu zählen würde überschätzen, wie häufig massive Sterne sind.',
    ],
  'A global ocean of salty water may lie beneath this icy crust.': [
    'この氷のような地殻の下には、塩水の世界的な海が横たわっている可能性があります。',
    '이 얼음 지각 아래에 전 세계의 짠물 바다가 있을 수 있습니다.',
    "Un océan mondial d'eau salée peut se trouver sous cette croûte glacée.",
    'Un océano global de agua salada puede estar debajo de esta corteza helada.',
    'Unter dieser eisigen Kruste kann ein globaler Ozean aus salzigem Wasser liegen.',
  ],
  'Repeated tidal flexing supplies heat. An induced magnetic field measured by Galileo supports the presence of a conductive liquid layer.':
    [
      '繰り返し潮汐の屈曲を繰り返すと、熱が供給されます。 ガリレオで測定された誘導磁場は、導電性液体層の存在をサポートします。',
      '반복되는 조석 굴곡 공급 장치가 열립니다. Galileo에 의해 측정된 유도 자기장은 전도성 액체 층의 존재를 지원합니다.',
      "La flexion des marées répétées fournit de la chaleur. Un champ magnétique induit mesuré par Galileo supporte la présence d'une couche de liquide conductrice.",
      'La flexión de marea repetida suministra calor. Un campo magnético inducido medido por Galileo soporta la presencia de una capa líquida conductora.',
      'Wiederholtes Gezeiten-Flexing liefert Wärme. Ein von Galileo gemessenes induziertes Magnetfeld unterstützt das Vorhandensein einer leitenden Flüssigkeitsschicht.',
    ],
  'Webb found carbon dioxide concentrated in particular regions. Tracing that carbon helps test how the surface exchanges material with the ocean. It does not establish the presence of life.':
    [
      'Webb は、特定の地域に二酸化炭素が集中していることを発見しました。 カーボンのトレースは、表面が海とどのように物質を交換するかをテストするのに役立ちます。 それは生命の存在を確立しません。',
      'Webb는 특정 지역에 농축된 이산화탄소를 발견했습니다. 그 탄소를 추적하면 표면이 바다와 물질을 교환하는 방법을 테스트하는 데 도움이 됩니다. 그것은 생명의 존재를 확립하지 않습니다.',
      "Webb a trouvé du dioxyde de carbone concentré dans des régions particulières. Tracer ce carbone aide à tester comment la surface échange des matériaux avec l'océan. Il n'établit pas la présence de la vie.",
      'Webb encontró dióxido de carbono concentrado en regiones particulares. Rastrear ese carbono ayuda a probar cómo la superficie intercambia material con el océano. No establece la presencia de la vida.',
      'Webb fand in bestimmten Regionen Kohlendioxid konzentriert. Durch die Verfolgung dieses Kohlenstoffs können Sie testen, wie die Oberfläche Material mit dem Ozean austauscht. Es stellt nicht die Gegenwart des Lebens fest.',
    ],
  'Sunlight on your hand left the solar surface more than eight minutes ago.': [
    'あなたの手に日光が当たると、8 分以上前に太陽の表面から離れました。',
    '당신의 손에 있는 햇빛은 8분 이상 전에 태양 표면을 떠났습니다.',
    'La lumière du soleil sur votre main a laissé la surface solaire il y a plus de huit minutes.',
    'La luz del sol en su mano dejó la superficie solar hace más de ocho minutos.',
    'Sonnenlicht auf Ihrer Hand hat vor mehr als acht Minuten die Sonnenoberfläche verlassen.',
  ],
  'At roughly 15 million degrees Celsius, hydrogen nuclei fuse in a sequence of reactions that builds helium and converts a little mass into energy. Energy travels through the interior before escaping from the photosphere.':
    [
      '約 1,500 万度で、水素原子核は一連の反応で融合し、ヘリウムを生成し、少量の質量をエネルギーに変換します。 エネルギーは、光球から逃げる前に内部を通過します。',
      '약 1,500만 섭씨의 수소 핵은 헬륨을 생성하고 약간의 질량을 에너지로 변환하는 일련의 반응으로 융합됩니다. 에너지는 광구에서 탈출하기 전에 내부를 통해 이동합니다.',
      "À environ 15 millions de degrés Celsius, les noyaux d'hydrogène fusionnent dans une séquence de réactions qui construit l'hélium et convertit un peu de masse en énergie. L'énergie traverse l'intérieur avant de s'échapper de la photosphère.",
      'Aproximadamente a los 15 millones de grados centígrados, los núcleos de hidrógeno se fusionan en una secuencia de reacciones que construye helio y convierte un poco de masa en energía. La energía viaja a través del interior antes de escapar de la fotosfera.',
      'Bei rund 15 Millionen Grad Celsius verschmelzen Wasserstoffkerne in einer Folge von Reaktionen, die Helium bilden und ein wenig Masse in Energie umwandeln. Energie wandert durch den Innenraum, bevor sie aus der Photosphäre flieht.',
    ],
  'Sunspots look dark because magnetic fields suppress convection. Never look directly at the Sun or aim an unfiltered telescope, camera or binoculars at it.':
    [
      '磁場が対流を抑制するため、黒点は暗く見えます。 太陽を直接見たり、フィルタリングされていない望遠鏡、カメラ、双眼鏡を狙ってはいけません。',
      '자기장이 대류를 억제하기 때문에 흑점은 어두워 보입니다. 태양을 직접 쳐다보거나 여과되지 않은 망원경, 카메라 또는 쌍안경을 조준하지 마십시오.',
      'Les taches solaires semblent sombres car les champs magnétiques suppriment la convection. Ne regardez jamais directement le soleil ou ne visez pas un télescope, une caméra ou des jumelles non filtrées.',
      'Las manchas solares se ven oscuras porque los campos magnéticos suprimen la convección. Nunca mires directamente al sol ni apuntes con un telescopio, una cámara o binoculares sin filtrar.',
      'Sonnenflecken sehen dunkel aus, weil Magnetfelder die Konvektion unterdrücken. Schauen Sie niemals direkt in die Sonne oder richten Sie ein ungefiltertes Teleskop, eine Kamera oder ein Fernglas darauf.',
    ],
  'Nearly the same face always looks toward Earth. The far side also experiences day and night.': [
    'ほぼ同じ顔が常に地球に目を向けます。 向こう側も昼夜を問わず経験します。',
    '거의 같은 얼굴이 항상 지구를 바라보고 있습니다. 반대편도 낮과 밤을 경험합니다.',
    'Presque le même visage regarde toujours vers la Terre. Le côté éloigné connaît également le jour et la nuit.',
    'Casi la misma cara siempre mira hacia la Tierra. El otro lado también experimenta el día y la noche.',
    'Fast das gleiche Gesicht blickt immer zur Erde. Die ferne Seite erlebt auch Tag und Nacht.',
  ],
  'The Moon turns once per orbit relative to the stars, about 27.3 days. This is tidal locking. Earth moves too, so the same phase returns after about 29.5 days.':
    [
      '月は、星に対して約 27.3 日で、軌道につき 1 回回転します。 これはタイダルロックです。 地球も動くので、約 29.5 日後に同じフェーズが戻ります。',
      '달은 약 27.3일 동안 별에 대해 궤도당 한 번 회전합니다. 이것은 조수 잠금입니다. 지구도 움직여서 같은 위상이 약 29.5일 후에 돌아옵니다.',
      "La lune tourne une fois par orbite par rapport aux étoiles, environ 27,3 jours. Il s'agit d'un verrouillage des marées. La Terre bouge également, de sorte que la même phase revient après environ 29,5 jours.",
      'La luna gira una vez por órbita en relación con las estrellas, unos 27,3 días. Este es el bloqueo de marea. La Tierra también se mueve, por lo que la misma fase regresa después de unos 29,5 días.',
      'Der Mond dreht sich einmal pro Umlauf relativ zu den Sternen, ungefähr 27,3 Tage. Dies ist Gezeitenverriegelung. Die Erde bewegt sich auch, so dass die gleiche Phase nach etwa 29,5 Tagen zurückkehrt.',
    ],
  'The dividing line between light and shadow marks lunar dawn or dusk. Low sunlight casts long shadows that make craters easier to see than at full Moon.':
    [
      '光と影の境界線は、月明けまたは夕暮れを示しています。 太陽光が低いと、満月よりもクレーターが見やすくなる長い影ができます。',
      '빛과 그림자 사이의 경계선은 달의 새벽 또는 황혼을 나타냅니다. 낮은 햇빛은 보름달보다 분화구를 더 쉽게 볼 수 있도록 긴 그림자를 드리웁니다.',
      "La ligne de démarcation entre la lumière et l'ombre marque l'aube ou le crépuscule lunaire. La faible lumière du soleil projette de longues ombres qui rendent les cratères plus faciles à voir qu'à la pleine lune.",
      'La línea divisoria entre la luz y la sombra marca el amanecer o el anochecer lunar. La luz solar baja proyecta largas sombras que hacen que los cráteres sean más fáciles de ver que en la luna llena.',
      'Die Trennlinie zwischen Licht und Schatten markiert Monddämmerung oder -dämmerung. Niedriges Sonnenlicht wirft lange Schatten, die Krater leichter zu sehen machen als bei Vollmond.',
    ],
  'Two Mercury years pass between one sunrise and the next.': [
    '水星で日の出から次の日の出まで待つと、水星の2年が過ぎます。',
    '수성에서 해가 뜬 뒤 다음 해가 뜰 때까지 수성의 두 해가 지나갑니다.',
    'Sur Mercure, deux années s’écoulent entre deux levers de soleil.',
    'En Mercurio pasan dos años entre un amanecer y el siguiente.',
    'Auf Merkur vergehen zwischen zwei Sonnenaufgängen zwei Merkurjahre.',
  ],
  'Mercury spins three times every two orbits. This 3:2 spin-orbit resonance makes one solar day about 176 Earth days long.':
    [
      '水星は太陽を2周する間に3回自転します。この3対2の共鳴のため、太陽日は地球の約176日です。',
      '수성은 태양을 두 바퀴 공전할 때 세 번 자전합니다. 이 3대 2 공명으로 수성의 태양일은 지구 시간으로 약 176일입니다.',
      'Le mercure tourne trois fois toutes les deux orbites. Cette résonance spin-orbite 3:2 fait un jour solaire environ 176 jours terrestres.',
      'Mercurio gira tres veces cada dos órbitas. Esta resonancia de órbita de 3:2 hace que un día solar sea de unos 176 días de tierra.',
      'Merkur dreht sich dreimal alle zwei Umlaufbahnen. Diese 3:2-Spin-Orbit-Resonanz macht einen Sonnentag ungefähr 176 Tage der Erde.',
    ],
  'With almost no atmosphere to transport heat, the equator bakes by day while permanently shaded polar craters preserve water ice.':
    [
      '熱を運ぶ大気がほとんどないため、赤道は日中焼きますが、極性クレーターは恒久的に日陰になっています。',
      '열을 전달할 대기가 거의 없는 상태에서 Equator는 낮에 굽고 영구적으로 그늘진 극지방 분화구는 물의 얼음을 보존합니다.',
      "Avec presque aucune atmosphère pour transporter la chaleur, l'équateur cuit le jour tandis que les cratères polaires ombragés en permanence préservent la glace de l'eau.",
      'Casi sin atmósfera para transportar calor, el ecuador se hornea de día mientras que los cráteres polares sombreados permanentemente conservan el hielo de agua.',
      'Da der Äquator fast keine Atmosphäre zum Wärmetransport hat, backt der Äquator tagsüber, während dauerhaft schattige Polarkrater Wassereis konservieren.',
    ],
  'About the size of Earth, Venus is hot enough to melt lead.': [
    '地球ほどの大きさである金星は、鉛を溶かすのに十分な高温です。',
    '지구의 크기에 비오는 금성은 납을 녹일만큼 뜨겁습니다.',
    'Environ la taille de la terre, Vénus est suffisamment chaude pour faire fondre le plomb.',
    'Aproximadamente del tamaño de la tierra, Venus es lo suficientemente caliente como para derretir el plomo.',
    'Über die Größe der Erde ist die Venus heiß genug, um Blei zu schmelzen.',
  ],
  'Its dense carbon dioxide atmosphere traps thermal radiation. The greenhouse effect raises surface temperatures to about 465 °C. The cloud tops shown here are much cooler.':
    [
      '高密度の二酸化炭素の大気は、熱放射を閉じ込めます。 温室効果により、表面温度が約 465 °C に上昇します。 ここに表示されている雲 トップは、はるかにクールです。',
      '그것의 조밀한 이산화탄소 대기는 열 복사를 가둡니다. 온실 효과는 표면 온도를 약 465°C로 높입니다. 여기에 표시된 구름 꼭대기는 훨씬 더 시원합니다.',
      "Son atmosphère dense de dioxyde de carbone emprisonne le rayonnement thermique. L'effet de serre augmente les températures de surface à environ 465 °C. Les sommets des nuages présentés ici sont beaucoup plus cool.",
      'Su densa atmósfera de dióxido de carbono atrapa la radiación térmica. El efecto invernadero eleva las temperaturas de la superficie a unos 465 °C. Las tapas de nubes que se muestran aquí son mucho más frescas.',
      'Seine dichte Kohlendioxidatmosphäre fängt Wärmestrahlung ein. Der Treibhauseffekt erhöht die Oberflächentemperaturen auf etwa 465 °C. Die hier gezeigten Wolkenoberteile sind viel kühler.',
    ],
  'Venus rotates backward compared with most planets. A single rotation relative to the stars takes about 243 Earth days, longer than its year.':
    [
      '金星は、ほとんどの惑星と比較して後方に回転します。 星に対して 1 回転すると、年よりも長い地球日数が約 243 日かかります。',
      '금성은 대부분의 행성에 비해 뒤로 회전합니다. 별에 대한 단일 회전은 약 243개의 지구일이 소요되며, 이는 그 해보다 길다.',
      'Vénus tourne en arrière par rapport à la plupart des planètes. Une seule rotation par rapport aux étoiles prend environ 243 jours terrestres, plus longtemps que son année.',
      'Venus gira hacia atrás en comparación con la mayoría de los planetas. Una sola rotación en relación con las estrellas tarda unos 243 días en la Tierra, más que su año.',
      'Venus dreht sich im Vergleich zu den meisten Planeten rückwärts. Eine einzelne Rotation relativ zu den Sternen dauert ungefähr 243 Erdtage, länger als ihr Jahr.',
    ],
  'Oceans cover about seven tenths of our rocky world.': [
    '海は、私たちの岩の世界の約 10 分の 7 をカバーしています。',
    '바다는 우리 바위 세계의 약 10분의 7을 차지합니다.',
    'Les océans couvrent environ sept dixièmes de notre monde rocheux.',
    'Los océanos cubren unas siete décimas de nuestro mundo rocoso.',
    'Die Ozeane bedecken etwa sieben Zehntel unserer felsigen Welt.',
  ],
  'Earth’s axis tilts about 23.4° from the normal to its orbit. During northern summer, longer days and higher sunlight angles deliver more heat to the north.':
    [
      '地球の軸は、法線から軌道まで約 23.4° 傾いています。 北部の夏の間は、日が長くなり、日当たりが良いと、北に熱が届きます。',
      '지구의 축은 수직에서 궤도까지 약 23.4° 기울어집니다. 북부 여름에는 더 긴 날과 더 높은 햇빛 각도가 북쪽으로 더 많은 열을 전달합니다.',
      "L'axe de la Terre s'incline d'environ 23,4° de la normale à son orbite. Pendant l'été nord, les jours plus longs et les angles de soleil plus élevés fournissent plus de chaleur vers le nord.",
      'El eje de la Tierra se inclina unos 23,4° desde la normal hasta su órbita. Durante el verano del norte, los días más largos y los ángulos de luz solar más altos brindan más calor al norte.',
      'Die Erdachse neigt sich etwa 23,4° von der Normalen zur Umlaufbahn. Im Norden des Sommers liefern längere Tage und höhere Sonnenlichtwinkel mehr Wärme nach Norden.',
    ],
  'Earth comes closest to the Sun in early January. Opposite seasons in the hemispheres show why solar distance cannot explain the seasons.':
    [
      '地球は 1 月初旬に太陽に最も近づきます。 半球の反対の季節は、太陽の距離が季節を説明できない理由を示しています。',
      '지구는 1월 초에 태양에 가장 가깝습니다. 반구의 반대 계절은 태양의 거리가 계절을 설명할 수 없는 이유를 보여줍니다.',
      'La Terre se rapproche le plus du soleil début janvier. Les saisons opposées dans les hémisphères montrent pourquoi la distance solaire ne peut expliquer les saisons.',
      'La Tierra se acerca más al Sol a principios de enero. Las estaciones opuestas en los hemisferios muestran por qué la distancia solar no puede explicar las estaciones.',
      'Die Erde kommt der Sonne Anfang Januar am nächsten. Gegenläufige Jahreszeiten in den Hemisphären zeigen, warum die Sonnenentfernung die Jahreszeiten nicht erklären kann.',
    ],
  'Iron oxides redden its dust. Dry valleys preserve traces of ancient water.': [
    '酸化鉄がほこりを赤くします。 乾燥した谷は、古代の水の痕跡を保存しています。',
    '산화철은 먼지를 붉게 만듭니다. 마른 계곡은 고대 물의 흔적을 보존합니다.',
    "Les oxydes de fer rougissent sa poussière. Les vallées sèches conservent des traces d'eau ancienne.",
    'Los óxidos de hierro enrojecen su polvo. Los valles secos conservan restos de aguas antiguas.',
    'Eisenoxide röten seinen Staub. Trockene Täler bewahren Spuren des alten Wassers.',
  ],
  'Low air pressure makes liquid water unstable on much of the surface today. Water ice remains underground and at the poles.':
    [
      '気圧が低いと、今日の地表の大部分で液体の水が不安定になります。 水の氷は地下と極に残っています。',
      '낮은 기압은 오늘날 대부분의 표면에서 액체 물을 불안정하게 만듭니다. 물 얼음은 지하와 기둥에 남아 있습니다.',
      "La faible pression d'air rend l'eau liquide instable sur une grande partie de la surface aujourd'hui. La glace d'eau reste sous terre et aux pôles.",
      'La baja presión de aire hace que el agua líquida sea inestable en gran parte de la superficie actual. El hielo de agua permanece bajo tierra y en los polos.',
      'Niedriger Luftdruck macht flüssiges Wasser heute auf einem Großteil der Oberfläche instabil. Wassereis bleibt unterirdisch und an den Polen.',
    ],
  'Delta layers record ancient conditions. Fine sediment that buried material rapidly is a promising target in the search for signs of ancient life.':
    [
      'デルタ レイヤーは古代の条件を記録します。 物質を急速に埋めた細かい堆積物は、古代の生命の兆候を探す上で有望な標的です。',
      '델타 레이어는 고대 조건을 기록합니다. 물질을 빠르게 묻힌 고운 퇴적물은 고대 생물의 흔적을 찾는 데 있어 유망한 대상입니다.',
      'Les couches delta enregistrent des conditions anciennes. Des sédiments fins qui ont rapidement enterré des matériaux sont une cible prometteuse dans la recherche de signes de vie ancienne.',
      'Las capas delta registran condiciones antiguas. Sedimento fino que enterrar rápidamente el material es un objetivo prometedor en la búsqueda de signos de vida antigua.',
      'Delta-Schichten zeichnen alte Bedingungen auf. Feines Sediment, das schnell vergrabenes Material ist, ist ein vielversprechendes Ziel bei der Suche nach Zeichen des antiken Lebens.',
    ],
  'The Great Red Spot is a vast storm that has lasted for centuries.': [
    'グレート レッド スポットは、何世紀にもわたって続いた広大な嵐です。',
    '큰 붉은 반점은 수세기 동안 지속된 거대한 폭풍입니다.',
    'La grande tache rouge est une vaste tempête qui a duré des siècles.',
    'La Gran Mancha Roja es una gran tormenta que ha durado durante siglos.',
    'Der Große Rote Fleck ist ein riesiger Sturm, der seit Jahrhunderten andauert.',
  ],
  'Jupiter spins in under ten hours. Alternating jet streams, their velocity differences and rapid rotation help sustain large vortices.':
    [
      '木星は 10 時間以内に回転します。 交互のジェット気流、それらの速度の違い、および迅速な回転は、大きな渦を維持するのに役立ちます。',
      '목성은 10시간 이내에 회전합니다. 제트 기류, 속도 차이 및 빠른 회전이 교대로 큰 와류를 유지하는 데 도움이 됩니다.',
      "Jupiter tourne en moins de dix heures. L'alternance des jets-streams, leurs différences de vitesse et la rotation rapide aident à maintenir de grands tourbillons.",
      'Júpiter gira en menos de diez horas. Las corrientes de chorro alternas, sus diferencias de velocidad y una rotación rápida ayudan a sostener grandes vórtices.',
      'Jupiter dreht sich in weniger als zehn Stunden. Abwechselnde Strahlströme, ihre Geschwindigkeitsunterschiede und schnelle Rotation tragen dazu bei, große Wirbel aufrechtzuerhalten.',
    ],
  'Deep inside, pressure transforms hydrogen into an electrically conducting metallic fluid. Internal flows and rotation generate a powerful magnetic field.':
    [
      '奥深くでは、圧力によって水素が伝導性の金属流体に変換されます。 内部の流れと回転は強力な磁場を生成します。',
      '내면의 압력은 수소를 전기 전도성 금속 유체로 변환합니다. 내부 흐름과 회전은 강력한 자기장을 생성합니다.',
      "À l'intérieur, la pression transforme l'hydrogène en un fluide métallique électriquement conducteur. Les flux internes et la rotation génèrent un champ magnétique puissant.",
      'En el fondo, la presión transforma el hidrógeno en un fluido metálico que conduce eléctricamente. Los flujos internos y la rotación generan un potente campo magnético.',
      'Tief im Inneren wandelt Druck Wasserstoff in eine elektrisch leitende metallische Flüssigkeit um. Interne Strömungen und Rotation erzeugen ein starkes Magnetfeld.',
    ],
  'The rings look solid from afar. Every piece of ice follows its own orbit.': [
    'リングは遠くから見るとしっかりしています。 すべての氷片は、それぞれの軌道をたどります。',
    '링은 멀리서도 단단해 보입니다. 모든 얼음 조각은 자신의 궤도를 따릅니다.',
    'Les anneaux semblent solides de loin. Chaque morceau de glace suit sa propre orbite.',
    'Los anillos se ven sólidos desde lejos. Cada pedazo de hielo sigue su propia órbita.',
    'Die Ringe sehen aus der Ferne solide aus. Jedes Stück Eis folgt seiner eigenen Umlaufbahn.',
  ],
  'Inner particles move faster. The Cassini Division, a dark gap about 4,700 km wide, still contains sparse material.':
    [
      '内部粒子の移動が速くなります。 幅約 4,700 km の暗い隙間であるカッシーニ区画には、まだまばらな材料が含まれています。',
      '내부 입자가 더 빠르게 움직입니다. 약 4,700km 너비의 어두운 틈인 카시니 사단에는 여전히 희소한 물질이 들어 있습니다.',
      "Les particules internes se déplacent plus rapidement. La division Cassini, un écart sombre d'environ 4 700 km de large, contient encore du matériel clairsemé.",
      'Las partículas internas se mueven más rápido. La división Cassini, una brecha oscura de unos 4.700 km de ancho, todavía contiene material escaso.',
      'Innere Teilchen bewegen sich schneller. Die cassini Division, eine etwa 4.700 km breite dunkle Lücke, enthält noch spärliches Material.',
    ],
  'When orbital periods form simple ratios, repeated pulls from moons can add up. Waves and gaps carry signatures of these gravitational interactions.':
    [
      '軌道周期が単純な比率を形成すると、衛星からの引っ張りが繰り返されると加算されます。 波とギャップは、これらの重力相互作用の特徴を持っています。',
      '궤도 주기가 단순한 비율을 형성할 때 달에서 반복되는 당김이 합산될 수 있습니다. 파동과 틈은 이러한 중력 상호 작용의 서명을 전달합니다.',
      "Lorsque les périodes orbitales forment des rapports simples, les arrachages répétés des lunes peuvent s'additionner. Les ondes et les lacunes portent des signatures de ces interactions gravitationnelles.",
      'Cuando los períodos orbitales forman proporciones simples, los tirones repetidos de las lunas pueden sumar. Las ondas y las brechas llevan firmas de estas interacciones gravitatorias.',
      'Wenn Umlaufzeiten einfache Verhältnisse bilden, können sich wiederholte Ziehen von Monden summieren. Wellen und Lücken tragen Signaturen dieser Gravitationswechselwirkungen.',
    ],
  'An axial tilt of about 98° tips Uranus almost onto its side.': [
    '約 98° の軸方向の傾斜は、天王星をほぼ横にしています。',
    '약 98°의 축 기울기가 거의 옆으로 향하고 있습니다.',
    "Une inclinaison axiale d'environ 98° pointe Uranus presque sur le côté.",
    'Una inclinación axial de aproximadamente 98° se inclina a Urano casi de lado.',
    'Eine axiale Neigung von ca. 98° kippt Uranus fast auf die Seite.',
  ],
  'Its year lasts about 84 Earth years. Near solstice one pole faces the Sun while the other endures a long night. Equatorial days follow a different rhythm.':
    [
      'その年は約 84 地球年続きます。 至近に、一方の極が太陽に面し、もう一方の極は長い夜を過ごします。 赤道の日は、異なるリズムに従います。',
      '그 해는 약 84 지구 년 동안 지속됩니다. 동지 근처의 한 극은 태양을 향하고 다른 한 극은 긴 밤을 견뎌냅니다. 적도의 날은 다른 리듬을 따릅니다.',
      "Son année dure environ 84 années terrestres. Près du solstice, un poteau fait face au soleil tandis que l'autre dure une longue nuit. Les journées équatoriales suivent un rythme différent.",
      'Su año dura unos 84 años terrestres. Cerca del solsticio, un polo se enfrenta al sol mientras que el otro soporta una larga noche. Los días ecuatoriales siguen un ritmo diferente.',
      'Sein Jahr dauert ungefähr 84 Erdjahre. In der Nähe der Sonnenwende steht eine Stange der Sonne gegenüber, während die andere eine lange Nacht durchhält. Äquatoriale Tage folgen einem anderen Rhythmus.',
    ],
  'The term ice giant refers to ingredients such as water, methane and ammonia. The hot, compressed interior is very different from everyday ice.':
    [
      '巨大氷惑星という用語は、水、メタン、アンモニアなどの成分を指します。 熱く圧縮されたインテリアは、日常の氷とは大きく異なります。',
      'Ice Giant라는 용어는 물, 메탄 및 암모니아와 같은 성분을 의미합니다. 뜨겁고 압축된 내부는 일상적인 얼음과 매우 다릅니다.',
      "Le terme géant de glace fait référence à des ingrédients tels que l'eau, le méthane et l'ammoniac. L'intérieur chaud et comprimé est très différent de la glace de tous les jours.",
      'El término gigante de hielo se refiere a ingredientes como agua, metano y amoníaco. El interior caliente y comprimido es muy diferente del hielo cotidiano.',
      'Der Begriff Eisriese bezieht sich auf Inhaltsstoffe wie Wasser, Methan und Ammoniak. Das heiße, komprimierte Interieur unterscheidet sich sehr vom Alltagseis.',
    ],
  'Sunlight here is about 1/900 as intense as near Earth. Winds can exceed 2,000 km/h.': [
    'ここの日光は、地球の近くと同じくらいの 1/900 の強さです。 風は時速 2,000 km を超えることがあります。',
    '이곳의 햇빛은 지구 근처의 약 1/900입니다. 바람은 2,000km/h를 초과할 수 있습니다.',
    "La lumière du soleil ici est d'environ 1/900 aussi intense que la Terre. Les vents peuvent dépasser 2 000 km/h.",
    'La luz del sol aquí es aproximadamente 1/900 tan intensa como cerca de la Tierra. Los vientos pueden superar los 2.000 km/h.',
    'Sonnenlicht ist hier ungefähr 1/900 so intensiv wie in der Nähe der Erde. Winde können 2.000 km/h überschreiten.',
  ],
  'Neptune radiates more energy than it absorbs from sunlight. Internal heat helps drive atmospheric activity. Huge dark vortices come and go.':
    [
      '海王星は、太陽光から吸収するよりも多くのエネルギーを放射します。 内部の熱は、大気の活動を促進するのに役立ちます。 巨大な暗い渦が行き来します。',
      '넵튠은 햇빛에서 흡수하는 것보다 더 많은 에너지를 방출합니다. 내부 열은 대기 활동을 유도하는 데 도움이 됩니다. 거대한 어두운 소용돌이가 왔다가 사라집니다.',
      "Neptune émet plus d'énergie qu'il n'en absorbe de la lumière du soleil. La chaleur interne aide à stimuler l'activité atmosphérique. D'énormes tourbillons sombres vont et viennent.",
      'Neptuno irradia más energía de la que absorbe de la luz solar. El calor interno ayuda a impulsar la actividad atmosférica. Enormes vórtices oscuros van y vienen.',
      'Neptun strahlt mehr Energie aus als vom Sonnenlicht absorbiert. Interne Wärme unterstützt die atmosphärische Aktivität. Riesige dunkle Wirbel kommen und gehen.',
    ],
  'Methane absorbs red light and aerosols affect the color too. Enhanced images often show a deeper blue than the planet’s natural hue.':
    [
      'メタンは赤色光を吸収し、エアロゾルは色にも影響します。 強化された画像は、多くの場合、地球の自然な色合いよりも深い青を示します。',
      '메탄은 붉은 빛을 흡수하고 에어로졸은 색상에도 영향을 미칩니다. 강화된 이미지는 종종 행성의 자연스러운 색조보다 더 깊은 파란색을 보여줍니다.',
      'Le méthane absorbe la lumière rouge et les aérosols affectent également la couleur. Les images améliorées montrent souvent un bleu plus profond que la teinte naturelle de la planète.',
      'El metano absorbe la luz roja y los aerosoles también afectan el color. Las imágenes mejoradas a menudo muestran un azul más profundo que el tono natural del planeta.',
      'Methan absorbiert rotes Licht und Aerosole beeinflussen auch die Farbe. Verbesserte Bilder zeigen oft ein tieferes Blau als der natürliche Farbton des Planeten.',
    ],
  'Herschel crater spans roughly a third of the moon. Repeated gravitational tugs at resonances constrain ring particles.':
    [
      'ハーシェル クレーターは、月の約 3 分の 1 にまたがっています。 共鳴で重力が引っ張られると、リング粒子が拘束されます。',
      'Herschel 분화구는 달의 약 1/3에 걸쳐 있습니다. 공명에서 반복되는 중력 예인선은 링 입자를 제한합니다.',
      "Le cratère Herschel s'étend sur environ un tiers de la lune. Les remorqueurs gravitationnels répétés aux résonances contraignent les particules annulaires.",
      'El cráter de Herschel abarca aproximadamente un tercio de la luna. Los remolcadores gravitatorios repetidos en las resonancias limitan las partículas del anillo.',
      'Der Herschel-Krater überspannt etwa ein Drittel des Mondes. Wiederholte Gravitationsschlepper bei Resonanzen beschränken Ringpartikel.',
    ],
  'Larger but less massive than Mercury, it has grooved terrain cutting older plains and a magnetosphere nested inside Jupiter’s.':
    [
      '水星よりも大きくても質量が少ないため、古い平野を切り開いた溝のある地形と、木星の内部にある磁気圏を形成しています。',
      '수성보다 크지만 덜 무겁고 오래된 평원을 절단하는 홈이 있는 지형과 목성 내부에 내포된 자기권이 있습니다.',
      "Plus grand mais moins massif que le mercure, il a un terrain rainuré coupant des plaines plus anciennes et une magnétosphère imbriquée à l'intérieur de Jupiter.",
      'Más grande pero menos masivo que Mercurio, tiene un terreno ranurado cortando llanuras más antiguas y una magnetosfera anidada dentro de la de Júpiter.',
      'Größer, aber weniger massiv als Quecksilber, hat es gerilltes Gelände, das ältere Ebenen durchschneidet, und eine Magnetosphäre, die in Jupiters verschachtelt ist.',
    ],
  'Outside the inner resonance chain, it preserves concentric fractures around Valhalla from deformation after a giant impact.':
    [
      '内側の共鳴チェーンの外では、巨大な衝撃による変形による Valhalla の周囲の同心破砕を保存します。',
      '내부 공명 사슬 외부에서 거대한 충격 후 변형으로 발할라 주변의 동심 골절을 보존합니다.',
      'En dehors de la chaîne de résonance interne, il préserve les fractures concentriques autour de Valhalla de la déformation après un impact géant.',
      'Fuera de la cadena de resonancia interior, conserva las fracturas concéntricas alrededor del Valhalla de la deformación después de un impacto gigante.',
      'Außerhalb der inneren Resonanzkette bewahrt es konzentrische Brüche um Valhalla nach einem riesigen Aufprall.',
    ],
  'Radar sees polar shorelines through nitrogen-rich haze. At 94 K methane can evaporate, rain and flow in channels.':
    [
      'レーダーは、窒素の豊富なヘイズを通して、極地の海岸線を確認します。 94 K メタンで蒸発し、雨が降って水路を流れます。',
      '레이더는 질소가 풍부한 연무를 통해 극지 해안선을 봅니다. 94K에서 메탄은 증발하고 수로에서 비와 흐를 수 있습니다.',
      "Le radar voit les rivages polaires à travers la brume riche en azote. À 94 K, le méthane peut s'évaporer, pleuvoir et s'écouler dans les canaux.",
      'El radar ve las costas polares a través de la neblina rica en nitrógeno. A 94 K, el metano puede evaporarse, la lluvia y el flujo en los canales.',
      'Radar sieht polare Küsten durch stickstoffreichen Dunst. Bei 94 K kann Methan verdunsten, Regen und Strömung in Kanälen.',
    ],
  'Its retrograde orbit suggests capture. Voyager 2 saw dark plumes and wind-swept streaks on nitrogen ice.':
    [
      'その逆行軌道は捕獲を示唆しています。 Voyager 2 は、窒素氷上で暗いプルームと防風の縞模様を見ました。',
      '그것의 역행 궤도는 포획을 암시합니다. Voyager 2는 질소 얼음 위에서 어두운 깃털과 바람이 휘몰아치는 줄무늬를 보았습니다.',
      "Son orbite rétrograde suggère la capture. Voyager 2 a vu des panaches sombres et des stries balayées par le vent sur de la glace d'azote.",
      'Su órbita retrógrada sugiere captura. Voyager 2 vio penachos oscuros y vetas barridas por el viento sobre hielo de nitrógeno.',
      'Seine rückläufige Umlaufbahn deutet auf Gefangennahme hin. Voyager 2 sah dunkle Federn und windgepeitschte Streifen auf Stickstoffeis.',
    ],
  'Orbiting faster than Mars spins, it rises in the west. Tides shrink its orbit and may ultimately tear it into a ring.':
    [
      '火星がスピンするよりも速く周回し、西で上昇します。 潮はその軌道を縮小し、最終的にそれをリングに引き裂く可能性があります。',
      '화성 회전보다 빠르게 궤도를 돌며 서쪽에서 상승합니다. 조수는 궤도를 수축시키고 궁극적으로 고리로 찢을 수 있습니다.',
      "En orbite plus vite que Mars Spins, il monte à l'ouest. Les marées rétrécissent son orbite et peuvent finalement la déchirer en un anneau.",
      'Orbitando más rápido de lo que gira Marte, se eleva en el oeste. Las mareas encogen su órbita y, en última instancia, pueden romperla en un anillo.',
      'Umkreisen schneller als der Mars dreht es sich im Westen. Gezeiten schrumpfen seine Umlaufbahn und können es letztendlich in einen Ring zerreißen.',
    ],
  'Dust softens small craters. Beyond synchronous orbit, it drifts outward as Phobos spirals inward.': [
    '粉塵が小さなクレーターを柔らかくします。 同期軌道を超えて、フォボスが内側に渦巻くにつれて、それは外側にドリフトします。',
    '먼지는 작은 분화구를 부드럽게 합니다. 동시 궤도를 넘어서 포보스가 안쪽으로 나선형으로 바깥쪽으로 표류합니다.',
    "La poussière adoucit les petits cratères. Au-delà de l'orbite synchrone, il dérive vers l'extérieur lorsque Phobos spirale vers l'intérieur.",
    'El polvo suaviza los cráteres pequeños. Más allá de la órbita sincrónica, se desplaza hacia afuera mientras Phobos gira hacia adentro.',
    'Staub erweicht kleine Krater. Jenseits der synchronen Umlaufbahn treibt es nach außen, während Phobos nach innen spiralen.',
  ],
  'Both bodies keep the same faces together. Their barycentre lies outside Pluto. Canyons may trace expansion as water froze.':
    [
      '両方の体は同じ顔を合わせています。 彼らの Barycentre は冥王星の外にあります。 峡谷は、水が凍るにつれて膨張をたどることがあります。',
      '두 몸은 같은 얼굴을 함께 유지합니다. 그들의 Barycentre는 명왕성 밖에 있습니다. 협곡은 물이 얼면서 팽창을 추적할 수 있습니다.',
      "Les deux corps gardent les mêmes visages ensemble. Leur barycentre se trouve à l'extérieur de Pluton. Les canyons peuvent retracer l'expansion au fur et à mesure que l'eau se gele.",
      'Ambos cuerpos mantienen las mismas caras juntas. Su baricente se encuentra fuera de Plutón. Los cañones pueden rastrear la expansión a medida que el agua se congeló.',
      'Beide Körper halten die gleichen Gesichter zusammen. Ihr Baryzentrum liegt außerhalb von Pluto. Schluchten können die Ausdehnung nachzeichnen, als das Wasser erstarrt.',
    ],
  'Voyager 2 imaged only part of the surface. Fractures cutting craters reveal that extension followed those impacts.':
    [
      'Voyager 2 は、表面の一部のみを撮影しました。 クレーターの切断により、エクステンションがこれらの影響に続いたことが明らかになりました。',
      'Voyager 2는 표면의 일부만 이미지화했습니다. 분화구 절단 분화구는 확장이 이러한 충격을 따랐음을 보여줍니다.',
      "Voyager 2 n'a représenté qu'une partie de la surface. Fractures Les cratères de coupe révèlent que l'extension a suivi ces impacts.",
      'Voyager 2 tomado la imagen solo de una parte de la superficie. Fracturas Los cráteres de corte revelan que la extensión siguió a esos impactos.',
      'Voyager 2 hat nur einen Teil der Oberfläche abgebildet. Frakturen Schneidkrater zeigen, dass die Ausdehnung auf diese Auswirkungen folgte.',
    ],
  'A south polar basin exposed deep layers. Basalt spectra match meteorites that record early melting and differentiation.':
    [
      '南極盆地は深層を露出させた。 Basalt スペクトルは、初期の融解と分化を記録する隕石に一致します。',
      '남극 분지가 깊은 층을 노출시켰습니다. 현무암 스펙트럼은 초기 용융 및 분화를 기록하는 운석과 일치합니다.',
      'Un bassin polaire sud a exposé des couches profondes. Les spectres de basalte correspondent aux météorites qui enregistrent la fusion et la différenciation précoces.',
      'Una cuenca polar sur expuso capas profundas. Los meteoritos de los espectros de basalto coinciden con los meteoritos y la diferenciación temprana.',
      'Ein Südpolarbecken hat tiefe Schichten freigelegt. Basaltspektren stimmen mit Meteoriten überein, die frühes Schmelzen und Differenzieren aufzeichnen.',
    ],
  'An inclination near 35° allows high relative speeds at crossings. Heavy cratering records energetic collisions.':
    [
      '35° 付近で傾斜すると、交差点での相対速度が高くなります。 重いクレートの記録は、エネルギーの衝突です。',
      '35°에 가까운 경사로 인해 교차점에서 높은 상대 속도가 가능합니다. 무거운 분화구는 에너지 충돌을 기록합니다.',
      'Une inclinaison proche de 35° permet des vitesses relatives élevées aux passages à niveau. Les cratères lourds enregistrent des collisions énergétiques.',
      'Una inclinación cerca de 35° permite altas velocidades relativas en los cruces. Cráteres pesados registran colisiones energéticas.',
      'Eine Neigung nahe 35° ermöglicht hohe Relativgeschwindigkeiten an Kreuzungen. Heavy Cratering zeichnet energetische Kollisionen auf.',
    ],
  'A rubble pile with an equatorial ridge, it yielded samples in 2023 that avoid much terrestrial weathering.':
    [
      '赤道尾根のあるがれきの山で、2023 年には地上の風化を避けるサンプルが得られました。',
      '적도 능선이 있는 잔해 더미는 2023년에 많은 육상 풍화를 피하는 샘플을 생산했습니다.',
      'Un tas de décombres avec une crête équatoriale, il a donné des échantillons en 2023 qui évitent les intempéries terrestres.',
      'Una pila de escombros con una cresta ecuatorial, arrojó muestras en 2023 que evitan mucho la meteorización terrestre.',
      'Ein Trümmerhaufen mit einem Äquatorialkamm lieferte 2023 Proben, die viel terrestrische Verwitterung vermeiden.',
    ],
  'Hayabusa2 excavated subsurface material. Hydrated minerals record past alteration by liquid water on a parent body.':
    [
      'はやぶさ2 掘削された地下材料。 水和ミネラルは、親の体の液体水による過去の変化を記録します。',
      'Hayabusa2 발굴된 지하 재료. 수화 미네랄은 모체의 액체 물에 의한 과거의 변화를 기록합니다.',
      "Hayabusa2 a excavé le matériau souterrain. Les minéraux hydratés enregistrent une altération passée par l'eau liquide sur un corps parent.",
      'Material subterráneo excavado Hayabusa2. Los minerales hidratados registran la alteración pasada por el agua líquida en un cuerpo padre.',
      'Hayabusa2 Untergrundmaterial ausgehoben. Hydratische Mineralien zeichnen vergangene Veränderungen durch flüssiges Wasser auf einem Elternkörper auf.',
    ],
  'Strong radar echoes suggest metal. Porosity and rock fraction affect density, so the echoes alone cannot establish a stripped core.':
    [
      '強力なレーダー エコーは、金属を示唆しています。 気孔率と岩石分率は密度に影響を与えるため、エコーだけではストリッピング コアを確立できません。',
      '강력한 레이더 에코는 금속을 암시합니다. 다공성과 암석 분율은 밀도에 영향을 미치므로 에코만으로는 벗겨진 코어를 설정할 수 없습니다.',
      'Les échos radar forts suggèrent le métal. La porosité et la fraction rocheuse affectent la densité, de sorte que les échos seuls ne peuvent pas établir un noyau dépouillé.',
      'Los fuertes ecos de radar sugieren metal. La porosidad y la fracción de roca afectan la densidad, por lo que los ecos por sí solos no pueden establecer un núcleo despojado.',
      'Starke Radarechos deuten auf Metall hin. Porosität und Gesteinsanteil beeinflussen die Dichte, so dass die Echos allein keinen gestrippten Kern bilden können.',
    ],
  Retrograde: ['逆行', '역행', 'Rétrograde', 'Retrógrado', 'Rückläufig'],
  'Last at perihelion in 1986, it left dust that produces the Eta Aquariids and Orionids at two annual crossings.':
    [
      '最後に 1986 年のペリヘリオンでは、年間 2 回の交差点で ETA アクエリアスとオリオンイドを生成するほこりが残りました。',
      '1986년에 마지막으로 Perihelion에서 두 번의 연례 교차로에서 ETA 물병자리와 오리오니드를 생산하는 먼지를 남겼습니다.',
      'Le dernier à périhélie en 1986, a laissé de la poussière qui produit les aquariidés et les orionidés à deux traversées annuelles.',
      'Última en perihelion en 1986, dejó polvo que produce los eta aquariids y orionids en dos cruces anuales.',
      'Zuletzt bei Perihel 1986 ließ es Staub zurück, der an zwei jährlichen Kreuzungen die ETA-Aquariiden und Orioniden produziert.',
    ],
  'Rosetta followed a two-lobed nucleus. Seasonal illumination shifts active areas and changes dust production around perihelion.':
    [
      'Rosetta は 2 葉の核をたどりました。 季節の照明により、活動領域が変化し、周囲のほこりの発生が変化します。',
      '로제타는 2엽 핵을 따랐다. 계절별 조명은 활동 지역을 이동시키고 근일점 주변의 먼지 생성을 변화시킵니다.',
      'Rosetta a suivi un noyau à deux lobes. Illumination saisonnière change les zones actives et modifie la production de poussière autour du périhélie.',
      'Rosetta siguió a un núcleo de dos lóbulos. La iluminación estacional cambia las áreas activas y cambia la producción de polvo alrededor del perihelio.',
      'Rosetta folgte einem zweilappigen Kern. Die saisonale Beleuchtung verschiebt aktive Bereiche und verändert die Staubproduktion um das Perihel.',
    ],
  'Frequent returns reveal small orbital deviations. Outgassing acts like a rocket and shifts the timing of the next return.':
    [
      '頻繁なリターンは、わずかな軌道偏差を明らかにします。 アウトガスはロケットのように機能し、次の復帰のタイミングをシフトします。',
      '빈번한 반환은 작은 궤도 편차를 나타냅니다. 아웃가싱은 로켓처럼 작동하고 다음 리턴 타이밍을 바꿉니다.',
      'Les retours fréquents révèlent de petits écarts orbitaux. Le dégazage agit comme une fusée et change le moment du prochain retour.',
      'Los retornos frecuentes revelan pequeñas desviaciones orbitales. La desgasificación actúa como un cohete y cambia el momento del próximo regreso.',
      'Häufige Renditen zeigen kleine Orbitalabweichungen. Das Ausgasen wirkt wie eine Rakete und verschiebt das Timing der nächsten Rückkehr.',
    ],
  'Its blue ion tail and curved dust tail separated in 1997. Planetary perturbations make periods epoch-dependent.':
    [
      '1997 年に分離されたブルー イオン テールと湾曲したダスト テール。惑星の摂動により、周期に依存します。',
      '파란색 이온 꼬리와 구부러진 먼지 꼬리는 1997년에 분리되었습니다. 행성의 섭동은 기간을 에포크에 따라 다릅니다.',
      "Sa queue d'ion bleue et sa queue de poussière courbe séparées en 1997. Les perturbations planétaires rendent les périodes dépendantes de l'époque.",
      'Su cola de iones azul y cola de polvo curva separadas en 1997. Las perturbaciones planetarias hacen que los períodos sean dependientes de la época.',
      'Sein blauer Ionenschwanz und der gebogene Staubschwanz trennten sich 1997. Planetenstörungen machen Perioden epochenabhängig.',
    ],
  'In 3:2 resonance with Neptune, Pluto renews Sputnik Planitia through slow convection in nitrogen ice.': [
    '海王星との 3:2 共鳴で、冥王星は窒素氷中でのゆっくりとした対流を通じて、スプートニク プラニティアを更新します。',
    'Neptune과의 3:2 공명에서 Pluto는 질소 얼음에서 느린 대류를 통해 Sputnik Planitia를 갱신합니다.',
    "Dans la résonance 3:2 avec Neptune, Pluton renoue avec Sputnik Planitia grâce à une convection lente dans la glace d'azote.",
    'En la resonancia 3:2 con Neptuno, Plutón renueva Sputnik Planitia a través de la convección lenta en hielo de nitrógeno.',
    'In 3: 2-Resonanz mit Neptun erneuert Pluto Sputnik Planitia durch langsame Konvektion im Stickstoff-Eis.',
  ],
  'Dawn found bright carbonates in Occator crater. Brines reached the surface and lost water, leaving salt deposits.':
    [
      '夜明けは、オッカケーター クレーターで明るい炭酸塩を発見しました。 塩水が表面に到達し、水が失われ、塩分が沈着した。',
      'Dawn은 Occator 분화구에서 밝은 탄산염을 발견했습니다. 소금물이 표면에 도달하여 물을 잃어 염분이 침전되었습니다.',
      "Dawn a trouvé des carbonates brillants dans le cratère d'Occator. Les saumures ont atteint la surface et ont perdu de l'eau, laissant des dépôts de sel.",
      'El amanecer encontró carbonatos brillantes en el cráter del occador. Las salmueras llegaron a la superficie y perdieron agua, dejando depósitos de sal.',
      'Dawn fand helle Karbonate im Occator-Krater. Salzlake erreichte die Oberfläche und verlor Wasser, wobei Salzablagerungen übrig blieben.',
    ],
  'Occultations constrain size and a moon constrains mass. Together they reveal a smaller but more massive body than Pluto.':
    [
      'オカルトはサイズを制約し、月は質量を制約します。 一緒に、それらは冥王星よりも小さいがより巨大な体を明らかにします。',
      '오컬테이션은 크기를 제한하고 달은 질량을 제한합니다. 그들은 함께 명왕성보다 작지만 더 큰 몸을 드러냅니다.',
      'Les occultations contraignent la taille et une lune limite la masse. Ensemble, ils révèlent un corps plus petit mais plus massif que Pluton.',
      'Las ocultaciones restringen el tamaño y una luna limita la masa. Juntos revelan un cuerpo más pequeño pero más masivo que Plutón.',
      'Okkultationen schränken die Größe ein und ein Mond schränkt die Masse ein. Zusammen enthüllen sie einen kleineren, aber massiveren Körper als Pluto.',
    ],
  'Earth-sized yet nearly solar in mass, it is supported by electron degeneracy. Spectral lines show gravitational redshift.':
    [
      '地球サイズですが、ほぼ太陽光発電で、電子の縮退に支えられています。 スペクトル線は重力赤方偏移を示します。',
      '지구 크기이지만 질량이 거의 태양열이며 전자 퇴화에 의해 지지됩니다. 분광선은 중력 적색편이를 보여줍니다.',
      'La taille de la Terre mais presque solaire en masse, est soutenue par la dégénérescence des électrons. Les lignes spectrales montrent un décalage vers le rouge gravitationnel.',
      'Tamaño de la tierra pero casi solar en masa, está respaldado por la degeneración de electrones. Las líneas espectrales muestran un corrimiento al rojo gravitacional.',
      'Die erdgroße, aber fast solar in der Masse wird durch Elektronenentartung unterstützt. Spektrallinien zeigen Gravitationsrotverschiebung.',
    ],
  'Compare the measurements with the linked lesson. Sizes are approximate and orbital periods can vary with perturbations.':
    [
      '測定値をリンクされたレッスンと比較してください。 サイズはおおよそのもので、軌道周期は摂動によって変化する可能性があります。',
      '연결된 수업과 측정값을 비교하십시오. 크기는 대략적인 것이며 궤도 기간은 섭동에 따라 다를 수 있습니다.',
      'Comparez les mesures avec la leçon liée. Les tailles sont approximatives et les périodes orbitales peuvent varier avec les perturbations.',
      'Compara las medidas con la lección vinculada. Los tamaños son aproximados y los períodos orbitales pueden variar con las perturbaciones.',
      'Vergleichen Sie die Maße mit der verknüpften Lektion. Die Größen sind ungefähr und die Umlaufzeiten können je nach Störung variieren.',
    ],
  'An enormous area offsets a cool surface. Cooling and dust helped produce the Great Dimming, which cannot date a future explosion.':
    [
      '巨大な領域が涼しい表面を相殺します。 冷却とほこりは、将来の爆発に至ることはできない素晴らしい調光を生み出すのに役立ちました。',
      '거대한 면적이 시원한 표면을 상쇄합니다. 냉각과 먼지는 미래의 폭발과 연대를 측정할 수 없는 거대한 디밍을 생성하는 데 도움이 되었습니다.',
      'Une zone énorme compense une surface froide. Le refroidissement et la poussière ont contribué à produire la grande gradation, qui ne peut pas dater une future explosion.',
      'Una enorme área compensa una superficie fría. El enfriamiento y el polvo ayudaron a producir la gran atenuación, que no puede fechar una futura explosión.',
      'Eine riesige Fläche versetzt eine kühle Oberfläche. Kühlung und Staub halfen dabei, das große Dimmen zu erzeugen, das eine zukünftige Explosion nicht datieren kann.',
    ],
  'Seen nearly pole-on, Vega hides much of its spin in line-of-sight measurements. Rotation makes the equator bulge and cool.':
    [
      'ほぼポールオンで見られた Vega は、視線測定でそのスピンの多くを隠します。 回転すると、赤道が膨らみ、涼しくなります。',
      '거의 극에 달린 Vega는 가시선 측정에서 많은 부분을 숨깁니다. 회전은 적도를 부풀리고 시원하게 만듭니다.',
      "Vu presque en pôle, Vega cache une grande partie de sa rotation dans les mesures en visibilité directe. La rotation rend l'équateur gonflé et refroidi.",
      'Visto casi con polo, Vega oculta gran parte de su giro en las mediciones de la línea de visión. La rotación hace que el ecuador se enfríe y se enfríe.',
      'Vega, der fast auf Pol-On gesehen wird, versteckt einen Großteil seines Spins in Sichtlinienmessungen. Rotation macht den Äquator wölbt und kühl.',
    ],
  'Misaligned axes sweep a beam around about 30 times per second. Lost rotational energy powers the surrounding particle wind.':
    [
      'ずれている軸は、1 秒間に約 30 回ビームをスイープします。 回転エネルギーが失われると、周囲の粒子風が動く。',
      '정렬되지 않은 축은 초당 약 30번 정도 빔을 스윕합니다. 손실된 회전 에너지는 주변 입자 바람에 동력을 공급합니다.',
      "Les axes mal alignés balayent un faisceau environ 30 fois par seconde. L'énergie de rotation perdue alimente le vent de particule environnant.",
      'Los ejes desalineados barren una viga alrededor de 30 veces por segundo. La energía rotacional perdida potencia el viento de las partículas circundantes.',
      'Falsch ausgerichtete Achsen fegen einen Strahl ungefähr 30 Mal pro Sekunde. Verlorene Rotationsenergie treibt den umgebenden Partikelwind an.',
    ],
  'Seven planets transit this star. Mutual tugs shift transit times, constraining masses and, with radii, mean densities.':
    [
      '7 つの惑星がこの星を通過します。 TUGS はトランジット時間をシフトし、質量を制約し、半径で平均密度を変化させます。',
      '7개의 행성이 이 별을 통과합니다. 상호 예인선은 운송 시간을 이동하고 질량을 제한하며 반경으로 평균 밀도를 조정합니다.',
      'Sept planètes transitent de cette étoile. Les remorqueurs mutuels déplacent les temps de transit, limitent les masses et, avec des rayons, des densités moyennes.',
      'Siete planetas transitan esta estrella. Los remolcadores mutuos cambian los tiempos de tránsito, las masas restringidas y, con los radios, las densidades medias.',
      'Sieben Planeten durchqueren diesen Stern. Gegenseitige Schlepper verschieben die Transitzeiten, beschränken die Massen und mit Radien mittlere Dichten.',
    ],
  'Stellar orbits constrain the distance to the centre. The 21 cm hydrogen line traces disk gas behind obscuring dust.':
    [
      '星の軌道は、中心までの距離を拘束します。 21 cm の水素ラインは、目立たない粉塵の背後にあるディスク ガスをトレースします。',
      '별 궤도는 중심까지의 거리를 제한합니다. 21cm 수소 라인은 먼지를 가리는 디스크 가스를 추적합니다.',
      "Les orbites stellaires contraignent la distance au centre. La ligne d'hydrogène de 21 cm trace du gaz de disque derrière la poussière obscurcissante.",
      'Las órbitas estelares limitan la distancia al centro. La línea de hidrógeno de 21 cm traza gas de disco detrás del polvo que oscurece.',
      'Stellare Umlaufbahnen beschränken die Entfernung zum Zentrum. Die 21-cm-Wasserstofflinie verfolgt das Scheibengas hinter verdecktem Staub.',
    ],
  Hydrogen: ['水素', '수소', 'Hydrogène', 'Hidrógeno', 'Wasserstoff'],
  'A doubling of wavelengths gives z=1. For purely cosmological redshift the scale factor at emission was half its present value.':
    [
      '波長が 2 倍になると、z=1 になります。 純粋に宇宙論的な赤方偏移の場合、排出時のスケール係数は現在価値の半分でした。',
      '파장을 두 배로 늘리면 z=1이 됩니다. 순전히 우주론적 적색편이의 경우 배출 시 규모 계수는 현재 가치의 절반이었습니다.',
      "Un doublement des longueurs d'onde donne z=1. Pour un décalage vers le rouge purement cosmologique, le facteur d'échelle à l'émission était la moitié de sa valeur actuelle.",
      'Una duplicación de longitudes de onda da z=1. Para el desplazamiento al rojo puramente cosmológico, el factor de escala en la emisión fue la mitad de su valor presente.',
      'Eine Verdoppelung von Wellenlängen ergibt Z = 1. Für die rein kosmologische Rotverschiebung war der Skalierungsfaktor bei der Emission halb so hoch.',
    ],
  'Tracking the orbit of S2 constrains the mass. Hot plasma emits millimetre waves bent into a bright ring.':
    [
      'S2 の軌道を追跡すると、質量が制限されます。 高温プラズマはミリ波を発し、明るいリングに曲げます。',
      'S2의 궤도를 추적하면 질량이 제한됩니다. 뜨거운 플라즈마는 밀리미터파가 밝은 링으로 구부러진 방출합니다.',
      "Le suivi de l'orbite de S2 limite la masse. Le plasma chaud émet des ondes millimétriques pliées dans un anneau lumineux.",
      'El seguimiento de la órbita de S2 restringe la masa. El plasma caliente emite ondas milimétricas dobladas en un anillo brillante.',
      'Das Verfolgen der Umlaufbahn von S2 schränkt die Masse ein. Heißes Plasma emittiert Millimeterwellen, die in einen hellen Ring gebogen sind.',
    ],
  'Early universe': ['初期の宇宙', '초기 우주', 'Premier univers', 'Universo temprano', 'Frühes Universum'],
  'Hydrogen formation reduced scattering. Temperature ripples of order one part in 100,000 retain acoustic information.':
    [
      '水素形成は散乱を減少させた。 100,000 分の 1 の注文の温度リップルは、音響情報を保持します。',
      '수소 형성 감소 산란. 100,000의 1개 부품 주문의 온도 잔물결은 음향 정보를 유지합니다.',
      "Formation d'hydrogène Réduction de la diffusion. Les ondulations de température d'une pièce sur 100 000 conservent des informations acoustiques.",
      'La formación de hidrógeno redujo la dispersión. Las ondulaciones de temperatura del pedido Una parte en 100.000 conservan la información acústica.',
      'Wasserstoffbildung reduzierte Streuung. Temperatur-Rippen der Ordnung Ein Teil in 100.000 behält akustische Informationen.',
    ],
  'Rotation and lensing weigh matter independently. Multiple observations require extra gravitating mass in the standard model. Its particle identity remains unknown.':
    [
      '回転とレンズの計量は独立して重要です。 複数の観測では、標準モデルでは余分な重力が必要です。 その粒子のアイデンティティは不明のままです。',
      '회전 및 렌즈는 독립적으로 문제를 가집니다. 다중 관측은 표준 모델에서 추가 중력 질량이 필요합니다. 입자 ID는 알려지지 않았습니다.',
      'La rotation et la lentille pèsent la matière indépendamment. Plusieurs observations nécessitent une masse gravitation supplémentaire dans le modèle standard. Son identité de particules reste inconnue.',
      'La rotación y la lente pesan la materia de forma independiente. Múltiples observaciones requieren una masa gravitatoria adicional en el modelo estándar. Su identidad de partículas sigue siendo desconocida.',
      'Rotation und Lensierung wiegen unabhängig voneinander. Mehrere Beobachtungen erfordern im Standardmodell eine zusätzliche Gravitationsmasse. Seine Partikelidentität bleibt unbekannt.',
    ],
  'Why are four solid surfaces so different?': [
    '岩石惑星の表面がこれほど違うのはなぜ？',
    '암석 행성 네 곳의 표면은 왜 이렇게 다를까?',
    'Pourquoi quatre surfaces solides sont-elles si différentes ?',
    '¿Por qué cuatro superficies sólidas son tan diferentes?',
    'Warum sind vier feste Oberflächen so unterschiedlich?',
  ],
  'Silicates and metals condensed in the hot inner disk. Impact and radioactive heat allowed iron to sink. Small worlds lose internal heat relatively quickly.':
    [
      '熱い内面のディスクに凝縮されたケイ酸塩と金属。 衝撃と放射熱により、鉄が沈むことができました。 小さな世界は、比較的早く内部の熱を失います。',
      '뜨거운 내부 디스크에 응축된 규산염 및 금속. 충격과 방사성 열로 인해 철분이 가라앉았습니다. 작은 세계는 상대적으로 빠르게 내부 열을 잃습니다.',
      "Silicates et métaux condensés dans le disque intérieur chaud. L'impact et la chaleur radioactive ont permis au fer de couler. Les petits mondes perdent assez rapidement de la chaleur interne.",
      'silicatos y metales condensados en el disco interior caliente. El impacto y el calor radiactivo permitieron que el hierro se hundiera. Los mundos pequeños pierden calor interno relativamente rápido.',
      'Silikate und Metalle kondensieren in der heißen inneren Scheibe. Aufprall und radioaktive Wärme ließen das Eisen sinken. Kleine Welten verlieren relativ schnell innere Wärme.',
    ],
  'Mars has 0.53 Earth radii. Its area per volume is about 1.9 times greater by 3/R. Atmospheres and composition also matter.':
    [
      '火星の地球半径は 0.53 です。 ボリュームあたりの面積は、3/r で約 1.9 倍大きくなります。 雰囲気や構成も重要です。',
      '화성은 0.53 지구 반경을 가지고 있습니다. 볼륨당 면적은 3/r만큼 약 1.9배 더 큽니다. 분위기와 구성도 중요합니다.',
      "Mars a 0,53 rayon de terre. Sa superficie par volume est d'environ 1,9 fois plus grande par 3/R. Les atmosphères et la composition comptent également.",
      'Marte tiene 0,53 radios de tierra. Su área por volumen es aproximadamente 1,9 veces mayor en 3/R. Las atmósferas y la composición también importan.',
      'Mars hat 0,53 Erdradien. Die Fläche pro Volumen ist um 3/R etwa 1,9-mal größer. Atmosphäre und Komposition sind ebenfalls wichtig.',
    ],
  'Jets separate cloud bands. Hydrogen becomes conducting at depth in gas giants. Ice giants contain a larger proportion of heavier compounds such as water and ammonia.':
    [
      'ジェット気流が雲の帯を分けます。巨大ガス惑星の深部では水素が電気を通します。巨大氷惑星には水やアンモニアなどの重い成分がより多く含まれます。',
      '제트 기류가 구름 띠를 나눕니다. 거대 가스 행성 깊은 곳에서는 수소가 전기를 전도합니다. 거대 얼음 행성은 물과 암모니아 같은 무거운 물질의 비율이 높습니다.',
      "Les jets séparent les bandes de nuages. L'hydrogène devient conducteur en profondeur chez les géantes gazeuses. Les géants de la glace contiennent une plus grande proportion de composés plus lourds tels que l'eau et l'ammoniac.",
      'Los jets separan las bandas de nubes. El hidrógeno se convierte en profundidad en los gigantes gaseosos. Los gigantes de hielo contienen una mayor proporción de compuestos más pesados como el agua y el amoníaco.',
      'Jets trennen Wolkenbänder. Wasserstoff wird in der Tiefe in Gasriesen leitend. Eisriesen enthalten einen größeren Anteil schwererer Verbindungen wie Wasser und Ammoniak.',
    ],
  'With 70,000 km radius and 10 h rotation, Jupiter spins at about 12 km/s at the equator. Clouds and magnetic field yield different periods.':
    [
      '半径 70,000 km、回転数 10 時間で、木星は赤道で約 12 km/s で回転します。 雲と磁場は異なる周期をもたらします。',
      '반경 70,000km와 10시간 회전으로 목성은 적도에서 약 12km/s로 회전합니다. 구름과 자기장은 다른 기간을 산출합니다.',
      "Avec un rayon de 70 000 km et une rotation de 10 h, Jupiter tourne à environ 12 km/s à l'équateur. Les nuages et le champ magnétique donnent des périodes différentes.",
      'Con un radio de 70.000 km y una rotación de 10 h, Júpiter gira a unos 12 km/s en el ecuador. Las nubes y el campo magnético producen diferentes períodos.',
      'Mit einem Radius von 70.000 km und einer Drehung von 10 h dreht sich Jupiter mit etwa 12 km / s am Äquator. Wolken und Magnetfeld ergeben unterschiedliche Perioden.',
    ],
  'Why is the Cassini Division dark?': [
    'カッシーニの間隙はなぜ暗いの？',
    '카시니 간극은 왜 어두울까?',
    'Pourquoi la division de Cassini est-elle sombre ?',
    '¿Por qué es oscura la división de Cassini?',
    'Warum ist die Cassinische Teilung dunkel?',
  ],
  'Particles orbit independently. Collisions damp vertical motion. Particles at the outer B ring make roughly two orbits per orbit of Mimas. Repeated tugs shape the edge.':
    [
      '粒子は独立して周回します。 衝突 湿った垂直運動。 外側の B リングの粒子は、MIMA の軌道あたり約 2 軌道を作ります。 引っ張りが繰り返されると、エッジが形成されます。',
      '입자는 독립적으로 궤도를 이동합니다. 충돌 습식 수직 운동. 외부 B 링의 입자는 MIMA의 궤도당 대략 두 개의 궤도를 만듭니다. 반복되는 잡아당김이 가장자리를 형성합니다.',
      "Les particules orbitent indépendamment. Les collisions amortissent le mouvement vertical. Les particules au niveau de l'anneau B externe font environ deux orbites par orbite de mimas. Les remorqueurs répétés façonnent le bord.",
      'Las partículas orbitan de forma independiente. Las colisiones humedecen el movimiento vertical. Las partículas en el anillo B exterior forman aproximadamente dos órbitas por órbita de mimas. Los remolques repetidos dan forma al borde.',
      'Teilchen umkreisen unabhängig. Kollisionen dämpfen vertikale Bewegung. Partikel am äußeren B-Ring bilden ungefähr zwei Umlaufbahnen pro Orbit von MIMAs. Wiederholte Schlepper formen die Kante.',
    ],
  'Double the radius and the period grows by √8. A broad ring cannot rotate like a rigid disc. Even the division contains sparse particles.':
    [
      '半径を 2 倍にすると、周期が √8 倍になります。 広いリングは、剛性のあるディスクのように回転できません。 分割にもまばらな粒子が含まれています。',
      '반지름이 두 배이고 주기가 √8만큼 증가합니다. 넓은 링은 단단한 디스크처럼 회전할 수 없습니다. 분할에도 희소 입자가 포함되어 있습니다.',
      'Doubler le rayon et la période augmente de √8. Un anneau large ne peut pas tourner comme un disque rigide. Même la division contient des particules clairsemées.',
      'Doble el radio y el período crece en √8. Un anillo ancho no puede girar como un disco rígido. Incluso la división contiene partículas escasas.',
      'Verdoppeln Sie den Radius und die Periode wächst um √8. Ein breiter Ring kann sich nicht wie eine starre Scheibe drehen. Auch die Teilung enthält spärliche Partikel.',
    ],
  'Must spacecraft dodge rocks constantly?': [
    '宇宙船は常に岩をかわす必要がありますか?',
    '우주선은 끊임없이 바위를 피해야 합니까?',
    'Les engins spatiaux doivent-ils constamment esquiver les roches ?',
    '¿La nave espacial debe esquivar rocas constantemente?',
    'Müssen Raumschiffe ständig Steine ausweichen?',
  ],
  'Most of the volume is empty. Jupiter excites eccentricities at resonances, opening Kirkwood gaps. Families of fragments share orbital properties and spectra.':
    [
      'ほとんどのボリュームが空です。 木星は共鳴時に偏心を刺激し、カークウッドの隙間を開きます。 フラグメントのファミリーは、軌道特性とスペクトルを共有します。',
      '대부분의 볼륨이 비어 있습니다. 목성은 공명에서 기이함을 자극하여 커크우드 틈을 열어줍니다. 조각의 패밀리는 궤도 특성과 스펙트럼을 공유합니다.',
      'La majeure partie du volume est vide. Jupiter excite les excentricités aux résonances, ouvrant Kirkwood Gaps. Les familles de fragments partagent des propriétés et des spectres orbitaux.',
      'La mayor parte del volumen está vacío. Júpiter excita excentricidades en resonancias, abriendo huecos de Kirkwood. Las familias de fragmentos comparten propiedades y espectros orbitales.',
      'Der größte Teil des Volumens ist leer. Jupiter erregt Exzentrizitäten bei Resonanzen und öffnet Kirkwood-Lücken. Fragmentfamilien teilen Orbitaleigenschaften und Spektren.',
    ],
  'At 3:1 divide 11.86 years by three. Kepler gives 2.50 AU. Bennu and Ryugu are now near-Earth objects.': [
    '3:1 で 11.86 年を 3 で割ります。 ケプラーは 2.50 au を与えます。 Bennu と Ryugu は地球に近いオブジェクトになりました。',
    '3:1에서 11.86년을 3으로 나눕니다. 케플러는 2.50 AU를 제공합니다. Bennu와 Ryugu는 이제 지구에 가까운 물체입니다.',
    'à 3:1 Diviser 11,86 ans par trois. Kepler donne 2,50 AU. Bennu et Ryugu sont désormais des objets proches de la Terre.',
    'a 3:1 Divida 11,86 años por tres. Kepler da 2.50 AU. Bennu y Ryugu son ahora objetos cercanos a la Tierra.',
    'Bei 3: 1 11,86 Jahre durch drei teilen. Kepler gibt 2,50 AU. Bennu und Ryugu sind jetzt bodennahe Objekte.',
  ],
  'Why does Pluto avoid Neptune?': [
    '冥王星が海王星を避けるのはなぜですか?',
    '명왕성이 해왕성을 피하는 이유는 무엇입니까?',
    'Pourquoi Pluton évite-t-il Neptune ?',
    '¿Por qué Plutón evita a Neptuno?',
    'Warum meidet Pluto Neptun?',
  ],
  'Neptune captured icy bodies into resonances as it migrated. Three Neptune orbits per two of Pluto restrict encounter geometry. Scattered objects often have more eccentric paths.':
    [
      '海王星は、移動中に氷の体を共鳴させました。 冥王星の 2 つあたり 3 つの海王星軌道は、遭遇ジオメトリを制限します。 散在するオブジェクトは、より偏心経路を持っていることがよくあります。',
      'Neptune은 이동하면서 얼음 시체를 공명으로 포착했습니다. 명왕성의 2개당 3개의 해왕성 궤도는 조우 기하학을 제한합니다. 흩어져 있는 물체는 종종 더 편심한 경로를 가지고 있습니다.',
      'Neptune a capturé les corps glacés en résonances au fur et à mesure de sa migration. Trois orbites de Neptune par deux de Pluton restreignent la géométrie de la rencontre. Les objets dispersés ont souvent des chemins plus excentriques.',
      'Neptuno capturó cuerpos helados en resonancias a medida que emigraba. Tres órbitas de Neptuno por dos de Plutón restringen la geometría del encuentro. Los objetos dispersos a menudo tienen caminos más excéntricos.',
      'Neptun nahm eisige Körper in Resonanzen ein, als sie wanderten. Drei Neptun-Orbits pro zwei von Pluto schränken die Begegnungsgeometrie ein. Verstreute Objekte haben oft exzentrischere Wege.',
    ],
  'Multiply 165 years by 1.5 to predict 247.5 years. Sunlight at 40 AU drops to 1/1600 of the flux at Earth.':
    [
      '247.5 年を予測するには、165 年に 1.5 年を掛けます。 40 au での日光は、地球のフラックスの 1/1600 に低下します。',
      '165년을 1.5를 곱하여 247.5년을 예측합니다. 40AU의 햇빛은 지구에서 플럭스의 1/1600까지 떨어집니다.',
      'Multipliez 165 ans par 1,5 pour prédire 247,5 ans. La lumière du soleil à 40 AU tombe à 1/1600 du flux à la Terre.',
      'Multiplique 165 años por 1,5 para predecir 247,5 años. La luz solar a 40 AU cae a 1/1600 del flujo en la Tierra.',
      'Multiplizieren Sie 165 Jahre mit 1,5, um 247,5 Jahre vorherzusagen. Sonnenlicht bei 40 Au fällt auf 1/1600 des Flusses auf der Erde.',
    ],
  'Why do long-period comets arrive from many directions?': [
    '長周期彗星がさまざまな方向からやって来るのはなぜ？',
    '장주기 혜성은 왜 여러 방향에서 찾아올까?',
    'Pourquoi les comètes à longue période viennent-elles de toutes les directions ?',
    '¿Por qué llegan de tantas direcciones los cometas de período largo?',
    'Warum kommen langperiodische Kometen aus so vielen Richtungen?',
  ],
  'A roughly spherical reservoir is inferred. Giant planets scattered icy bodies outward. Galactic tides and passing stars can lower perihelia and return a few.':
    [
      'ほぼ球形の貯水池が推測されます。 巨大な惑星が外に散らばった氷の体。 銀河の潮と通過する星は、近皮を下げていくつかを戻すことができます。',
      '대략 구형 저수지가 추론됩니다. 거대한 행성이 얼음 몸체를 바깥쪽으로 흩어져 있습니다. 은하의 조수와 지나가는 별은 주변 기류를 낮추고 몇 개를 되돌릴 수 있습니다.',
      "Un réservoir à peu près sphérique est déduit. Planètes géantes dispersées de corps glacés vers l'extérieur. Les marées galactiques et les étoiles qui passent peuvent abaisser le périhélie et en renvoyer quelques-unes.",
      'Se infiere un reservorio aproximadamente esférico. Los planetas gigantes esparcieron cuerpos helados hacia afuera. Las mareas galácticas y las estrellas que pasan pueden bajar la perihelia y devolver algunas.',
      'Ein grob sphärisches Reservoir wird abgeleitet. Riesige Planeten verstreuten eisige Körper nach außen. Galaktische Gezeiten und vorübergehende Sterne können Perihelia senken und einige zurückgeben.',
    ],
  'At 10,000 AU the period is a million years. Many short-period comets instead trace back to the scattered disk.':
    [
      '10,000 au の期間は 100 万年です。 代わりに、多くの短期間の彗星は、散在する円盤にまでさかのぼります。',
      '10,000 AU에서 그 기간은 백만 년입니다. 많은 단기 혜성이 대신 흩어져 있는 디스크로 역추적합니다.',
      "À 10 000 UA, la période est d'un million d'années. De nombreuses comètes à courte période remontent plutôt au disque dispersé.",
      'A las 10.000 AU, el período es de un millón de años. Muchos cometas de período corto se remontan al disco disperso.',
      'Bei 10.000 AE beträgt der Zeitraum eine Million Jahre. Viele kurzzeitige Kometen gehen stattdessen auf die verstreute Scheibe zurück.',
    ],
  'How soon does solar activity reach Earth?': [
    '太陽活動はどのくらいで地球に届きますか?',
    '태양 활동은 얼마나 빨리 지구에 도달합니까?',
    "Dans combien de temps l'activité solaire atteint-elle la Terre ?",
    '¿Qué tan pronto llega la actividad solar a la Tierra?',
    'Wie schnell erreicht die Sonnenaktivität die Erde?',
  ],
  'Expanding coronal plasma carries magnetic fields. Reconnection transfers energy into the magnetosphere. Precipitating particles excite oxygen and nitrogen.':
    [
      '冠状プラズマの拡大は磁場を運ぶ。 再接続はエネルギーを磁気圏に伝達します。 沈殿する粒子は、酸素と窒素を励起します。',
      '관상 플라즈마 확장은 자기장을 전달합니다. 재연결은 에너지를 자기권으로 전달합니다. 침전되는 입자는 산소와 질소를 자극합니다.',
      "L'expansion du plasma coronal porte des champs magnétiques. La reconnexion transfère l'énergie dans la magnétosphère. Les particules précipitantes excitent l'oxygène et l'azote.",
      'El plasma coronal en expansión transporta campos magnéticos. La reconexión transfiere energía a la magnetosfera. Las partículas precipitantes excitan oxígeno y nitrógeno.',
      'Das expandierende koronale Plasma trägt Magnetfelder. Die Wiederverbindung überträgt Energie in die Magnetosphäre. Ausscheidende Partikel regen Sauerstoff und Stickstoff an.',
    ],
  'At 400 km/s one AU takes 4.3 days. Flare light arrives in about eight minutes. Ejections vary in speed, limiting this estimate.':
    [
      '400 km/s で、1 AU で 4.3 日かかります。 フレア ライトは約 8 分で到着します。 射出の速度はさまざまであるため、この見積もりが制限されます。',
      '400km/s에서 1AU는 4.3일이 걸립니다. 약 8분 안에 플레어 라이트가 도착합니다. 배출 속도는 다양하므로 이 추정치를 제한합니다.',
      'À 400 km/s, une AU prend 4,3 jours. Flare Light arrive en huit minutes environ. Les éjections varient en vitesse, limitant cette estimation.',
      'A los 400 km/s, una AU tarda 4,3 días. La luz de bengala llega en unos ocho minutos. Las eyecciones varían en velocidad, limitando esta estimación.',
      'Bei 400 km/s dauert eine AU 4,3 Tage. Flare Light kommt in etwa acht Minuten an. Die Auswürfe variieren in der Geschwindigkeit und begrenzen diese Schätzung.',
    ],
  'Why is a telescope a time machine?': [
    'なぜ望遠鏡はタイムマシンなのですか?',
    '망원경이 왜 타임머신인가?',
    'Pourquoi un télescope est-il une machine à voyager dans le temps ?',
    '¿Por qué un telescopio es una máquina del tiempo?',
    'Warum ist ein Teleskop eine Zeitmaschine?',
  ],
  'Vacuum light speed is exact. The Moon at 384,400 km appears 1.28 seconds in the past. A light-year measures distance travelled in one Julian year.':
    [
      '真空光の速度は正確です。 384,400 km の月は、過去に 1.28 秒表示されます。 光年は、ユリウス 1 年の移動距離です。',
      '진공 광속은 정확합니다. 384,400km의 달은 과거에 1.28초 동안 나타납니다. 1년에 1년 동안의 거리를 측정한 광년.',
      "La vitesse d'éclairage du vide est exacte. La lune à 384 400 km apparaît 1,28 seconde dans le passé. Une année-lumière mesure la distance parcourue au cours d'une année julienne.",
      'La velocidad de la luz de vacío es exacta. La luna a 384.400 km aparece 1.28 segundos en el pasado. Un año luz mide la distancia recorrida en un año juliano.',
      'Die Vakuum-Lichtgeschwindigkeit ist genau. Der Mond bei 384.400 km erscheint in der Vergangenheit 1,28 Sekunden. Ein Lichtjahr misst die zurückgelegte Strecke in einem julianischen Jahr.',
    ],
  'For a 2.56 s laser round trip multiply by c and halve. Cosmological expansion prevents this simple conversion for present galaxy distances.':
    [
      '2.56 秒のレーザー ラウンド トリップの場合、C を掛けて半分にします。 宇宙論的拡大により、現在の銀河距離のこの単純な変換が妨げられます。',
      '2.56초의 레이저 왕복을 위해 C와 절반을 곱합니다. 우주론적 팽창은 현재의 은하계 거리에 대한 이러한 간단한 변환을 방지합니다.',
      "Pour un aller-retour laser de 2,56 s, multipliez par C et par moitié. L'expansion cosmologique empêche cette simple conversion pour les distances actuelles de la galaxie.",
      'Para un viaje de ida y vuelta láser de 2,56 s, multiplique por C y por la mitad. La expansión cosmológica impide esta simple conversión para las distancias de galaxias actuales.',
      'Für eine 2,56 s Laser-Rundfahrt multiplizieren Sie mit C und halbieren Sie. Die kosmologische Ausdehnung verhindert diese einfache Umwandlung der gegenwärtigen Galaxienentfernungen.',
    ],
  'Will the Sun explode?': [
    '太陽は爆発しますか？',
    '태양이 폭발할까?',
    'Le soleil va-t-il exploser ?',
    '¿Estallará el sol?',
    'Wird die Sonne explodieren?',
  ],
  'Core collapse typically requires about eight solar masses initially. Winds and composition shift the threshold. Neutrino heating can revive a shock after collapse.':
    [
      'コアの崩壊には、通常、最初は約 8 つの太陽質量が必要です。 風と組成によってしきい値が変化します。 ニュートリノ加熱は、崩壊後にショックを復活させることができます。',
      '코어 붕괴에는 일반적으로 초기에 약 8개의 태양 질량이 필요합니다. 바람과 구성이 임계값을 이동합니다. 뉴트리노 가열은 붕괴 후 충격을 부활시킬 수 있습니다.',
      "L'effondrement du noyau nécessite généralement environ huit masses solaires initialement. Les vents et la composition déplacent le seuil. Le chauffage Neutrino peut raviver un choc après l'effondrement.",
      'El colapso del núcleo generalmente requiere unas ocho masas solares inicialmente. Los vientos y la composición cambian el umbral. El calentamiento de neutrinos puede revivir un choque tras el colapso.',
      'Der Zusammenbruch des Kerns erfordert in der Regel zunächst etwa acht Sonnenmassen. Winde und Komposition verschieben die Schwelle. Die Neutrino-Heizung kann nach dem Zusammenbruch einen Schock wiederbeleben.',
    ],
  'The Sun will leave a white dwarf. A binary carbon-oxygen dwarf may undergo a Type Ia runaway. Hydrogen and silicon features aid classification.':
    [
      '太陽は白色矮星を残します。 二元炭素酸素ドワーフは、タイプ IA 暴走することがあります。 水素とシリコンの特徴は、援助分類です。',
      '태양은 백색 왜성을 떠날 것입니다. 이원 탄소-산소 왜소는 유형 IA 폭주를 겪을 수 있습니다. 수소 및 실리콘은 AID 분류를 지원합니다.',
      "Le soleil laissera une naine blanche. Un nain carbone-oxygène binaire peut subir un emballement de type IA. L'hydrogène et les caractéristiques du silicium facilitent la classification.",
      'El sol dejará una enana blanca. Un enano binario de carbono-oxígeno puede sufrir una fuga de tipo Ia. Las características de hidrógeno y silicio ayudan a la clasificación.',
      'Die Sonne wird einen weißen Zwerg hinterlassen. Ein binärer Kohlenstoff-Sauerstoff-Zwerg kann einem Typ-Ia-Runaway durchlaufen. Wasserstoff- und Siliziummerkmale unterstützen die Klassifizierung.',
    ],
  'How much starlight can Earth hide?': [
    '地球が太陽の前を横切ると光はどれほど弱くなる？',
    '지구가 태양 앞을 지날 때 별빛을 얼마나 가릴까?',
    'Quelle fraction de la lumière du Soleil la Terre peut-elle masquer ?',
    '¿Qué fracción de la luz solar puede tapar la Tierra?',
    'Wie viel Sonnenlicht kann die Erde verdecken?',
  ],
  'Near the orbital plane, the depth approximates squared radius ratio if limb darkening is ignored. Repetition gives period. Blended binaries can mimic this signal.':
    [
      '軌道面の近くでは、四肢の黒ずみを無視すると、深さは半径比に近似します。 繰り返すとピリオドが与えられます。 ブレンドされたバイナリは、この信号を模倣できます。',
      '궤도면 근처에서 사지가 어두워지는 것을 무시하는 경우 깊이는 제곱 반경 비율에 가깝습니다. 반복은 기간을 제공합니다. 혼합 바이너리는 이 신호를 모방할 수 있습니다.',
      "Près du plan orbital, la profondeur se rapproche du rapport de rayon au carré si l'assombrissement des membres est ignoré. La répétition donne la période. Les binaires mélangés peuvent imiter ce signal.",
      'Cerca del plano orbital, la profundidad se aproxima a la relación de radio al cuadrado si se ignora el oscurecimiento de las extremidades. La repetición da período. Los binarios combinados pueden imitar esta señal.',
      'In der Nähe der Orbitalebene entspricht die Tiefe ungefähr dem Quadratradius-Verhältnis, wenn die Gliedmaßen verdunkelt wird. Wiederholung gibt Periode. Gemischte Binärdateien können dieses Signal nachahmen.',
    ],
  'Square 0.00916 to get 84 parts per million. Halving stellar radius quadruples the depth.': [
    '0.00916 の正方形で 84 ppm を取得します。 星の半径を半分にすると、深さが 4 倍になります。',
    'Square 0.00916으로 백만분의 84를 얻습니다. 항성 반경을 반으로 줄이면 깊이가 4배입니다.',
    'Carré 0,00916 pour obtenir 84 parties par million. Réduction du rayon stellaire de moitié quadruple la profondeur.',
    'cuadrado 0.00916 para obtener 84 partes por millón. El radio estelar de la mitad cuadruplica la profundidad.',
    'Quadrat 0,00916, um 84 Teile pro Million zu bekommen. Die Halbierung von Sternradius vervierfacht die Tiefe.',
  ],
  'Why watch Mars all night near opposition?': [
    '衝の前後に火星を一晩中観察できるのはなぜ？',
    '충 무렵에는 왜 화성을 밤새 볼 수 있을까?',
    'Pourquoi voit-on Mars toute la nuit près de l’opposition ?',
    '¿Por qué se ve Marte toda la noche cuando está en oposición?',
    'Warum ist Mars zur Opposition die ganze Nacht zu sehen?',
  ],
  'The planet lies opposite the Sun in ecliptic longitude. It rises near sunset and appears to reverse against the stars as Earth overtakes it.':
    [
      '衝では惑星と太陽の黄経が180度離れ、日没ごろに惑星が昇ります。地球が内側から追い越すとき、惑星は恒星を背景に一時的に逆行して見えます。',
      '충일 때 행성과 태양의 황경 차이는 180도이고 행성은 해 질 무렵 떠오릅니다. 지구가 안쪽에서 추월할 때 행성은 배경 별에 대해 잠시 역행해 보입니다.',
      "La planète se trouve en face du Soleil dans la longitude écliptique. Il s'élève près du coucher de soleil et semble s'inverser contre les étoiles au fur et à mesure que la Terre la dépasse.",
      'El planeta se encuentra frente al Sol en longitud eclíptica. Se eleva cerca de la puesta del sol y parece revertirse contra las estrellas a medida que la tierra lo alcanza.',
      'Der Planet liegt gegenüber der Sonne in ekliptischer Länge. Es erhebt sich in der Nähe des Sonnenuntergangs und scheint sich gegen die Sterne umzukehren, während die Erde es überholt.',
    ],
  'Subtract reciprocal periods for 365.26 and 687 days and invert to get 780 days. Closest approach can differ from opposition.':
    [
      '365.26日と687日の逆数の差を求め、さらに逆数を取ると約780日です。最接近の日が衝の日と一致するとは限りません。',
      '365.26일과 687일의 역수를 각각 구해 차를 낸 뒤 다시 역수를 취하면 약 780일입니다. 최근접일이 충과 항상 일치하지는 않습니다.',
      "Soustrayez les périodes réciproques pendant 365,26 et 687 jours et inversez pour obtenir 780 jours. L'approche la plus étroite peut différer de l'opposition.",
      'Reste los períodos recíprocos por 365,26 y 687 días e invierta para obtener 780 días. El enfoque más cercano puede diferir de la oposición.',
      'Subtrahieren Sie gegenseitige Zeiträume für 365,26 und 687 Tage und invertieren Sie, um 780 Tage zu erhalten. Der engste Ansatz kann von der Opposition abweichen.',
    ],
  'Why does a bright ring remain?': [
    'なぜ明るいリングが残るのですか？',
    '밝은 고리가 남아 있는 이유는 무엇입니까?',
    'Pourquoi un anneau lumineux reste-t-il ?',
    '¿Por qué queda un anillo brillante?',
    'Warum bleibt ein heller Ring?',
  ],
  'At new moon near a node the shadow may cross Earth. When the umbra falls short, observers in the antumbra see an annulus. The penumbra gives a partial eclipse.':
    [
      '新月が軌道の交点に近いと月の影が地球を横切ります。本影が地表に届かないとき、擬本影では金環日食、半影では部分日食になります。',
      '삭 무렵 달이 궤도의 교점 근처에 오면 달 그림자가 지구를 지날 수 있습니다. 본그림자가 지표에 닿지 않으면 그 연장선에서는 금환일식이, 반그림자에서는 부분일식이 보입니다.',
      "À la nouvelle lune près d'un nœud, l'ombre peut traverser la Terre. Lorsque l'Umbra échoue, les observateurs de l'antumbra voient un annulaire. La pénombre donne une éclipse partielle.",
      'En Luna Nueva cerca de un nodo, la sombra puede cruzar la Tierra. Cuando la umbra se queda corta, los observadores en la antumbra ven un anillo. La penumbra da un eclipse parcial.',
      'Bei Neumond in der Nähe eines Knotens kann der Schatten die Erde überqueren. Wenn die Umbra zu kurz wird, sehen Beobachter in der Antumbra einen Ring. Die Halbschale gibt eine partielle Sonnenfinsternis.',
    ],
  'Divide diameter by distance and multiply by 57.3 for degrees. Model overlap with coins. Never look directly at the Sun through unfiltered optics.':
    [
      '直径を距離で除算し、57.3 倍にします。 モデルとコインの重複。 フィルタリングされていない光学系を通して太陽を直接見ないでください。',
      '지름을 거리로 나누고 도에 대해 57.3을 곱합니다. 동전과 모델이 겹칩니다. 필터링되지 않은 광학을 통해 태양을 직접 보지 마십시오.',
      'Divisez le diamètre par la distance et multipliez par 57,3 pour les degrés. Le chevauchement des modèles avec des pièces Ne regardez jamais directement le soleil grâce à des optiques non filtrées.',
      'Divida el diámetro por distancia y multiplique por 57,3 para grados. Modelo de superposición con monedas. Nunca mires directamente al sol a través de la óptica sin filtrar.',
      'Teilen Sie den Durchmesser durch den Abstand und multiplizieren Sie ihn mit 57,3 für Grad. Modellüberlappung mit Münzen. Schauen Sie niemals direkt in die Sonne durch ungefilterte Optik.',
    ],
  'Why do most full moons miss the shadow?': [
    '満月のたびに月食にならないのはなぜ？',
    '보름달이 뜰 때마다 월식이 일어나지 않는 이유는?',
    'Pourquoi n’y a-t-il pas d’éclipse à chaque pleine lune ?',
    '¿Por qué no hay un eclipse en cada luna llena?',
    'Warum gibt es nicht bei jedem Vollmond eine Mondfinsternis?',
  ],
  'The orbit tilts five degrees. Full moon must be near a node. Refracted sunlight reaches the umbra after short wavelengths scatter away.':
    [
      '軌道は 5 度傾きます。 満月は結節の近くになければなりません。 短波長が散乱した後、屈折した太陽光がアンブラに到達します。',
      '궤도는 5도 기울어집니다. 보름달은 노드 근처에 있어야 합니다. 굴절된 햇빛은 짧은 파장이 산란된 후 움브라에 도달합니다.',
      "L'orbite s'incline de cinq degrés. La pleine lune doit être près d'un nœud. La lumière du soleil réfractée atteint l'ombre après que de courtes longueurs d'onde se dispersent.",
      'La órbita se inclina cinco grados. La luna llena debe estar cerca de un nodo. La luz solar refractada llega a la umbra después de que las longitudes de onda cortas se dispersan.',
      'Die Umlaufbahn kippt fünf Grad. Vollmond muss in der Nähe eines Knotens sein. Refraktiertes Sonnenlicht erreicht die Umbra, nachdem kurze Wellenlängen weggestreut sind.',
    ],
  'Penumbral shading is subtle. Partial phases show a curved edge. Compare fixed exposures to avoid automatic gain during totality.':
    [
      '半影の陰影は微妙です。 部分位相は湾曲したエッジを示します。 固定露出を比較して、全体での自動ゲインを回避します。',
      '음영의 음영은 미묘합니다. 부분 위상은 곡선 모서리를 보여줍니다. 전체 기간 동안 자동 이득을 피하기 위해 고정 노출을 비교하십시오.',
      "L'ombrage pénombre est subtil. Les phases partielles présentent un bord incurvé. Comparez les expositions fixes pour éviter le gain automatique pendant la totalité.",
      'El sombreado penumbral es sutil. Las fases parciales muestran un borde curvo. Compare las exposiciones fijas para evitar la ganancia automática durante la totalidad.',
      'Penumbral Shading ist subtil. Teilphasen zeigen eine gekrümmte Kante. Vergleichen Sie feste Belichtungen, um eine automatische Verstärkung während der Gesamtheit zu vermeiden.',
    ],
  'If light cannot escape, where does the luminous ring come from? Follow the light back to its source.': [
    '光が逃げられない場合、発光リングはどこから来るのでしょうか? ライトをたどって、その光源に戻ります。',
    '빛이 빠져나갈 수 없다면 발광 고리는 어디에서 오는가? 빛을 따라 그 근원으로 돌아갑니다.',
    "Si la lumière ne peut pas s'échapper, d'où vient l'anneau lumineux ? Suivez la lumière jusqu'à sa source.",
    'Si la luz no puede escapar, ¿de dónde viene el anillo luminoso? Siga la luz de regreso a su fuente.',
    'Wenn Licht nicht entweichen kann, woher kommt der leuchtende Ring? Folgen Sie dem Licht zurück zu seiner Quelle.',
  ],
  'Gas with angular momentum settles into an accretion disk. Magnetic fields and turbulence redistribute angular momentum, allowing gas to move inward. Gravitational energy heats the gas and it radiates outside the horizon.':
    [
      '角運動量のあるガスは、降着円盤に沈降します。 磁場と乱流は角運動量を再分配し、ガスが内側に移動します。 重力エネルギーがガスを加熱し、地平線外で放射します。',
      '각운동량이 있는 가스는 강착 디스크에 정착합니다. 자기장과 난류는 각운동량을 재분배하여 가스가 안쪽으로 이동할 수 있도록 합니다. 중력 에너지는 가스를 가열하고 지평선 밖으로 발산합니다.',
      "Le gaz avec un moment cinétique s'installe dans un disque d'accrétion. Les champs magnétiques et la turbulence redistribuent le moment cinétique, permettant au gaz de se déplacer vers l'intérieur. L'énergie gravitationnelle chauffe le gaz et rayonne en dehors de l'horizon.",
      'El gas con momento angular se asienta en un disco de acreción. Los campos magnéticos y la turbulencia redistribuyen el momento angular, lo que permite que el gas se mueva hacia adentro. La energía gravitacional calienta el gas y se irradia fuera del horizonte.',
      'Gas mit Drehimpuls setzt sich in einer Akkretionsscheibe ab. Magnetfelder und Turbulenzen verteilen den Drehimpuls um und lassen das Gas nach innen laufen. Gravitationsenergie erwärmt das Gas und es strahlt außerhalb des Horizonts.',
    ],
  'Gravity bends light from the far side of the disk into view. The shadow is typically larger than the projected event horizon, the one-way causal boundary. The Event Horizon Telescope combines radio observatories across Earth to reconstruct millimeter-wave images.':
    [
      '重力は、ディスクの向こう側から光を曲げて表示します。 通常、影は、一方向の因果境界である投影された事象の地平面よりも大きくなります。 Event Horizon Telescope は、地球全体の電波観測所を組み合わせて、ミリ波の画像を再構築します。',
      '중력은 디스크의 반대쪽에서 빛을 구부립니다. 그림자는 일반적으로 단방향 인과 경계인 투영된 사건의 지평선보다 큽니다. Event Horizon Telescope는 지구를 가로지르는 무선 관측소를 결합하여 밀리미터파 이미지를 재구성합니다.',
      "La gravité courbe la lumière de l'autre côté du disque en vue. L'ombre est généralement plus grande que l'horizon des événements projeté, la limite causale à sens unique. Le télescope Event Horizon combine des observatoires radio à travers la Terre pour reconstruire des images à ondes millimétriques.",
      'La gravedad dobla la luz desde el lado más alejado del disco. La sombra es típicamente más grande que el horizonte de eventos proyectado, el límite causal unidireccional. El telescopio Event Horizon combina los observatorios de radio a través de la Tierra para reconstruir imágenes de ondas milimétricas.',
      'Die Schwerkraft biegt das Licht von der anderen Seite der Scheibe in Sicht. Der Schatten ist typischerweise größer als der projizierte Ereignishorizont, die einseitige kausale Grenze. Das Event Horizon Teleskop kombiniert Funk-Observatorien auf der Erde, um Millimeterwellen-Bilder zu rekonstruieren.',
    ],
  'No. With little luminous material nearby it can be very dark. Companion orbits and gravitational lensing can also betray its presence.':
    [
      'いいえ。近くに光る材料がほとんどないため、非常に暗くなることがあります。 コンパニオン オービットと重力レンズもその存在を裏切ることができます。',
      '아니요. 근처에 약간의 발광 재료가 있으면 매우 어두울 수 있습니다. 동반자 궤도와 중력 렌즈도 그 존재를 배반할 수 있습니다.',
      'Non. Avec peu de matériaux lumineux à proximité, il peut être très sombre. Les orbites de compagnon et la lentille gravitationnelle peuvent également trahir sa présence.',
      'No. Con poco material luminoso cerca puede estar muy oscuro. Las órbitas complementarias y las lentes gravitacionales también pueden traicionar su presencia.',
      'Nein. Mit wenig leuchtendem Material in der Nähe kann es sehr dunkel sein. Begleitumlaufbahnen und Gravitationslinsen können auch ihre Anwesenheit verraten.',
    ],
  'If the same stars always made up an arm, faster motion on inner orbits would quickly wind it tight.': [
    '同じ星が常に腕を構成している場合、内側の軌道上でのより速い動きはすぐにそれをきつく巻きます。',
    '같은 별이 항상 팔을 구성했다면 내부 궤도에서 더 빠른 움직임이 빠르게 감겨질 것입니다.',
    "Si les mêmes étoiles constituaient toujours un bras, un mouvement plus rapide sur les orbites intérieures l'enroulerait rapidement.",
    'Si las mismas estrellas siempre formaban un brazo, un movimiento más rápido en las órbitas internas lo enrollaría rápidamente.',
    'Wenn die gleichen Sterne immer einen Arm ausmachen, würde eine schnellere Bewegung auf den inneren Umlaufbahnen ihn schnell festziehen.',
  ],
  'Think of a stadium wave. The pattern moves while each spectator stands up and sits down in place. Some arms behave like moving regions of higher density through which gas and stars can pass.':
    [
      'スタジアムの波を考えてみてください。 各観客が立ち上がって所定の位置に座っている間、パターンは動きます。 一部のアームは、ガスや星が通過できる高密度の移動領域のように動作します。',
      '경기장 파도를 생각하십시오. 각 관중이 일어서서 제자리에 앉는 동안 패턴이 움직입니다. 일부 팔은 가스와 별이 통과할 수 있는 더 높은 밀도의 움직이는 영역처럼 행동합니다.',
      "Pensez à une vague de stade. Le motif se déplace tandis que chaque spectateur se lève et s'assoit sur place. Certains bras se comportent comme des régions en mouvement de densité plus élevée à travers lesquelles le gaz et les étoiles peuvent passer.",
      'Piensa en una ola de un estadio. El patrón se mueve mientras cada espectador se levanta y se sienta en su lugar. Algunos brazos se comportan como regiones en movimiento de mayor densidad a través de las cuales pueden pasar el gas y las estrellas.',
      'Denken Sie an eine Stadionwelle. Das Muster bewegt sich, während jeder Zuschauer aufsteht und sich an Ort und Stelle setzt. Einige Arme verhalten sich wie sich bewegende Bereiche höherer Dichte, durch die Gas und Sterne passieren können.',
    ],
  'Compressed gas can form stars. Short-lived blue stars mark these arms. Some spirals have transient recurring arms, while others respond to a companion’s tides. Several mechanisms may work together.':
    [
      '圧縮ガスは星を形成できます。 短命の青い星がこれらの腕を示しています。 一部のスパイラルには一時的な繰り返しの腕があり、他のスパイラルは仲間の潮流に反応します。 いくつかのメカニズムが連携する場合があります。',
      '압축 가스는 별을 형성할 수 있습니다. 수명이 짧은 푸른 별이 이 팔을 표시합니다. 일부 나선에는 일시적인 반복 팔이 있는 반면 다른 나선은 동반자의 조수에 반응합니다. 여러 메커니즘이 함께 작동할 수 있습니다.',
      "Le gaz comprimé peut former des étoiles. Les étoiles bleues de courte durée marquent ces bras. Certaines spirales ont des bras récurrents transitoires, tandis que d'autres répondent aux marées d'un compagnon. Plusieurs mécanismes peuvent fonctionner ensemble.",
      'El gas comprimido puede formar estrellas. Las estrellas azules de corta duración marcan estos brazos. Algunas espirales tienen brazos recurrentes transitorios, mientras que otras responden a las mareas de un compañero. Varios mecanismos pueden trabajar juntos.',
      'Druckgas kann Sterne bilden. Kurzlebige blaue Sterne markieren diese Arme. Einige Spiralen haben vorübergehend wiederkehrende Arme, während andere auf die Gezeiten eines Begleiters reagieren. Verschiedene Mechanismen können zusammenarbeiten.',
    ],
  'We live near the Orion Spur about 26,000 light-years from the center. From inside a dusty disk, mapping the whole galaxy is difficult.':
    [
      '私たちは、中心から約 26,000 光年の距離にあるオリオン スパーの近くに住んでいます。 ほこりの多い円盤の中から、銀河全体をマッピングすることは困難です。',
      '우리는 중심에서 약 26,000광년 떨어진 오리온 스퍼 근처에 살고 있습니다. 먼지가 많은 디스크 내부에서 전체 은하를 매핑하는 것은 어렵습니다.',
      "Nous vivons près de l'Orion Spur à environ 26 000 années-lumière du centre. À l'intérieur d'un disque poussiéreux, il est difficile de cartographier toute la galaxie.",
      'Vivimos cerca del espolón de Orión a unos 26.000 años luz del centro. Desde el interior de un disco polvoriento, es difícil mapear toda la galaxia.',
      'Wir leben in der Nähe des Orion Sporn etwa 26.000 Lichtjahre vom Zentrum entfernt. Aus einer staubigen Scheibe heraus ist es schwierig, die gesamte Galaxie zu kartieren.',
    ],
  'From a cold cloud to a shining star and back to interstellar gas, mass shapes many turns of the journey.':
    [
      '冷たい雲から輝く星、星間ガスに戻ると、質量は旅の多くのターンを形作ります。',
      '차가운 구름에서 빛나는 별, 그리고 성간 가스로 돌아가는 덩어리는 여행의 많은 회전을 형성합니다.',
      "D'un nuage froid à une étoile brillante et du gaz interstellaire, la masse façonne de nombreux virages du voyage.",
      'Desde una nube fría hasta una estrella brillante y de regreso al gas interestelar, la masa da forma a muchos giros del viaje.',
      'Von einer kalten Wolke über einen leuchtenden Stern bis hin zu interstellarem Gas formt die Masse viele Wendungen der Reise.',
    ],
  'Where gravity overcomes support, gas collapses and heats up. Sustained fusion of hydrogen into helium marks the main sequence. An outward pressure gradient balances inward gravity.':
    [
      '重力が支持を打ち負かす場所では、ガスが崩壊して熱くなります。 水素のヘリウムへの持続的な融合は、主なシーケンスを示しています。 外向きの圧力勾配は、内向きの重力のバランスをとります。',
      '중력이 지지를 극복하는 곳에서 가스가 붕괴되고 가열됩니다. 헬륨으로의 수소의 지속적인 융합은 주계열을 표시합니다. 외부 압력 구배는 내부 중력의 균형을 유지합니다.',
      "Là où la gravité surmonte le soutien, le gaz s'effondre et se réchauffe. La fusion soutenue de l'hydrogène en hélium marque la séquence principale. Un gradient de pression vers l'extérieur s'équilibre vers l'intérieur de la gravité.",
      'Donde la gravedad supera el soporte, el gas se derrumba y se calienta. La fusión sostenida de hidrógeno en helio marca la secuencia principal. Un gradiente de presión exterior equilibra la gravedad hacia adentro.',
      'Wo die Schwerkraft die Unterstützung überwindet, bricht Gas zusammen und erwärmt sich. Eine anhaltende Fusion von Wasserstoff in Helium markiert die Hauptsequenz. Ein nach außen gerichteter Druckgradient gleicht die Schwerkraft aus.',
    ],
  'Sun-like stars become red giants and shed their outer layers, leaving white dwarfs. More massive stars fuse heavier elements and may leave neutron stars or black holes after core collapse. Mass transfer in binaries changes these outcomes.':
    [
      '太陽のような星が赤色巨星になり、外層が抜けて白色の矮星が残ります。 より巨大な星はより重い要素を融合させ、コア崩壊後に中性子星またはブラック ホールを残す可能性があります。 バイナリでの大量転送は、これらの結果を変えます。',
      '태양과 같은 별은 적색 거성이 되어 외부 층을 벗겨 백색 왜성을 남깁니다. 더 무거운 별은 더 무거운 요소를 융합하고 코어 붕괴 후 중성자별이나 블랙홀을 남길 수 있습니다. 바이너리의 대량 전달은 이러한 결과를 변경합니다.',
      'Les étoiles semblables au soleil deviennent des géantes rouges et perdent leurs couches externes, laissant des naines blanches. Des étoiles plus massives fusionnent des éléments plus lourds et peuvent laisser des étoiles à neutrons ou des trous noirs après un effondrement du noyau. Le transfert de masse en binaires modifie ces résultats.',
      'Las estrellas parecidas al sol se convierten en gigantes rojas y se deshacen de sus capas exteriores, dejando enanas blancas. Las estrellas más masivas fusionan elementos más pesados y pueden dejar estrellas de neutrones o agujeros negros después del colapso del núcleo. La transferencia de masa en binarios cambia estos resultados.',
      'Sonnenartige Sterne werden zu roten Riesen und werfen ihre äußeren Schichten ab, wobei weiße Zwerge hinterlassen werden. Massivere Sterne verschmelzen schwerere Elemente und können nach dem Zusammenbruch des Kerns Neutronensterne oder schwarze Löcher hinterlassen. Der Massentransfer in Binärdateien verändert diese Ergebnisse.',
    ],
  'Usually the opposite. Massive stars grow much more luminous than their extra fuel can compensate for, so core hydrogen runs out sooner.':
    [
      '通常は反対です。 巨大な星は、余分な燃料が補うよりもはるかに発光性に成長するため、コア水素はより早く使い果たされます。',
      '일반적으로 반대입니다. 거대한 별은 여분의 연료가 보상할 수 있는 것보다 훨씬 더 빛을 발하므로 코어 수소가 더 빨리 소진됩니다.',
      "généralement le contraire. Les étoiles massives deviennent beaucoup plus lumineuses que ce que leur carburant supplémentaire peut compenser, de sorte que l'hydrogène de base s'épuise plus tôt.",
      'generalmente lo contrario. Las estrellas masivas se vuelven mucho más luminosas de lo que su combustible extra puede compensar, por lo que el hidrógeno central se agota antes.',
      'Normalerweise das Gegenteil. Massive Sterne werden viel leuchtender, als ihr zusätzlicher Kraftstoff kompensieren kann, sodass der Kernwasserstoff früher ausläuft.',
    ],
  'Spread starlight into a rainbow. Atoms leave characteristic patterns of lines that act like a ruler.': [
    'スターライトを虹に広げます。 原子は、定規のように機能する線の特徴的なパターンを残します。',
    '별빛을 무지개로 퍼뜨리십시오. 원자는 눈금자처럼 작용하는 선의 특징적인 패턴을 남깁니다.',
    'Spread starlight into a rainbow. Les atomes laissent des motifs caractéristiques de lignes qui agissent comme une règle.',
    'Extienda la luz de las estrellas en un arcoíris. Los átomos dejan patrones característicos de líneas que actúan como una regla.',
    'Verbreiten Sie Sternenlicht in einen Regenbogen. Atome hinterlassen charakteristische Muster von Linien, die wie ein Lineal wirken.',
  ],
  'As the universe expands, light stretches. Identifying a pattern of spectral lines shifted together toward longer wavelengths tells us the redshift.':
    [
      '宇宙が膨張すると、光が伸びます。 スペクトル線のパターンをより長い波長にシフトすることで識別すると、赤方偏移がわかります。',
      '우주가 팽창함에 따라 빛이 늘어납니다. 더 긴 파장을 향해 함께 이동한 스펙트럼 선의 패턴을 식별하면 적색편이를 알 수 있습니다.',
      "Au fur et à mesure que l'univers se développe, la lumière s'étire. L'identification d'un modèle de raies spectrales déplacées ensemble vers des longueurs d'onde plus longues nous indique le décalage vers le rouge.",
      'A medida que el universo se expande, la luz se extiende. La identificación de un patrón de líneas espectrales cambiadas juntas hacia longitudes de onda más largas nos dice el corrimiento al rojo.',
      'Wenn sich das Universum ausdehnt, dehnt sich das Licht aus. Das Identifizieren eines Musters von Spektrallinien, die sich zu längeren Wellenlängen verschoben haben, zeigt uns die Rotverschiebung.',
    ],
  'Redshift z = observed wavelength ÷ emitted wavelength − 1. Move the slider to push hydrogen’s Hα line beyond human sight. Webb’s infrared instruments are well suited to ancient starlight.':
    [
      '赤方偏移 z = 観測された波長 ÷ 放出される波長 − 1. スライダを動かして、水素の Hα 線を人間の視界から外します。 Webb の赤外線楽器は、古代のスターライトに適しています。',
      '적색편이 Z = 관측된 파장 ÷ 방출된 파장 - 1. 슬라이더를 움직여 수소의 Hα 선을 인간의 시야 너머로 밀어 넣습니다. Webb의 적외선 악기는 고대 별빛에 매우 적합합니다.',
      "Redshift z = Longueur d'onde observée ÷ Longueur d'onde émise − 1. Déplacez le curseur pour pousser la ligne Hα de l'hydrogène au-delà de la vue humaine. Les instruments infrarouges de Webb sont bien adaptés à l'ancienne lumière des étoiles.",
      'Redshift Z = Longitud de onda observada ÷ Longitud de onda emitida − 1. Mueva el control deslizante para empujar la línea Hα del hidrógeno más allá de la vista humana. Los instrumentos infrarrojos de Webb se adaptan bien a la antigua luz de las estrellas.',
      'Rotverschiebung Z = beobachtete Wellenlänge ÷ Emittierte Wellenlänge − 1. Bewegen Sie den Schieberegler, um die Hα-Linie des Wasserstoffs über das menschliche Gesicht hinaus zu bewegen. Die Infrarot-Instrumente von Webb eignen sich gut für das alte Sternenlicht.',
    ],
  'It measures a fractional wavelength change. Converting it to distance or lookback time requires a cosmological model. Local motion also affects redshift.':
    [
      '分数波長変化を測定します。 それを距離またはルックバック時間に変換するには、宇宙モデルが必要です。 ローカル モーションも赤方偏移に影響します。',
      '그것은 분수 파장 변화를 측정합니다. 거리 또는 룩백 시간으로 변환하려면 우주론적 모델이 필요합니다. 국소 운동은 적색편이에도 영향을 미칩니다.',
      "Il mesure un changement de longueur d'onde fractionnaire. Le convertir en distance ou en temps de retour nécessite un modèle cosmologique. Le mouvement local affecte également le décalage vers le rouge.",
      'Mide un cambio de longitud de onda fraccional. Convertirlo a distancia o tiempo de retroceso requiere un modelo cosmológico. El movimiento local también afecta el corrimiento al rojo.',
      'Es misst eine gebrochene Wellenlängenänderung. Um es in Distanz- oder Lookback-Zeit umzuwandeln, ist ein kosmologisches Modell erforderlich. Lokale Bewegung wirkt sich auch auf die Rotverschiebung aus.',
    ],
  'TRAPPIST-1 has seven Earth-sized planets about 40 light-years away. How can we measure something so small from so far away?':
    [
      'TrapPist-1 には、約 40 光年離れた地球サイズの惑星が 7 つあります。 遠く離れた場所から、どうしてこんなに小さなものを測定できるのでしょうか?',
      'Trappist-1은 약 40광년 떨어져 있는 7개의 지구 크기의 행성을 가지고 있습니다. 멀리서 그렇게 작은 것을 어떻게 측정할 수 있습니까?',
      "Trappist-1 a sept planètes de la taille d'une terre à environ 40 années-lumière. Comment pouvons-nous mesurer quelque chose d'aussi petit de si lointain ?",
      'Trappist-1 tiene siete planetas del tamaño de la Tierra a unos 40 años luz de distancia. ¿Cómo podemos medir algo tan pequeño desde tan lejos?',
      'Trappist-1 hat sieben erdgroße Planeten, die ungefähr 40 Lichtjahre entfernt sind. Wie können wir etwas so Kleines aus so weit weg messen?',
    ],
  'A planet passing in front of its star blocks some light. Repeated dips give the orbital period. The blocked fraction and the size of the star give an estimate of planetary radius.':
    [
      '星の前を通過する惑星は、光を遮る。 ディップを繰り返すと、軌道周期が得られます。 ブロックされた分数と星のサイズは、惑星の半径の推定値を示します。',
      '별 앞에서 지나가는 행성이 약간의 빛을 차단합니다. 반복되는 딥은 궤도 주기를 제공합니다. 차단된 분수와 별의 크기는 행성의 반경을 추정합니다.',
      "Une planète qui passe devant son étoile bloque la lumière. Les creux répétés donnent la période orbitale. La fraction bloquée et la taille de l'étoile donnent une estimation du rayon planétaire.",
      'Un planeta que pasa por delante de su estrella bloquea algo de luz. Las caídas repetidas dan el período orbital. La fracción bloqueada y el tamaño de la estrella dan una estimación del radio planetario.',
      'Ein Planet vor seinem Stern blockiert etwas Licht. Wiederholte Dips geben die Umlaufzeit an. Der blockierte Bruch und die Größe des Sterns geben eine Schätzung des Planetenradius.',
    ],
  'It describes where surface liquid water might persist with a suitable atmosphere. We also need to understand stellar activity and the planet’s atmosphere.':
    [
      '適切な雰囲気で表面の液体の水が持続する可能性がある場所を示しています。 また、恒星の活動と地球の大気についても理解する必要があります。',
      '표면 액체 물이 적절한 대기로 지속될 수 있는 위치를 설명합니다. 우리는 또한 항성 활동과 행성의 대기를 이해해야 합니다.',
      "Il décrit où l'eau liquide de surface peut persister dans une atmosphère appropriée. Nous devons également comprendre l'activité stellaire et l'atmosphère de la planète.",
      'Describe dónde puede persistir el agua líquida superficial con una atmósfera adecuada. También necesitamos entender la actividad estelar y la atmósfera del planeta.',
      'Es beschreibt, wo flüssiges Oberflächenwasser mit einer geeigneten Atmosphäre bestehen könnte. Wir müssen auch die Sternaktivität und die Atmosphäre des Planeten verstehen.',
    ],
  'Measure orbits far out in a galaxy. Count the visible stars and the numbers do not add up.': [
    '銀河のはるか外側の軌道を測定します。 目に見える星を数えても、数字は加算されません。',
    '은하에서 멀리 궤도를 측정합니다. 보이는 별을 세고 숫자는 합산하지 않습니다.',
    "Mesurez les orbites au loin dans une galaxie. Comptez les étoiles visibles et les nombres ne s'additionnent pas.",
    'Medir órbitas hacia afuera en una galaxia. Cuente las estrellas visibles y los números no se suman.',
    'Messen Sie die Umlaufbahnen weit draußen in einer Galaxie. Zählen Sie die sichtbaren Sterne und die Zahlen summieren sich nicht.',
  ],
  'Far from a concentrated mass, circular speeds should decline with distance. In many spiral galaxies the outer rotation curve stays nearly flat. Even after including observed gas, extra gravity is needed.':
    [
      '集中した質量から遠く離れた場所で、円形の速度は距離とともに低下するはずです。 多くの渦巻き銀河では、外側の回転曲線はほぼ平坦なままです。 観測ガスを入れた後でも、余分な重力が必要です。',
      '집중된 질량과는 거리가 멀고 원형 속도는 거리에 따라 감소해야 합니다. 많은 나선 은하에서 외부 회전 곡선은 거의 평평하게 유지됩니다. 관찰된 가스를 포함한 후에도 추가 중력이 필요합니다.',
      "Loin d'une masse concentrée, les vitesses circulaires devraient diminuer avec la distance. Dans de nombreux galaxies en spirale, la courbe de rotation externe reste presque plate. Même après avoir inclus le gaz observé, une gravité supplémentaire est nécessaire.",
      'Lejos de una masa concentrada, las velocidades circulares deben disminuir con la distancia. En muchas galaxias espirales, la curva de rotación exterior permanece casi plana. Incluso después de incluir el gas observado, se necesita una gravedad adicional.',
      'Weit entfernt von einer konzentrierten Masse sollten die Kreisgeschwindigkeiten mit der Entfernung abnehmen. In vielen Spiralgalaxien bleibt die äußere Rotationskurve nahezu flach. Auch nach Einbeziehung von beobachtetem Gas ist zusätzliche Schwerkraft erforderlich.',
    ],
  'Lensing gives independent evidence. Distortions of background galaxies reveal the projected mass in front. Standard cosmology invokes dark matter to explain extra gravity. Its particle identity remains unknown.':
    [
      'レンズ化は独立した証拠を提供します。 背景の銀河の歪みは、前方に投影された質量を明らかにします。 標準的な宇宙論は、暗黒物質を呼び出して、余分な重力を説明します。 その粒子のアイデンティティは不明のままです。',
      '렌즈는 독립적인 증거를 제공합니다. 배경 은하의 왜곡은 전면에 투영된 질량을 나타냅니다. 표준 우주론은 추가 중력을 설명하기 위해 암흑 물질을 호출합니다. 입자 ID는 알려지지 않았습니다.',
      'La lentille donne des preuves indépendantes. Les distorsions des galaxies de fond révèlent la masse projetée devant. La cosmologie standard invoque la matière noire pour expliquer la gravité supplémentaire. Son identité de particules reste inconnue.',
      'La lente da evidencia independiente. Las distorsiones de las galaxias de fondo revelan la masa proyectada en el frente. La cosmología estándar invoca la materia oscura para explicar la gravedad adicional. Su identidad de partículas sigue siendo desconocida.',
      'Lensing liefert unabhängige Beweise. Verzerrungen von Hintergrundgalaxien zeigen die projizierte Masse vor sich. Die Standardkosmologie ruft dunkle Materie auf, um die zusätzliche Schwerkraft zu erklären. Seine Partikelidentität bleibt unbekannt.',
    ],
  'Dark matter clusters gravitationally. Dark energy describes a component associated with accelerating cosmic expansion. Their roles are different.':
    [
      '暗黒物質は重力で集まります。 ダーク エネルギーは、宇宙膨張の加速に関連するコンポーネントを表します。 彼らの役割は異なります。',
      '암흑 물질 클러스터 중력. 암흑 에너지는 우주 팽창을 가속화하는 것과 관련된 구성 요소를 설명합니다. 그들의 역할은 다릅니다.',
      "grappes de matière noire gravitationnellement. L'énergie noire décrit une composante associée à l'accélération de l'expansion cosmique. Leurs rôles sont différents.",
      'La materia oscura se agrupa gravitacionalmente. La energía oscura describe un componente asociado con la expansión cósmica acelerada. Sus roles son diferentes.',
      'Dunkle Materie gravitiert. Dark Energy beschreibt eine Komponente, die mit der Beschleunigung der kosmischen Expansion verbunden ist. Ihre Rollen sind unterschiedlich.',
    ],
  'Follow the light back. The earliest light able to travel freely still reaches us from every direction.': [
    'ライトバックをたどります。 自由に移動できる最も初期の光は、今でもあらゆる方向から私たちに届きます。',
    '빛을 따라가십시오. 자유롭게 여행할 수 있는 가장 이른 빛은 여전히 모든 방향에서 우리에게 닿습니다.',
    'Suivez la lumière en arrière. La première lumière capable de voyager librement nous parvient toujours de toutes les directions.',
    'Siga la luz de vuelta. La luz más temprana capaz de viajar libremente todavía nos llega desde todas las direcciones.',
    'Folgen Sie dem Licht zurück. Das früheste Licht, das frei reisen kann, erreicht uns immer noch aus jeder Richtung.',
  ],
  'Free electrons scattered photons in the hot early universe. About 380,000 years after the Big Bang, stable neutral atoms formed. Light could finally travel long distances.':
    [
      '自由電子は、熱い初期の宇宙で散乱光子を散乱しました。 ビッグバンから約 380,000 年後、安定した中性原子が形成されました。 光はついに長距離を移動できるようになりました。',
      '자유 전자는 뜨거운 초기 우주에 광자를 흩어 놓았습니다. 빅뱅 이후 약 380,000년 후 안정적인 중성 원자가 형성되었습니다. 빛은 마침내 장거리를 이동할 수 있습니다.',
      "Les électrons gratuits ont diffusé des photons dans l'univers chaud des débuts. Environ 380 000 ans après le Big Bang, des atomes neutres stables se sont formés. La lumière pouvait enfin parcourir de longues distances.",
      'Los electrones libres dispersa fotones en el universo temprano caliente. Aproximadamente 380.000 años después del Big Bang, se formaron átomos neutros estables. La luz finalmente podría viajar largas distancias.',
      'Freie Elektronen streuen Photonen im heißen frühen Universum. Etwa 380.000 Jahre nach dem Urknall bildeten sich stabile neutrale Atome. Das Licht konnte endlich lange Strecken zurücklegen.',
    ],
  'In standard cosmology hot dense conditions filled space. Distant observers see their own surrounding surface of ancient light.':
    [
      '標準的な宇宙論では、高温の密な条件が満たされています。 遠くの観察者は、自分たちの周囲の古代の光の表面を目にします。',
      '표준 우주론에서 고밀도 조건 채워진 공간. 먼 관찰자들은 고대 빛의 주변 표면을 봅니다.',
      'Dans les conditions denses denses à chaud de la cosmologie standard. Les observateurs éloignés voient leur propre surface environnante de la lumière ancienne.',
      'en cosmología estándar Condiciones densas en caliente Espacio lleno. Los observadores distantes ven su propia superficie circundante de luz antigua.',
      'In der Standardkosmologie füllten sich heiße, dichte Bedingungen. Ferne Beobachter sehen ihre eigene umgebende Oberfläche des alten Lichts.',
    ],
  'In Hebe, seen 440 million years after the Big Bang, strong helium emission and no detected heavy elements strengthen the case for clusters of Population III stars. Individual stars remain unresolved and inferred masses depend on models.':
    [
      'ヘーベでは、ビッグバンから 4 億 4000 万年後に見られ、強力なヘリウム放出と検出された重元素は、人口 III の星のクラスターのケースを強化します。 個々の星は未解決のままであり、質量はモデルに依存します。',
      '빅뱅 이후 4억 4천만 년 후에 볼 수 있는 헤베에서는 헬륨 방출이 강하고 검출된 무거운 원소가 없는 개체군 III 별 클러스터의 경우를 강화합니다. 개별 별은 해결되지 않은 상태로 남아 있으며 추론된 질량은 모델에 따라 다릅니다.',
      "À Hebe, vu 440 millions d'années après le Big Bang, une forte émission d'hélium et aucun élément lourd détecté renforcent le cas des groupes d'étoiles de la population III. Les étoiles individuelles restent non résolues et les masses déduites dépendent de modèles.",
      'En Hebe, visto 440 millones de años después del Big Bang, la fuerte emisión de helio y los elementos pesados no detectados fortalecen el caso de los grupos de estrellas de la población III. Las estrellas individuales permanecen sin resolver y las masas inferidas dependen de modelos.',
      'In Hebe, die 440 Millionen Jahre nach dem Urknall gesehen wurde, verstärken starke Heliumemissionen und keine erkannten schweren Elemente den Fall für Cluster von Population III-Sternen. Einzelne Sterne bleiben ungelöst und abgeleitete Massen hängen von Modellen ab.',
    ],
  'The European spacecraft changed its solar orbit on the way to Jupiter. A gravity assist exchanges momentum with a planet and saves propellant.':
    [
      'ヨーロッパの宇宙船は、木星に向かう途中で太陽軌道を変えました。 重力アシストは惑星と運動量を交換し、推進剤を救います。',
      '유럽 우주선은 목성으로 가는 길에 태양 궤도를 변경했습니다. 중력 지원은 행성과 추진력을 교환하고 추진제를 저장합니다.',
      "Le vaisseau spatial européen a changé son orbite solaire sur le chemin de Jupiter. Une assistance à la gravité échange de l'élan avec une planète et enregistre le propulseur.",
      'La nave espacial europea cambió su órbita solar en el camino a Júpiter. Una asistencia de gravedad intercambia impulso con un planeta y salva al propulsor.',
      'Das europäische Raumschiff hat seine Sonnenbahn auf dem Weg zum Jupiter geändert. Ein Schwerkraftassistent tauscht Impuls mit einem Planeten aus und spart Treibmittel.',
    ],
  'Four astronauts flew past the Moon and returned in Orion, testing crewed systems in deep space without a lunar landing.':
    [
      '4 人の宇宙飛行士が月を越えて飛行し、オリオン座に戻り、月面着陸のない深宇宙で乗組員のシステムをテストしました。',
      '4명의 우주비행사들이 달을 지나 오리온으로 돌아와서 달 착륙 없이 깊은 우주에서 승무원 시스템을 테스트했습니다.',
      "Quatre astronautes ont survolé la lune et sont revenus à Orion, testant des systèmes avec équipage dans l'espace lointain sans atterrissage lunaire.",
      'Cuatro astronautas volaron más allá de la luna y regresaron a Orion, probando sistemas tripulados en el espacio profundo sin aterrizaje en la luna.',
      'Vier Astronauten flogen am Mond vorbei und kehrten in Orion zurück. Sie testeten Systeme im Weltraum ohne Mondlandung.',
    ],
  'The capsule delivered 1,935.3 grams from the lunar far side, allowing laboratories to compare the geological histories of both hemispheres.':
    [
      'カプセルは月の遠方から 1,935.3 グラムを送達し、研究所は両方の半球の地質史を比較することができました。',
      '캡슐은 달의 먼 쪽에서 1,935.3g을 전달하여 실험실에서 두 반구의 지질학적 역사를 비교할 수 있습니다.',
      "La capsule a livré 1 935,3 grammes de l'autre côté lunaire, permettant aux laboratoires de comparer les histoires géologiques des deux hémisphères.",
      'La cápsula entregó 1.935,3 gramos desde el otro lado lunar, permitiendo a los laboratorios comparar las historias geológicas de ambos hemisferios.',
      'Die Kapsel lieferte 1.935,3 Gramm von der fernen Seite des Mondes ab, sodass Laboratorien die geologischen Geschichten beider Hemisphären vergleichen konnten.',
    ],
  'Gravitational magnification and near-infrared imaging reveal earlier generations of galaxies behind a foreground cluster.':
    [
      '重力倍率と近赤外線イメージングにより、前景のクラスターの背後にある銀河の初期の世代が明らかになりました。',
      '중력 배율 및 근적외선 이미징은 전경 클러스터 뒤에 있는 이전 세대의 은하를 나타냅니다.',
      "Le grossissement gravitationnel et l'imagerie proche infrarouge révèlent les générations précédentes de galaxies derrière un amas de premier plan.",
      'El aumento gravitacional y las imágenes del infrarrojo cercano revelan generaciones anteriores de galaxias detrás de un grupo de primer plano.',
      'Die Gravitationsvergrößerung und die Bildgebung im nahen Infrarot zeigen frühere Generationen von Galaxien hinter einem Vordergrundcluster.',
    ],
  'The Event Horizon Telescope linked radio stations worldwide to reveal the first image of the shadow at our galaxy’s center.':
    [
      'Event Horizon Telescope は、世界中のラジオ局をリンクして、銀河の中心にある影の最初の画像を明らかにしました。',
      'Event Horizon Telescope는 전 세계 라디오 방송국을 연결하여 우리 은하 중심에 있는 그림자의 첫 번째 이미지를 드러냈습니다.',
      "Le télescope Event Horizon reliait les stations de radio du monde entier pour révéler la première image de l'ombre au centre de notre galaxie.",
      'El telescopio Event Horizon vinculó las estaciones de radio en todo el mundo para revelar la primera imagen de la sombra en el centro de nuestra galaxia.',
      'Das Event Horizon Teleskop vernetzte Radiosender weltweit, um das erste Bild des Schattens im Zentrum unserer Galaxie zu enthüllen.',
    ],
  'Ripples from merging black holes reached Earth. LIGO measured minute relative changes in arm length with laser interferometry. The discovery was announced the following year.':
    [
      'ブラック ホールの合体からの波紋が地球に到達しました。 LIGO は、レーザー干渉法を使用して腕の長さの微細な相対変化を測定しました。 翌年、発見が発表されました。',
      '합쳐지는 블랙홀의 파문이 지구에 도달했습니다. LIGO는 레이저 간섭계로 팔 길이의 미세한 상대적 변화를 측정했습니다. 발견은 이듬해 발표됐다.',
      "Les ondulations de la fusion des trous noirs ont atteint la Terre. LIGO a mesuré de minuscules variations relatives de la longueur du bras avec l'interférométrie laser. La découverte a été annoncée l'année suivante.",
      'Las ondas de la fusión de agujeros negros llegaron a la Tierra. LIGO midió cambios relativos en la longitud del brazo con interferometría láser. El descubrimiento fue anunciado al año siguiente.',
      'Wellen aus der Verschmelzung der Schwarzen Löcher erreichten die Erde. LIGO misste winzige relative Änderungen der Armlänge mit Laserinterferometrie. Die Entdeckung wurde im folgenden Jahr bekannt gegeben.',
    ],
  'The spacecraft entered interstellar plasma. The solar wind’s domain ends here, while the Sun’s gravity reaches much farther.':
    [
      '宇宙船は星間プラズマに入りました。 太陽風の領域はここで終わりますが、太陽の重力はさらに遠くまで届きます。',
      '우주선은 성간 플라즈마에 들어갔다. 태양풍의 영역은 여기서 끝나고 태양의 중력은 훨씬 더 멀리 도달합니다.',
      "Le vaisseau spatial est entré dans le plasma interstellaire. Le domaine du vent solaire s'arrête ici, tandis que la gravité du soleil va beaucoup plus loin.",
      'La nave espacial entró en plasma interestelar. El dominio del viento solar termina aquí, mientras que la gravedad del sol llega mucho más lejos.',
      'Das Raumschiff trat in das interstellare Plasma ein. Hier endet die Domäne des Sonnenwinds, während die Gravitation der Sonne viel weiter reicht.',
    ],
  'Two teams found distant Type Ia supernovae fainter than expected. The distance–redshift relation pointed to accelerating expansion.':
    [
      '2 つのチームは、予想よりも遠く離れたタイプ IA 超新星を発見しました。 距離と赤方偏移の関係は、拡大の加速を示しています。',
      '두 팀은 먼 유형 IA 초신성이 예상보다 희미하다는 것을 발견했습니다. 팽창 가속화를 가리키는 거리-적색편이 관계.',
      "Deux équipes ont trouvé les supernovae de type Ia éloignées plus faibles que prévu. La relation distance-route de décalage vers l'accélération de l'expansion.",
      'Dos equipos encontraron supernovas de tipo distante IA más débiles de lo esperado. La relación distancia-redhift apuntaba a acelerar la expansión.',
      'Zwei Teams fanden entfernte Supernovae vom Typ Ia schwächer als erwartet. Die Distanz-Rot-Shift-Beziehung deutete auf die Beschleunigung der Expansion hin.',
    ],
  'About ten days of observations uncovered roughly 3,000 galaxies in a seemingly empty patch of sky.': [
    '約 10 日間の観測で、空のように見える一見空のパッチで、およそ 3,000 個の銀河が発見されました。',
    '약 10일 동안의 관측은 겉보기에 텅 빈 하늘 패치에서 약 3,000개의 은하를 발견했습니다.',
    "Une dizaine de jours d'observations ont révélé environ 3 000 galaxies dans une parcelle de ciel apparemment vide.",
    'Aproximadamente diez días de observaciones descubrieron aproximadamente 3.000 galaxias en un parche de cielo aparentemente vacío.',
    'Ungefähr zehn Tage lang entdeckten ungefähr 3.000 Galaxien in einem scheinbar leeren Himmelsstück.',
  ],
  'Above the atmosphere, a mirror flaw still blurred images. Corrective optics installed in 1993 transformed the mission.':
    [
      '大気の上では、鏡面の欠陥がまだ画像をぼやけさせています。 1993 年にインストールされた補正光学系は、ミッションを変革しました。',
      '대기 위의 거울 결함은 여전히 흐릿한 이미지입니다. 1993년에 설치된 교정 광학 장치가 임무를 변형시켰습니다.',
      "Au-dessus de l'atmosphère, un défaut de miroir floue encore des images. L'optique corrective installée en 1993 a transformé la mission.",
      'Por encima de la atmósfera, un defecto de espejo todavía imágenes borrosas. La óptica correctiva instalada en 1993 transformó la misión.',
      'Über der Atmosphäre verwischte ein Spiegelfehler immer noch Bilder. Die 1993 installierte Korrekturoptik veränderte die Mission.',
    ],
  'Voyager 2 imaged a dark storm and plumes on Triton in its last planetary encounter.': [
    'Voyager 2 は、最後の惑星との遭遇で、トリトンに暗い嵐とプルームを描いた。',
    'Voyager 2는 마지막 행성과의 만남에서 Triton의 어두운 폭풍과 깃털을 이미지화했습니다.',
    'Voyager 2 a imaginé une tempête sombre et des panaches sur Triton lors de sa dernière rencontre planétaire.',
    'Voyager 2 tomó una tormenta oscura y penachos sobre Triton en su último encuentro planetario.',
    'Voyager 2 stellte sich in seiner letzten planetarischen Begegnung einen dunklen Sturm und Federn auf Triton vor.',
  ],
  'A Titan encounter probed its atmosphere but deflected the craft out of the plane of the planets.': [
    'タイタンの遭遇が大気を調査したが、惑星の飛行機から機体をそらした。',
    '타이탄과의 조우는 그 대기를 조사했지만 행성의 비행기에서 우주선을 빗나가게 했습니다.',
    "Une rencontre avec les Titans a sondé son atmosphère mais a dévié l'engin hors du plan des planètes.",
    'Un encuentro titán sondeó su atmósfera pero desvió la nave fuera del plano de los planetas.',
    'Eine Titan-Begegnung untersuchte ihre Atmosphäre, lenkte das Fahrzeug jedoch aus der Ebene der Planeten heraus.',
  ],
  'At Chryse Planitia chemical experiments gave ambiguous results. Abiotic controls matter in life detection.':
    [
      'Chryse Planitia での化学実験では、あいまいな結果が得られました。 生命の検出における非生物的コントロールの重要性。',
      'Chryse Planitia에서 화학 실험은 모호한 결과를 제공했습니다. 비생물적 통제는 생명체 감지에서 중요합니다.',
      'À Chryse Planitia, des expériences chimiques ont donné des résultats ambigus. Les contrôles abiotiques comptent dans la détection de la vie.',
      'En Chryse Planitia, los experimentos químicos dieron resultados ambiguos. Los controles abióticos importan en la detección de la vida.',
      'Bei Chryse Planitia lieferten chemische Experimente mehrdeutige Ergebnisse. Abiotische Kontrollen sind wichtig für die Lebenserkennung.',
    ],
  'Mariner 9 waited out a dust storm. Repeated passes revealed volcanoes, canyons and dry channels.': [
    'マリナー 9 は砂塵嵐を待ちました。 繰り返し通過すると、火山、峡谷、乾いた水路が明らかになりました。',
    'Mariner 9는 먼지 폭풍을 기다렸습니다. 반복되는 통과로 화산, 협곡 및 건조한 채널이 드러났습니다.',
    'Mariner 9 a attendu une tempête de poussière. Des passages répétés ont révélé des volcans, des canyons et des canaux secs.',
    'Mariner 9 esperó una tormenta de polvo. Los pases repetidos revelaron volcanes, cañones y canales secos.',
    'Mariner 9 wartete auf einen Staubsturm. Wiederholte Pässe enthüllten Vulkane, Schluchten und trockene Kanäle.',
  ],
  'Apollo 11 returned basalt for dating and left a reflector for repeatable Earth–Moon ranging.': [
    'アポロ 11 号はデートのために玄武岩を返し、反復可能な地球と月の範囲にリフレクターを残しました。',
    'Apollo 11은 연대 측정을 위해 현무암을 반환하고 반복 가능한 지구-달 범위를 위한 반사경을 남겼습니다.',
    'Apollo 11 est revenu Basalt pour la datation et a laissé un réflecteur pour la gamme Terre-Lune répétable.',
    'El Apolo 11 devolvió el basalto para el noviazgo y dejó un reflector para el rango repetible de la Tierra y la Luna.',
    'Apollo 11 gab Basalt zur Datierung zurück und hinterließ einen Reflektor für einen wiederholbaren Erd-Mond-Bereich.',
  ],
  'Apollo 8 tested navigation and return over ten lunar orbits. Earthrise framed our planet above the lunar horizon.':
    [
      'Apollo 8 はナビゲーションをテストし、10 個の月の軌道を超えて戻ります。 Earthrise は、私たちの惑星を月の地平線の上に組み立てました。',
      '아폴로 8호는 항법을 테스트하고 10개의 달 궤도를 통해 돌아 왔습니다. Earthrise는 달의 지평선 위에 우리 행성을 구성했습니다.',
      "Apollo 8 a testé la navigation et renvoie plus de dix orbites lunaires. Earthrise a encadré notre planète au-dessus de l'horizon lunaire.",
      'El Apolo 8 probó la navegación y retornó más de diez órbitas lunares. Earthrise enmarcó nuestro planeta por encima del horizonte lunar.',
      'Apollo 8 testete die Navigation und kehrte über zehn Mondbahnen zurück. Earthrise rahmte unseren Planeten über dem Mondhorizont.',
    ],
  'Mariner 4 sampled cratered terrain. Later missions revealed how strongly sparse coverage biased that first picture.':
    [
      'マリナー 4 は、クレーターのある地形をサンプリングしました。 その後のミッションで、最初の写真がいかにまばらな報道に偏りが強いかが明らかになりました。',
      'Mariner 4 샘플링된 분화구 지형. 이후의 임무는 첫 번째 사진을 얼마나 희소한 커버리지로 편향시켰는지 보여주었습니다.',
      'Mariner 4 terrains de cratère échantillonnés. Les missions ultérieures ont révélé à quel point la couverture a été fortement biaisée sur cette première image.',
      'Mariner 4 muestreado en terreno cráter. Las misiones posteriores revelaron cuán fuertemente escasa la cobertura sesgó esa primera imagen.',
      'Mariner 4 sampled Kratergelände. Spätere Missionen zeigten, wie stark das erste Bild nur spärlich war.',
    ],
  'Mariner 2 compared microwave brightness across Venus and located intense heat below the clouds.': [
    'Mariner 2 は、金星全体のマイクロ波の明るさを比較し、雲の下で強烈な熱を特定しました。',
    'Mariner 2는 금성을 가로질러 마이크로파의 밝기를 비교하고 구름 아래에 강한 열을 위치시켰습니다.',
    'Mariner 2 a comparé la luminosité des micro-ondes à travers Vénus et a localisé une chaleur intense sous les nuages.',
    'Mariner 2 comparó el brillo de las microondas en Venus y localizó un calor intenso debajo de las nubes.',
    'Mariner 2 verglich die Mikrowellenhelligkeit über die Venus und lokalisierte intensive Wärme unter den Wolken.',
  ],
  'Radiation belt clues': [
    '放射線ベルトの手がかり',
    '방사선 벨트 단서',
    'indices de ceinture de rayonnement',
    'Pistas del cinturón de radiación',
    'Strahlengürtel Hinweise',
  ],
  'Explorer 1 returned puzzling zero counts. Follow-up measurements revealed detector saturation by trapped particles.':
    [
      'Explorer 1 は、不可解なゼロ カウントを返しました。 フォローアップ測定により、トラップされた粒子による検出器の飽和が明らかになりました。',
      'Explorer 1이 수수께끼의 제로 카운트를 반환했습니다. 후속 측정 결과 갇힌 입자에 의한 검출기 포화도가 나타났습니다.',
      'Explorer 1 a renvoyé des nombres déroutants. Les mesures de suivi ont révélé la saturation du détecteur par des particules piégées.',
      'Explorer 1 regresó desconcertantes recuentos de cero. Las mediciones de seguimiento revelaron la saturación del detector por partículas atrapadas.',
      'Explorer 1 gab rätselhafte Nullzählungen zurück. Die Folgemessungen ergaben eine Detektorsättigung durch eingeschlossene Partikel.',
    ],
  'Earth from space': [
    '宇宙からの地球',
    '우주에서 온 지구',
    "Terre de l'espace",
    'tierra desde el espacio',
    'Erde aus dem Weltraum',
  ],
  'A rocket camera returned film showing broad cloud patterns from space, foreshadowing weather satellites.':
    [
      'ロケット カメラが、宇宙からの広範な雲のパターンを示すフィルムを返し、気象衛星を予感させました。',
      '로켓 카메라가 우주에서 광범위한 구름 패턴을 보여주는 필름을 반환하여 기상 위성을 예고했습니다.',
      "Une caméra de fusée a renvoyé un film montrant de larges motifs de nuages depuis l'espace, préfigurant les satellites météorologiques.",
      'Una cámara de cohete devolvió una película que muestra amplios patrones de nubes desde el espacio, presagiando los satélites meteorológicos.',
      'Eine Raketenkamera kehrte zurück und zeigte breite Wolkenmuster aus dem Weltraum, die Wettersatelliten vorsah.',
    ],
  'Beyond the Milky Way': [
    '天の川を超えて',
    '은하수 너머',
    'Au-delà de la voie lactée',
    'Más allá de la Vía Láctea',
    'Jenseits der Milchstraße',
  ],
  'Cepheid periods in Andromeda implied distances beyond the Milky Way, establishing separate galaxies.': [
    'アンドロメダのセファイド期間は、天の川を超えた距離を暗示し、別々の銀河を確立しました。',
    '안드로메다의 세페이드 시대는 은하수 너머의 거리를 암시하여 별도의 은하를 구축했습니다.',
    'Les périodes de céphoïdes à Andromède ont impliqué des distances au-delà de la Voie lactée, établissant des galaxies séparées.',
    'Periodos cefeídicos en Andrómeda implicaron distancias más allá de la Vía Láctea, estableciendo galaxias separadas.',
    'Cepheid-Perioden in Andromeda implizierten Entfernungen jenseits der Milchstraße und schafften getrennte Galaxien.',
  ],
  'Residuals in the orbit of Uranus led observers in Berlin to Neptune near a predicted position.': [
    '天王星の軌道上の残差により、ベルリンのオブザーバーは、予測された位置の近くの海王星に導かれました。',
    '천왕성의 궤도에 있는 잔류물은 베를린의 관찰자들을 예측된 위치 근처에서 해왕성으로 이끌었습니다.',
    "Les résidus dans l'orbite d'Uranus ont conduit des observateurs à Berlin à Neptune près d'une position prévue.",
    'Los residuos en la órbita de Urano llevaron a los observadores de Berlín a Neptuno cerca de una posición predicha.',
    'Residuen in der Umlaufbahn von Uranus führten Beobachter in Berlin zum Neptun in der Nähe einer vorhergesagten Position.',
  ],
  'Rømer tracked eclipses of Io. Accumulated delays followed the changing light path between Jupiter and Earth.':
    [
      'Rømer は、IO の日食を追跡しました。 蓄積された遅延は、木星と地球の間の変化する光の経路をたどりました。',
      'Rømer는 IO의 일식을 추적했습니다. 누적 지연은 목성과 지구 사이의 변화하는 빛의 경로를 따랐습니다.',
      "Rømer a suivi des éclipses d'IO. Les retards accumulés ont suivi le chemin changeant de la lumière entre Jupiter et la Terre.",
      'Rømer eclipses rastreados de IO. Los retrasos acumulados siguieron el camino cambiante entre Júpiter y la Tierra.',
      'Rømer verfolgte die Finsternis von Io. Angesammelte Verzögerungen folgten dem sich ändernden Lichtweg zwischen Jupiter und Erde.',
    ],
  'Galileo saw points change sides while following Jupiter, revealing a centre of motion beyond Earth.': [
    'ガリレオは、木星をたどりながら点を変え、地球を超えた運動の中心を明らかにしました。',
    '갈릴레오는 목성을 따라가는 동안 점이 변하는 것을 보았고 지구 너머의 운동 중심을 드러냈습니다.',
    'Galileo a vu des points changer de côté tout en suivant Jupiter, révélant un centre de mouvement au-delà de la Terre.',
    'Galileo vio puntos cambiando de lado mientras seguía a Júpiter, revelando un centro de movimiento más allá de la Tierra.',
    'Galileo sah Punkte, während sie Jupiter folgten und einen Bewegungsschwerpunkt jenseits der Erde enthüllten.',
  ],
  'Chinese observers recorded a guest star. Expanding filaments in the Crab connect a modern remnant to the historic event.':
    [
      '中国のオブザーバーはゲスト スターを記録しました。 カニのフィラメントの拡大は、現代の残骸を歴史的な出来事に結びつけます。',
      '중국인 관찰자들은 게스트 스타를 기록했습니다. 게의 필라멘트 확장은 역사적인 사건에 현대 잔재를 연결합니다.',
      "Des observateurs chinois ont enregistré une guest star. L'expansion des filaments dans le crabe relie un vestige moderne à l'événement historique.",
      'Los observadores chinos registraron una estrella invitada. Los filamentos en expansión en el cangrejo conectan un remanente moderno al evento histórico.',
      'Chinesische Beobachter haben einen Gaststar aufgezeichnet. Die Erweiterung der Filamente in der Krabbe verbindet einen modernen Überrest mit dem historischen Ereignis.',
    ],
  'Even with an instant reply from a friend on the Moon, a radio round trip takes about 2.6 seconds.': [
    '月面での友人からの返信があっても、ラジオの往復には約 2.6 秒かかります。',
    '달에 있는 친구의 즉각적인 답변에도 불구하고 라디오 왕복 여행은 약 2.6초가 걸립니다.',
    "Même avec une réponse instantanée d'un ami sur la lune, un aller-retour radio prend environ 2,6 secondes.",
    'Incluso con una respuesta instantánea de un amigo en la luna, un viaje de ida y vuelta de la radio dura unos 2,6 segundos.',
    'Selbst mit einer sofortigen Antwort eines Freundes auf dem Mond dauert eine Radio-Rundreise etwa 2,6 Sekunden.',
  ],
  'An astronomical unit is about the average Earth–Sun distance, roughly 149.6 million kilometers.': [
    '天文単位は、地球から太陽までの平均距離で、およそ 1 億 4,960 万キロメートルです。',
    '천문 단위는 평균 지구-태양 거리인 약 1억 4,960만 킬로미터입니다.',
    'Une unité astronomique est à peu près la distance moyenne Terre-Soleil, soit environ 149,6 millions de kilomètres.',
    'Una unidad astronómica se trata de la distancia tierra-sol promedio, aproximadamente 149,6 millones de kilómetros.',
    'Eine astronomische Einheit beträgt ungefähr 149,6 Millionen Kilometer lang die durchschnittliche Entfernung zwischen Erde und Sonne.',
  ],
  'Beyond the planets, even our nearest stellar neighbor is years away at light speed. One light-year is about 9.46 trillion kilometers.':
    [
      '惑星を超えて、最も近い恒星の隣人でさえ、光の速度で何年も離れています。 1光年は約9兆46兆キロメートルです。',
      '행성 너머로 우리의 가장 가까운 별인 이웃도 몇 년 떨어져 광속으로 떨어져 있습니다. 1광년은 약 9조 4600억 킬로미터입니다.',
      "Au-delà des planètes, même notre voisin stellaire le plus proche est à des années à la vitesse de la lumière. Une année-lumière est d'environ 9,46 billions de kilomètres.",
      'Más allá de los planetas, incluso nuestro vecino estelar más cercano está a años de distancia a la velocidad de la luz. Un año luz es de unos 9,46 billones de kilómetros.',
      'Jenseits der Planeten ist sogar unser nächster Stern nachbarn Jahre bei Lichtgeschwindigkeit. Ein Lichtjahr sind rund 9,46 Billionen Kilometer.',
    ],
  'The newborn stars in this portrait are already over a thousand years older than they look.': [
    'この肖像画の新生児の星は、すでに 1000 年以上年上です。',
    '이 초상화의 신생아 별은 이미 보기보다 천 년이 넘었습니다.',
    "Les stars du nouveau-né dans ce portrait ont déjà plus de mille ans de plus qu'elles n'en ont l'air.",
    'Las estrellas recién nacidas en este retrato ya son más de mil años más antiguas de lo que parecen.',
    'Die Neugeborenen in diesem Porträt sind bereits über tausend Jahre älter als sie aussehen.',
  ],
  'Beyond the dust in Sagittarius lies Sagittarius A*, a black hole of about four million solar masses. Artist’s impression.':
    [
      '射手座のほこりの向こうには、約 400 万の太陽質量のブラック ホールである射手座 A* があります。 アーティストの印象。',
      '궁수자리의 먼지 너머에는 약 400만 개의 태양 질량의 블랙홀인 궁수자리 A*가 있습니다. 작가의 인상.',
      "Au-delà de la poussière du Sagittaire se trouve le Sagittaire A*, un trou noir d'environ quatre millions de masses solaires. impression d'artiste.",
      'Más allá del polvo en Sagitario se encuentra Sagitario A*, un agujero negro de unos cuatro millones de masas solares. Impresión de artista.',
      'Jenseits des Staubes im Schützen liegt Schütze A*, ein schwarzes Loch von etwa vier Millionen Sonnenmassen. Eindruck des Künstlers.',
    ],
  'Thin gas fills the space between galaxies. We are crossing the gulf to another large spiral in our Local Group.':
    [
      '薄いガスが銀河間の空間を埋めます。 私たちは、地元のグループの別の大きなスパイラルに湾岸を越えようとしています。',
      '얇은 가스는 은하 사이의 공간을 채웁니다. 우리는 우리 지역 그룹의 또 다른 큰 나선으로 만을 건너고 있습니다.',
      "Un gaz mince remplit l'espace entre les galaxies. Nous traversons le Golfe vers une autre grande spirale dans notre groupe local.",
      'El gas delgado llena el espacio entre las galaxias. Estamos cruzando el Golfo a otra gran espiral en nuestro grupo local.',
      'Dünnes Gas füllt den Raum zwischen den Galaxien. Wir überqueren den Golf zu einer weiteren großen Spirale in unserer lokalen Gruppe.',
    ],
  'This estimate is for the four distant members. As the scale grows, cosmic expansion matters more.': [
    'この見積もりは、4 人の遠くのメンバーに対するものです。 規模が大きくなるにつれて、宇宙の拡大がより重要になります。',
    '이 추정치는 먼 4명의 구성원에 대한 것입니다. 규모가 커질수록 우주 확장이 더 중요합니다.',
    "Cette estimation s'adresse aux quatre membres éloignés. Au fur et à mesure que l'échelle augmente, l'expansion cosmique est plus importante.",
    'Esta estimación es para los cuatro miembros distantes. A medida que crece la escala, la expansión cósmica importa más.',
    'Diese Schätzung ist für die vier entfernten Mitglieder. Wenn die Skala wächst, ist die kosmische Expansion wichtiger.',
  ],
  'The cluster appears roughly as it did when our Solar System formed. Magnified galaxies behind it show even earlier times.':
    [
      'クラスターは、太陽系が形成されたときとほぼ同じように見えます。 その背後にある拡大銀河は、さらに早い段階で表示されます。',
      '클러스터는 우리 태양계가 형성되었을 때와 같이 대략 나타납니다. 그 뒤에 있는 확대된 은하계는 훨씬 더 이른 시대를 보여줍니다.',
      "Le cluster apparaît à peu près comme il l'a fait lorsque notre système solaire s'est formé. Les galaxies magnifiées derrière cela montrent des fois encore plus anciennes.",
      'El cúmulo parece más o menos como lo hizo cuando se formó nuestro sistema solar. Las galaxias magnificadas detrás de él muestran incluso tiempos anteriores.',
      'Der Cluster erscheint ungefähr so, wie es bei der Entstehung unseres Sonnensystems der Fall war. Vergrößerte Galaxien dahinter zeigen auch frühere Zeiten.',
    ],
  'Around 380,000 years after the Big Bang, space became transparent. The afterglow marks an early limit to what ordinary light can reveal.':
    [
      'ビッグバンから約 380,000 年後、宇宙は透明になりました。 残光は、通常の光が明らかにできることへの初期の限界を示しています。',
      '빅뱅 이후 약 380,000년 후, 우주는 투명해졌습니다. 잔광은 일반 빛이 드러낼 수 있는 것의 초기 한계를 나타냅니다.',
      "Environ 380 000 ans après le Big Bang, l'espace est devenu transparent. La rémanence marque une limite précoce à ce que la lumière ordinaire peut révéler.",
      'Alrededor de 380.000 años después del Big Bang, el espacio se volvió transparente. El resplandor marca un límite temprano a lo que la luz ordinaria puede revelar.',
      'Rund 380.000 Jahre nach dem Urknall wurde der Raum transparent. Das Nachleuchten markiert eine frühe Grenze für das, was gewöhnliches Licht offenbaren kann.',
    ],
  Beijing: ['北京', '베이징', 'Pékin', 'Beijing', 'Peking'],
  Shanghai: ['上海', '상하이', 'shanghai', 'Llevar a la fuerza', 'Shanghai'],
  Guangzhou: ['広州', '광저우', 'Guangzhou', 'Guangzhou', 'Guangzhou'],
  Shenzhen: ['深セン', '심천', 'Shenzhen', 'Shenzhen', 'Shenzhen'],
  Chengdu: ['成都', '청두', 'Chengdu', 'chengdu', 'Chengdu'],
  Wuhan: ['武漢', '우한', 'wuhan', 'wuhan', 'Wuhan'],
  'Xi’an': ['西安', '시안', "Xi'an", "Xi'an", "Xi'an"],
  Lhasa: ['ラサ', '라사', 'Lhassa', 'Lhasa', 'Lhasa'],
  Urumqi: ['ウルムチ', '우루무치', 'Urumqi', 'urumqi', 'Urumqi'],
  Taipei: ['台北', '타이페이', 'taipei', 'Taipéi', 'Taipeh'],
  'Hong Kong': ['香港', '홍콩', 'Hong Kong', 'Hong Kong', 'Hongkong'],
  Singapore: ['シンガポール', '싱가포르', 'Singapour', 'Singapur', 'Singapur'],
  Tokyo: ['東京都', '도쿄', 'Tokyo', 'Tokio', 'Tokio'],
  London: ['ロンドン', '런던', 'Londres', 'Londres', 'London'],
  Paris: ['パリ', '파리', 'Paris', 'París', 'Paris'],
  'New York': ['ニューヨーク', '뉴욕', 'New york', 'Nueva York', 'New York'],
  'Los Angeles': ['ロサンゼルス', '로스앤젤레스', 'Los Angeles', 'Los Ángeles', 'Los Angeles'],
  Sydney: ['シドニー', '시드니', 'Sydney', 'Sídney', 'Sydney'],
  'Cape Town': ['ケープタウン', '케이프 타운', 'Le Cap', 'Ciudad del Cabo', 'Kapstadt'],
  Santiago: ['サンティアゴ', '산티아고', 'Saint-Jacques-Santia', 'Santiago', 'Santiago'],
  Aldebaran: ['アルデバラン', '알데바란', 'aldébare', 'aldebarán', 'Aldebaran'],
  Rigel: ['リゲル', '리겔', 'rigole', 'canon', 'Rigel'],
  Capella: ['カペラ', '카펠라', 'capella', 'capilla', 'Capella'],
  Canopus: ['カノープス', '카노퍼스', 'canope', 'canopo', 'Canopus'],
  Sirius: ['シリウス', '천랑성', 'sirius', 'Sirio', 'Sirius'],
  Procyon: ['プロキオン', '프로시온', 'procyon', 'procíón', 'Procyon'],
  Regulus: ['レグルス', '레굴루스', 'régiment', 'Regulo', 'Regulus'],
  Gacrux: ['ガクルス', '가크룩스', 'gacroux', 'gacrux', 'Gacrux'],
  Spica: ['スピカ', '스피카', 'spice', 'especulador', 'Spica'],
  Arcturus: ['アークチュラス', '아크투러스', 'arcturus', 'Arturo', 'Arcturus'],
  Antares: ['アンタレス', '안타레스', 'Antarès', 'Antares', 'Antares'],
  Deneb: ['デネブ', '데네브', 'denib', 'diestro', 'Deneb'],
  Fomalhaut: ['フォーマルハウト', '포말하우트', 'chaume', 'maletín', 'fomalhaut'],
  'Imagine tiny probes flashing lamps near the centre of our Galaxy. Far from the black hole their rays travel almost straight. Close to it, fewer directions allow light to escape. A ray can circle the hole before reaching Earth. One luminous point can appear several times.':
    [
      '私たちの銀河の中心近くで小さなプローブが点滅するランプを想像してみてください。 ブラック ホールから遠く離れた光線は、ほぼ真っ直ぐに移動します。 それに近づくと、方向が少なくなるため、光が逃げることができます。 光線は、地球に到達する前に穴を一周することができます。 1 つの発光点が複数回表示される場合があります。',
      '우리 은하의 중심 근처에서 작은 프로브가 램프를 깜박이는 것을 상상해보십시오. 블랙홀에서 멀리 떨어진 광선은 거의 직선으로 이동합니다. 그 근처에서 더 적은 수의 방향으로 빛이 빠져나갑니다. 광선은 지구에 도달하기 전에 구멍을 돌 수 있습니다. 하나의 발광점이 여러 번 나타날 수 있습니다.',
      "Imaginez de minuscules sondes clignotantes près du centre de notre galaxie. Loin du trou noir, leurs rayons se déplacent presque tout droit. À proximité, moins de directions permettent à la lumière de s'échapper. Un rayon peut faire le tour du trou avant d'atteindre la Terre. Un point lumineux peut apparaître plusieurs fois.",
      'Imagine pequeñas sondas intermitentes lámparas cerca del centro de nuestra galaxia. Lejos del agujero negro, sus rayos viajan casi rectos. Cerca de él, menos direcciones permiten que la luz escape. Un rayo puede rodear el agujero antes de llegar a la Tierra. Un punto luminoso puede aparecer varias veces.',
      'Stellen Sie sich winzige Sonden vor, die Lampen in der Nähe der Mitte unserer Galaxie blinken. Weit vom Schwarzen Loch wandern ihre Strahlen fast gerade. In der Nähe lassen weniger Richtungen Licht entweichen. Ein Strahl kann das Loch umkreisen, bevor er die Erde erreicht. Ein Leuchtpunkt kann mehrmals erscheinen.',
    ],
  'Cover one side of the image of Sagittarius A*, then the other. Fast gas approaching us can appear brighter. Temperature, magnetic fields and viewing angle also affect the pattern. The orange colour represents radio brightness. Our eyes would not see orange in space.':
    [
      '射手座 A* の画像の片面を覆い、次に反対側を覆います。 私たちに近づいてくる速いガスは、明るく見えることがあります。 温度、磁場、視野角もパターンに影響します。 オレンジ色は無線の明るさを表します。 私たちの目は、宇宙ではオレンジ色は見えませんでした。',
      '궁수자리 A*의 이미지의 한쪽을 덮고 다른 쪽을 덮습니다. 우리에게 접근하는 빠른 가스는 더 밝게 보일 수 있습니다. 온도, 자기장 및 시야각도 패턴에 영향을 미칩니다. 주황색은 라디오 밝기를 나타냅니다. 우리의 눈은 우주에서 주황색을 보지 않을 것입니다.',
      "Couvrir un côté de l'image du Sagittaire A*, puis l'autre. Le gaz rapide qui s'approche de nous peut sembler plus brillant. La température, les champs magnétiques et l'angle de vue affectent également le motif. La couleur orange représente la luminosité de la radio. Nos yeux ne verraient pas l'orange dans l'espace.",
      'Cubre un lado de la imagen de Sagitario A*, luego el otro. El gas rápido que se nos acerca puede parecer más brillante. La temperatura, los campos magnéticos y el ángulo de visión también afectan el patrón. El color naranja representa el brillo de la radio. Nuestros ojos no verían anaranjados en el espacio.',
      'Decken Sie eine Seite des Bildes von Schütze A * ab, dann die andere. Schnelles Gas, das sich uns nähert, kann heller erscheinen. Temperatur, Magnetfelder und Blickwinkel wirken sich ebenfalls auf das Muster aus. Die orange Farbe repräsentiert die Radiohelligkeit. Unsere Augen würden im Weltraum keine Orange sehen.',
    ],
  'For a nonrotating black hole with the mass of the Sun the horizon radius is about three kilometres. Earth would feel nearly the same gravity at its orbit. For four million solar masses the radius becomes about twelve million kilometres. Comparing this with the observed ring also requires modelling the bending of light.':
    [
      '太陽の質量を持つ非回転ブラック ホールの場合、地平線の半径は約 3 キロメートルです。 地球は、その軌道上でほぼ同じ重力を感じます。 400 万の太陽質量の場合、半径は約 1200 万キロメートルになります。 これを観測されたリングと比較するには、光の曲げをモデル化する必要もあります。',
      '태양의 질량을 가진 회전하지 않는 블랙홀의 경우 수평선 반경은 약 3km입니다. 지구는 궤도에서 거의 같은 중력을 느낄 것입니다. 400만 태양 질량의 경우 반경은 약 1200만 킬로미터가 됩니다. 이것을 관찰된 링과 비교하려면 빛의 굽힘을 모델링해야 합니다.',
      "Pour un trou noir non rotatif avec la masse du soleil, le rayon de l'horizon est d'environ trois kilomètres. La Terre ressentirait à peu près la même gravité à son orbite. Pour quatre millions de masses solaires, le rayon devient d'environ douze millions de kilomètres. La comparaison avec l'anneau observé nécessite également la modélisation de la flexion de la lumière.",
      'Para un agujero negro no giratorio con la masa del sol, el radio del horizonte es de unos tres kilómetros. La Tierra sentiría casi la misma gravedad en su órbita. Por cuatro millones de masas solares el radio se convierte en unos doce millones de kilómetros. Comparar esto con el anillo observado también requiere modelar la flexión de la luz.',
      'Für ein nicht rotierendes Schwarzes Loch mit der Masse der Sonne beträgt der Horizontradius etwa drei Kilometer. Die Erde würde fast die gleiche Schwerkraft auf ihrer Umlaufbahn fühlen. Für vier Millionen Sonnenmassen wird der Radius rund zwölf Millionen Kilometer. Der Vergleich mit dem beobachteten Ring erfordert auch die Modellierung der Biegung von Licht.',
    ],
  'Trace an arm of the Whirlpool Galaxy from the core outwards. Look for dark lanes, pink knots and blue clusters. Dust absorbs visible light. Hydrogen ionized by young stars emits pink light when electrons recombine with nuclei. Short lived blue stars mark recent star formation.':
    [
      '渦巻き銀河の腕をコアから外側になぞります。 暗い車線、ピンクの結び目、青色の房を探してください。 ほこりは可視光を吸収します。 若い星によってイオン化された水素は、電子が核と再結合すると、ピンク色の光を放出します。 短命の青い星は、最近の星の形成を示しています。',
      '코어에서 바깥쪽으로 소용돌이 은하의 팔을 추적하십시오. 어두운 차선, 분홍색 매듭 및 파란색 클러스터를 찾으십시오. 먼지는 가시광선을 흡수합니다. 젊은 별에 의해 이온화된 수소는 전자가 핵과 재결합할 때 분홍색 빛을 방출합니다. 짧은 수명 파란색 별은 최근 별 형성을 표시합니다.',
      "Tracez un bras de la galaxie tourbillon depuis le noyau vers l'extérieur. Recherchez des couloirs sombres, des nœuds roses et des grappes bleues. La poussière absorbe la lumière visible. L'hydrogène ionisé par de jeunes étoiles émet une lumière rose lorsque les électrons se recombent avec les noyaux. Les étoiles bleues de courte durée marquent la formation récente des étoiles.",
      'Traza un brazo de la galaxia Whirlpool desde el núcleo hacia afuera. Busque carriles oscuros, nudos rosados y cúmulos azules. El polvo absorbe la luz visible. El hidrógeno ionizado por estrellas jóvenes emite luz rosa cuando los electrones se recombinan con los núcleos. Las estrellas azules de corta vida marcan la formación estelar reciente.',
      'Verfolgen Sie einen Arm der Whirlpool-Galaxie vom Kern nach außen. Suchen Sie nach dunklen Gassen, rosa Knoten und blauen Clustern. Staub absorbiert sichtbares Licht. Von jungen Sternen ionisierter Wasserstoff emittiert rosa Licht, wenn Elektronen mit Kernen rekombinieren. Kurzlebige blaue Sterne markieren die jüngste Sternentstehung.',
    ],
  'Imagine two stars travelling at 200 kilometres per second. One is half as far from the centre as the other. The inner orbit has half the circumference. It completes two turns while the outer star completes one. Sketch successive positions on transparent sheets to see a line of stars wind up.':
    [
      '1 秒あたり 200 キロメートルで移動する 2 つの星を想像してみてください。 1 つが中心からもう 1 つの半分の距離にあります。 内側の軌道は円周の半分です。 アウター スターが 1 ターンを完了する間、2 ターンを完了します。 透明なシートに連続した位置をスケッチして、星の線が巻き取られるのを確認します。',
      '초당 200km의 속도로 두 개의 별이 이동한다고 상상해 보십시오. 하나는 중심에서 다른 것보다 절반입니다. 내부 궤도는 둘레의 절반입니다. 외부 별이 하나를 완료하는 동안 2턴을 완료합니다. 투명한 시트에 연속적인 위치를 스케치하여 별의 선이 나오는 것을 봅니다.',
      "Imaginez deux étoiles voyageant à 200 kilomètres par seconde. L'un est à moitié aussi éloigné du centre que l'autre. L'orbite intérieure a la moitié de la circonférence. Il termine deux tours tandis que l'étoile extérieure en fait un. Esquissez des positions successives sur des feuilles transparentes pour voir une ligne d'étoiles se terminer.",
      'Imagine dos estrellas viajando a 200 kilómetros por segundo. Uno está a la mitad del centro que el otro. La órbita interior tiene la mitad de la circunferencia. Completa dos vueltas mientras la estrella exterior completa una. Dibuja posiciones sucesivas en hojas transparentes para ver una línea de estrellas.',
      'Stellen Sie sich zwei Sterne mit 200 Kilometern pro Sekunde vor. Einer ist halb so weit vom Zentrum entfernt wie der andere. Die innere Umlaufbahn hat den halben Umfang. Es schließt zwei Runden ab, während der äußere Stern einen vollendet. Skizzieren Sie aufeinanderfolgende Positionen auf transparenten Blättern, um eine Linie von Sternen zu sehen.',
    ],
  'Compare cold gas mapped by radio telescopes with glowing hydrogen and older clusters. Are they offset in sequence along the direction of rotation? Irregular offsets challenge a model with one constant pattern speed. A passing galaxy can also rearrange the arms.':
    [
      '電波望遠鏡でマッピングされた冷たいガスと、水素と古いクラスターを照らして比較します。 回転方向に沿って順番にオフセットされていますか? 不規則なオフセットは、1 つの一定のパターン速度を持つモデルに挑戦します。 通過する銀河は、腕を再編成することもできます。',
      '전파 망원경으로 매핑된 저온 가스를 빛나는 수소와 오래된 클러스터와 비교하십시오. 회전 방향을 따라 순서대로 오프셋됩니까? 불규칙한 오프셋 하나의 일정한 패턴 속도로 모델에 도전합니다. 지나가는 은하도 팔을 재배열할 수 있습니다.',
      "Comparez le gaz froid cartographié par des radiotélescopes avec de l'hydrogène rougeoyant et des amas plus anciens. Sont-ils décalés en séquence dans le sens de rotation ? Les décalages irréguliers défient un modèle avec une vitesse de modèle constante. Une galaxie qui passe peut également réorganiser les bras.",
      'Compare el gas frío mapeado por radiotelescopios con hidrógeno brillante y grupos más antiguos. ¿Están compensados en secuencia a lo largo de la dirección de rotación? Las compensaciones irregulares desafían a un modelo con una velocidad de patrón constante. Una galaxia que pasa también puede reorganizar los brazos.',
      'Vergleichen Sie kaltes Gas, das von Radioteleskopen mit glühenden Wasserstoff und älteren Clustern kartiert wurde. Sind sie nacheinander entlang der Drehrichtung versetzt? Unregelmäßige Offsets fordern ein Modell mit einer konstanten Mustergeschwindigkeit heraus. Eine vorbeiziehende Galaxie kann auch die Arme neu ordnen.',
    ],
  'Think of a cold cloud as a nursery with the lights out. Dust hides visible light, but infrared cameras find warming protostars. Contraction releases heat. Rotation produces a disk. Narrow polar jets carry away angular momentum and allow more material to approach the centre.':
    [
      '冷たい雲は、明かりが消えた保育園と考えてください。 ダストは可視光を隠しますが、赤外線カメラは温暖化プロトスターを見つけます。 収縮により熱が放出されます。 回転するとディスクが生成されます。 狭い極性ジェットは角運動量を取り除き、より多くの材料が中心に近づくようにします。',
      '차가운 구름을 불이 꺼진 보육원으로 생각하십시오. 먼지는 가시광선을 숨기지만 적외선 카메라는 따뜻하게 하는 프로토스타를 찾습니다. 수축은 열을 방출합니다. 회전은 디스크를 생성합니다. 좁은 극성 제트는 각운동량을 전달하고 더 많은 재료가 중심에 접근할 수 있도록 합니다.',
      "Considérez un nuage froid comme une pépinière avec les lumières éteintes. La poussière cache la lumière visible, mais les caméras infrarouges trouvent des protostars qui se réchauffent. La contraction libère de la chaleur. La rotation produit un disque. Les jets polaires étroits emportent le moment cinétique et permettent à plus de matériau de s'approcher du centre.",
      'Piense en una nube fría como una guardería con las luces apagadas. El polvo oculta la luz visible, pero las cámaras infrarrojas encuentran protoestrellas que se están calentando. La contracción libera calor. La rotación produce un disco. Los chorros polares estrechos llevan el momento angular y permiten que se acerque más material al centro.',
      'Stellen Sie sich eine kalte Wolke als Kinderzimmer mit ausgeschaltetem Licht vor. Staub verbirgt sichtbares Licht, aber Infrarotkameras finden wärmende Protosterne. Kontraktion setzt Wärme frei. Rotation erzeugt eine Scheibe. Schmale polare Strahlen führen den Drehimpuls weg und lassen mehr Material in die Mitte gelangen.',
    ],
  'A main sequence star regulates its core temperature. Faster fusion causes expansion and cooling, slowing the reactions. As central hydrogen runs out, the helium core contracts and hydrogen burns in a surrounding shell. The outer layers expand. A cooler surface can radiate more total light because its area grows so much.':
    [
      'メイン シーケンス スターがそのコア温度を調整します。 より高速な融合は膨張と冷却を引き起こし、反応を遅くします。 中央水素がなくなると、ヘリウム コアが収縮し、周囲のシェルで水素が燃焼します。 外層が広がります。 表面の寒さは、その面積が非常に大きくなるため、より多くの光を放射する可能性があります。',
      '주계열 별은 핵심 온도를 조절합니다. 더 빠른 융합은 팽창과 냉각을 일으켜 반응을 느리게 합니다. 중앙 수소가 고갈되면 헬륨 코어가 수축하고 수소가 주변 껍질에서 연소됩니다. 외부 레이어가 확장됩니다. 더 차가운 표면은 면적이 너무 많이 자라기 때문에 더 많은 총 빛을 방출할 수 있습니다.',
      "Une étoile de séquence principale régule sa température centrale. Une fusion plus rapide provoque une expansion et un refroidissement, ralentissant les réactions. Alors que l'hydrogène central s'épuise, le noyau d'hélium se contracte et brûle de l'hydrogène dans une coque environnante. Les couches externes se développent. Une surface plus froide peut émettre plus de lumière totale, car sa superficie se développe tellement.",
      'Una estrella de secuencia principal regula su temperatura central. La fusión más rápida provoca expansión y enfriamiento, lo que ralentiza las reacciones. A medida que se agota el hidrógeno central, el núcleo de helio se contrae y el hidrógeno se quema en una capa circundante. Las capas exteriores se expanden. Una superficie más fría puede irradiar más luz total porque su área crece mucho.',
      'Ein Hauptsequenzstern regelt seine Kerntemperatur. Eine schnellere Fusion verursacht Expansion und Kühlung und verlangsamt die Reaktionen. Wenn der zentrale Wasserstoff abläuft, zieht sich der Heliumkern zusammen und Wasserstoff brennt in einer umgebenden Hülle. Die äußeren Schichten dehnen sich aus. Eine kühlere Oberfläche kann mehr Gesamtlicht ausstrahlen, weil ihre Fläche so stark wächst.',
    ],
  'Plot colour against luminosity for a cluster of stars born together. Massive stars leave the main sequence first. The brightest remaining members act as a clock. A star with twice the fuel but sixteen times the power would last about one eighth as long as the Sun. Mixing, composition and binary companions complicate the estimate.':
    [
      '一緒に生まれた星のクラスターの光度に対して色をプロットします。 大規模な星は、最初にメイン シーケンスを離れます。 残りの最も明るいメンバーは時計の役割を果たします。 燃料は 2 倍だが、電力の 16 倍の星は、太陽の約 8 分の 1 の長さです。 ミキシング、コンポジション、バイナリ コンパニオンが見積もりを複雑にします。',
      '함께 태어난 별 무리의 광도에 대해 색상을 표시합니다. 거대한 별이 먼저 메인 시퀀스를 떠납니다. 가장 밝은 남은 멤버는 시계 역할을 합니다. 연료는 두 배이지만 전력의 16배는 태양보다 약 1/8 정도 지속됩니다. 혼합, 구성 및 이진 동반자는 추정치를 복잡하게 만듭니다.',
      "Tracez la couleur par rapport à la luminosité pour un groupe d'étoiles nées ensemble. Les étoiles massives quittent la séquence principale en premier. Les membres restants les plus brillants agissent comme une horloge. Une étoile avec deux fois le carburant mais seize fois la puissance durerait environ un huitième aussi longtemps que le soleil. Le mélange, la composition et les compagnons binaires compliquent l'estimation.",
      'Trace el color contra la luminosidad para un grupo de estrellas nacidas juntas. Las estrellas masivas dejan la secuencia principal primero. Los miembros restantes más brillantes actúan como un reloj. Una estrella con el doble de combustible pero dieciséis veces la potencia duraría aproximadamente una octava mientras el sol. La mezcla, la composición y los compañeros binarios complican la estimación.',
      'Plotfarbe gegen Helligkeit für eine Gruppe von Sternen, die zusammen geboren wurden. Massive Stars verlassen zuerst die Hauptsequenz. Die hellsten verbleibenden Mitglieder wirken als Uhr. Ein Stern mit dem doppelten Kraftstoff, aber sechzehnfacher Leistung würde ungefähr ein Achtel so lang wie die Sonne halten. Mischen, Zusammensetzung und binäre Begleiter erschweren die Schätzung.',
    ],
  'A spectrograph unfolds light into a barcode. Hydrogen, oxygen and calcium each leave patterns. A single line can be misidentified. Astronomers look for several lines shifted by the same factor. Stretch a rubber strip marked with ticks and even the spacing between ticks grows.':
    [
      '分光器は光をバーコードに展開します。 水素、酸素、カルシウムはそれぞれパターンを残します。 1 行が誤認される可能性があります。 天文学者は、同じ要因によってシフトされたいくつかの線を探します。 ダニの付いたゴム製のストリップを伸ばすと、ダニの間隔も大きくなります。',
      '분광기는 빛을 바코드로 펼칩니다. 수소, 산소 및 칼슘은 각각 패턴을 남깁니다. 한 줄을 잘못 식별할 수 있습니다. 천문학자들은 같은 요인에 의해 이동된 여러 선을 찾습니다. 진드기가 표시된 고무 스트립을 늘리고 진드기 사이의 간격도 커집니다.',
      "Un spectrographe déplie la lumière dans un code-barres. L'hydrogène, l'oxygène et le calcium quittent chacun des modèles. Une seule ligne peut être mal identifiée. Les astronomes recherchent plusieurs lignes décalées par le même facteur. Étirez une bande de caoutchouc marquée de tiques et même l'espacement entre les tiques augmente.",
      'Un espectrógrafo despliega la luz en un código de barras. El hidrógeno, el oxígeno y el calcio salen de los patrones. una sola línea puede ser errónea. Los astrónomos buscan varias líneas desplazadas por el mismo factor. Estire una tira de goma marcada con garrapatas e incluso crece el espacio entre las garrapatas.',
      'Ein Spektrograph entfaltet Licht in einen Barcode. Wasserstoff, Sauerstoff und Kalzium hinterlassen jeweils Muster. Eine einzelne Zeile kann falsch identifiziert werden. Astronomen suchen nach mehreren Linien, die um denselben Faktor verschoben sind. Dehnen Sie einen mit Zecken markierten Gummistreifen und sogar der Abstand zwischen den Zecken wächst.',
    ],
  'Hydrogen emits a line at 656.3 nanometres in the laboratory. If the same line appears at 1312.6 nanometres, the wavelength ratio is two and the redshift is one. The line is now in the near infrared. Move the slider to one and consider which detector could see it.':
    [
      '水素は実験室で 656.3 ナノメートルの線を放出します。 同じ線が 1312.6 ナノメートルで表示される場合、波長比は 2 で赤方偏移は 1 です。 線は近赤外線にあります。 スライダーを 1 つに移動し、どの検出器が見えるかを検討します。',
      '수소는 실험실에서 656.3 나노미터의 라인을 방출합니다. 1312.6 나노미터에서 동일한 선이 나타나면 파장비는 2이고 적색편이는 1입니다. 라인은 현재 근적외선에 있습니다. 슬라이더를 하나로 이동하고 어떤 감지기가 그것을 볼 수 있는지 고려하십시오.',
      "L'hydrogène émet une ligne à 656,3 nanomètres en laboratoire. Si la même ligne apparaît à 1312,6 nanomètres, le rapport de longueur d'onde est de deux et le décalage vers le rouge est un. La ligne est maintenant dans le proche infrarouge. Déplacez le curseur vers un et considérez quel détecteur pourrait le voir.",
      'El hidrógeno emite una línea a 656,3 nanómetros en el laboratorio. Si la misma línea aparece en 1312,6 nanómetros, la relación de longitud de onda es dos y el corrimiento al rojo es uno. La línea está ahora en el infrarrojo cercano. Mueva el control deslizante a uno y considere qué detector podría verlo.',
      'Wasserstoff emittiert im Labor eine Linie mit 656,3 Nanometern. Wenn die gleiche Linie bei 1312,6 Nanometern erscheint, beträgt das Wellenlängenverhältnis zwei und die Rotverschiebung eins. Die Linie befindet sich jetzt im nahen Infrarot. Bewegen Sie den Schieberegler zu einem und überlegen Sie, welcher Detektor ihn sehen könnte.',
    ],
  'A red star need not be receding. Cool stars are naturally red, and dust preferentially removes blue light. Neither effect shifts a whole pattern of spectral lines together. Nearby motions can even overcome expansion. The Andromeda Galaxy shows a net shift towards blue.':
    [
      '赤い星は後退する必要はありません。 冷たい星は自然に赤く、粉塵は優先的に青色の光を取り除きます。 どちらの効果も、スペクトル線のパターン全体を一緒にシフトしません。 近くの動きは拡大を克服することさえできます。 アンドロメダ ギャラクシーは、青への正味のシフトを示しています。',
      '빨간 별은 후퇴할 필요가 없습니다. 차가운 별은 자연적으로 빨간색이며 먼지는 우선적으로 푸른 빛을 제거합니다. 두 효과 모두 스펙트럼 라인의 전체 패턴을 함께 이동하지 않습니다. 가까운 동작은 확장을 극복할 수도 있습니다. 안드로메다 은하계는 청색으로의 순 이동을 보여줍니다.',
      "Une étoile rouge n'a pas besoin de reculer. Les étoiles froides sont naturellement rouges et la poussière élimine de préférence la lumière bleue. Aucun des deux effets ne déplace ensemble tout un modèle de lignes spectrales. Les mouvements à proximité peuvent même surmonter l'expansion. La galaxie d'Andromède montre un net changement vers le bleu.",
      'Una estrella roja no necesita retroceder. Las estrellas frías son naturalmente rojas, y el polvo elimina preferentemente la luz azul. Ninguno de los efectos cambia un patrón completo de líneas espectrales juntas. Los movimientos cercanos pueden incluso superar la expansión. La galaxia de Andrómeda muestra un cambio de red hacia el azul.',
      'Ein roter Stern muss nicht zurückgehen. Kühle Sterne sind von Natur aus rot und Staub entfernt vorzugsweise blaues Licht. Keiner der beiden Effekte verschiebt ein ganzes Muster von Spektrallinien zusammen. Bewegungen in der Nähe können sogar die Expansion überwinden. Die Andromeda-Galaxie zeigt eine Nettoverschiebung in Richtung Blau.',
    ],
  'Imagine an insect crossing a floodlight at the far end of a stadium. You cannot see its outline, but you can measure the total light every minute. Plot brightness against time. The curve falls as a planet enters the stellar disk, reaches a minimum and rises again as it leaves.':
    [
      'スタジアムの端にあるフラッドライトを昆虫が横切るところを想像してみてください。 アウトラインは表示されませんが、毎分総合光を測定できます。 時間に対して明るさをプロットします。 惑星が恒星円盤に入り、最小値に達し、離れると再び上昇する曲線が下降します。',
      '경기장 맨 끝에 있는 투광 조명을 가로지르는 곤충을 상상해 보십시오. 그 윤곽을 볼 수는 없지만 매분 총 빛을 측정할 수 있습니다. 시간에 대한 밝기를 플롯합니다. 곡선은 행성이 항성 원반에 들어갈 때 떨어지고 최소값에 도달하고 떠날 때 다시 상승합니다.',
      "Imaginez un insecte traversant un projecteur à l'extrémité d'un stade. Vous ne pouvez pas voir son contour, mais vous pouvez mesurer la lumière totale à chaque minute. Tracez la luminosité en fonction du temps. La courbe descend lorsqu'une planète pénètre dans le disque stellaire, atteint un minimum et s'élève à nouveau lorsqu'elle s'en va.",
      'Imagine un insecto cruzando un reflector en el otro extremo de un estadio. No puedes ver su contorno, pero puedes medir la luz total cada minuto. Trace el brillo contra el tiempo. La curva cae cuando un planeta entra en el disco estelar, alcanza un mínimo y se eleva de nuevo cuando sale.',
      'Stellen Sie sich ein Insekt vor, das am anderen Ende eines Stadions ein Flutlicht überquert. Sie können den Umriss nicht sehen, aber Sie können das Gesamtlicht jede Minute messen. Plot-Helligkeit gegen die Zeit. Die Kurve fällt, wenn ein Planet in die Sternscheibe eintritt, erreicht ein Minimum und steigt beim Verlassen wieder an.',
    ],
  'If similar dips recur every three days, three days is a candidate period. A one percent dip suggests a radius ratio of one tenth. Overestimate the stellar radius by twenty percent and the inferred planet is also twenty percent too large. We must measure the host star carefully.':
    [
      '同様のディップが 3 日ごとに繰り返される場合、3 日が候補期間です。 1 パーセントのディップは、半径比が 10 分の 1 であることを示唆しています。 恒星の半径を 20% 過大評価すると、推測された惑星も 20% 大きすぎます。 ホストスターを慎重に測定する必要があります。',
      '3일마다 유사한 딥이 반복되면 3일이 후보 기간입니다. 1% 딥은 10분의 1의 반경 비율을 나타냅니다. 항성 반경을 20% 과대평가하면 추론된 행성도 20% 너무 큽니다. 호스트 별을 신중하게 측정해야 합니다.',
      "Si des baisses similaires se reproduisent tous les trois jours, trois jours est une période candidate. Une baisse d'un pour cent suggère un rapport de rayon d'un dixième. Surestimez le rayon stellaire de vingt pour cent et la planète déduite est également de vingt pour cent de trop. Nous devons mesurer soigneusement l'étoile hôte.",
      'Si las caídas similares se repiten cada tres días, tres días es un período candidato. Una caída del uno por ciento sugiere una relación de radio de una décima. sobreestimar el radio estelar en un veinte por ciento y el planeta inferido también es veinte por ciento demasiado grande. Debemos medir cuidadosamente la estrella anfitriona.',
      'Wenn alle drei Tage ähnliche Einbrüche auftreten, sind drei Tage eine Kandidatenperiode. Ein ein Prozent-Dip deutet auf ein Radiusverhältnis von einem Zehntel hin. Überschätzen Sie den Sternradius um zwanzig Prozent und der abgeleitete Planet ist ebenfalls zwanzig Prozent zu groß. Wir müssen den Host-Stern sorgfältig messen.',
    ],
  'In a system of several planets each orbit is a slightly irregular clock. Neighbours pull on each other and shift the times of transits. Subtract predicted times from observations and fit the differences together to estimate masses. Mass divided by volume gives density, but several mixtures of rock, ice and gas can fit one density.':
    [
      'いくつかの惑星のシステムでは、各軌道はわずかに不規則な時計です。 隣人はお互いに引っ張り合い、トランジットの時間をシフトします。 観測から予測された時間を減算し、その差を合わせて質量を推定します。 体積で割ると密度が得られますが、岩石、氷、ガスのいくつかの混合物は 1 つの密度に適合します。',
      '여러 행성의 시스템에서 각 궤도는 약간 불규칙한 시계입니다. 이웃은 서로를 끌어당기고 환승 시간을 이동합니다. 관측치에서 예측된 시간을 빼고 차이를 함께 맞추어 질량을 추정합니다. 질량을 부피로 나눈 값은 밀도를 제공하지만 암석, 얼음 및 가스의 여러 혼합물은 하나의 밀도를 맞출 수 있습니다.',
      "Dans un système de plusieurs planètes, chaque orbite est une horloge légèrement irrégulière. Les voisins se tirent les uns contre les autres et changent de temps pour les transits. Soustraire les temps prédits des observations et ajuster les différences pour estimer les masses. La masse divisée en volume donne de la densité, mais plusieurs mélanges de roche, de glace et de gaz peuvent s'adapter à une densité.",
      'En un sistema de varios planetas, cada órbita es un reloj ligeramente irregular. Los vecinos se tiran unos de otros y cambian los tiempos de los tránsitos. Reste los tiempos predichos de las observaciones y se ajustan las diferencias para estimar las masas. La masa dividida por el volumen da densidad, pero varias mezclas de roca, hielo y gas pueden ajustarse a una densidad.',
      'In einem System mehrerer Planeten ist jede Umlaufbahn eine leicht unregelmäßige Uhr. Nachbarn ziehen sich aneinander und verschieben die Transitzeiten. Ziehen Sie vorhergesagte Zeiten von Beobachtungen ab und passen Sie die Unterschiede zusammen, um die Massen zu schätzen. Masse geteilt durch Volumen ergibt Dichte, aber mehrere Gemische aus Gestein, Eis und Gas können einer Dichte entsprechen.',
    ],
  'Can you weigh a city at night by counting street lamps? A galaxy photograph tells us where luminous material lies. To measure gravity we track motion. One side of a rotating disk approaches us and the other recedes. Opposite shifts of spectral lines reveal rotation.':
    [
      '街灯を数えて、夜の街の重さを量ることができますか? 銀河の写真は、発光材料がどこにあるかを示しています。 重力を測定するために、動きを追跡します。 回転ディスクの片側が近づいてきて、もう一方が後退します。 スペクトル線の反対のシフトは、回転を明らかにします。',
      '가로등을 세어 밤에 도시의 무게를 측정할 수 있습니까? 은하 사진은 빛나는 물질이 어디에 있는지 알려줍니다. 중력을 측정하기 위해 우리는 움직임을 추적합니다. 회전하는 디스크의 한 면이 우리에게 접근하고 다른 쪽이 후퇴합니다. 스펙트럼 라인의 반대 이동은 회전을 나타냅니다.',
      "Pouvez-vous peser une ville la nuit en comptant les lampadaires ? Une photographie de galaxie nous dit où se trouve le matériau lumineux. Pour mesurer la gravité, nous suivons le mouvement. Un côté d'un disque rotatif s'approche de nous et l'autre recule. Les décalages opposés des lignes spectrales révèlent une rotation.",
      '¿Puedes pesar una ciudad por la noche contando farolas? Una fotografía de galaxia nos dice dónde se encuentra el material luminoso. Para medir la gravedad, rastreamos el movimiento. Un lado de un disco giratorio se nos acerca y el otro retrocede. Los cambios opuestos de las líneas espectrales revelan la rotación.',
      'Können Sie eine Stadt nachts wiegen, indem Sie Straßenlaternen zählen? Ein Galaxienfoto sagt uns, wo leuchtendes Material liegt. Um die Schwerkraft zu messen, verfolgen wir die Bewegung. Eine Seite einer rotierenden Scheibe nähert sich uns und die andere geht zurück. Gegenseitige Verschiebungen der Spektrallinien zeigen die Rotation.',
    ],
  'If most mass were in the bright centre, outer orbits would slow down. Gas in many galaxies keeps moving rapidly far outside the bright disk. In a spherical model with circular orbits, enclosed mass is proportional to radius times speed squared. At constant speed twice the radius encloses twice the mass.':
    [
      'ほとんどの質量が明るい中心にある場合、外側の軌道は減速します。 多くの銀河のガスは、明るい円盤の外に急速に移動し続けます。 円軌道を持つ球形モデルでは、囲まれた質量は、速度の 2 乗の半径に比例します。 一定の速度で、半径の 2 倍の質量が質量の 2 倍になります。',
      '대부분의 질량이 밝은 중심에 있으면 외부 궤도가 느려질 것입니다. 많은 은하의 가스는 밝은 원반 밖으로 빠르게 이동합니다. 원형 궤도가 있는 구형 모델에서 밀폐된 질량은 반경의 속도 제곱에 비례합니다. 일정한 속도에서 반경의 두 배는 질량의 두 배를 포함합니다.',
      'Si la plupart des masses étaient au centre lumineux, les orbites externes ralentiraient. Le gaz dans de nombreuses galaxies continue de se déplacer rapidement loin du disque lumineux. Dans un modèle sphérique avec des orbites circulaires, la masse fermée est proportionnelle à la vitesse du rayon au carré. À vitesse constante, deux fois le rayon renferme deux fois la masse.',
      'Si la mayor parte de la masa estuviera en el centro brillante, las órbitas exteriores se ralentizarían. El gas en muchas galaxias sigue moviéndose rápidamente fuera del disco brillante. En un modelo esférico con órbitas circulares, la masa encerrada es proporcional a la velocidad del radio por la velocidad al cuadrado. A velocidad constante el doble del radio encierra el doble de la masa.',
      'Wenn die meisten Masse im hellen Zentrum wären, würden die äußeren Umlaufbahnen langsamer werden. Gas in vielen Galaxien bewegt sich schnell weit außerhalb der hellen Scheibe. In einem sphärischen Modell mit kreisförmigen Umlaufbahnen ist die eingeschlossene Masse proportional zur quadratischen Radiuszeiten. Bei konstanter Geschwindigkeit umschließt der doppelte Radius die doppelte Masse.',
    ],
  'In the Bullet Cluster hot gas slowed in a collision and emitted X rays. Distortions of background galaxies locate concentrations of gravity away from much of this gas. Colours combine several measurements. These observations constrain how strongly dark matter interacts without identifying a particle.':
    [
      '弾丸クラスターでは、高温ガスが衝突で減速し、X 線を放出しました。 背景の銀河の歪みは、このガスの多くから重力の濃度を離れています。 色はいくつかの測定値を組み合わせています。 これらの観察結果は、粒子を特定せずに暗黒物質がどのように相互作用するかを制限します。',
      '총알 클러스터에서 뜨거운 가스는 충돌로 감속되고 X선을 방출했습니다. 배경 은하의 왜곡은 이 가스의 대부분에서 중력 농도를 찾습니다. 색상은 여러 측정값을 결합합니다. 이러한 관찰은 입자를 식별하지 않고 암흑 물질이 얼마나 강하게 상호 작용하는지를 제한합니다.',
      "Dans le groupe de balles, le gaz chaud a ralenti dans une collision et émis des rayons X. Les distorsions des galaxies de fond localisent les concentrations de gravité à l'écart d'une grande partie de ce gaz. Les couleurs combinent plusieurs mesures. Ces observations limitent la force avec laquelle la matière noire interagit sans identifier une particule.",
      'En el racimo de bala, el gas caliente se desaceleró en una colisión y emitió rayos X. Las distorsiones de las galaxias de fondo ubican concentraciones de gravedad lejos de gran parte de este gas. Los colores combinan varias medidas. Estas observaciones restringen cómo interactúa fuertemente la materia oscura sin identificar una partícula.',
      'Im Geschosscluster verlangsamte sich heißes Gas bei einer Kollision und emittiert Röntgenstrahlen. Verzerrungen von Hintergrundgalaxien lokalisieren Schwerkraftkonzentrationen von einem Großteil dieses Gases. Farben kombinieren mehrere Maße. Diese Beobachtungen schränken ein, wie stark dunkle Materie interagiert, ohne ein Teilchen zu identifizieren.',
    ],
  'Imagine fog scattering lamplight every few steps. Free electrons scattered light in the early Universe. As expansion cooled the gas to about 3000 kelvin, electrons and nuclei could form stable atoms. Most light we receive from that last scattering dates to about 380000 years after the beginning of expansion.':
    [
      '数歩ごとに霧散乱灯を想像してみてください。 自由電子は、初期の宇宙で光を散乱させました。 膨張によってガスが約 3000 ケルビンに冷却されると、電子と原子核が安定した原子を形成する可能性があります。 最後の散乱から、私たちが受ける光のほとんどは、拡張開始から約 380000 年になります。',
      '몇 걸음마다 안개를 흩뿌리는 등불을 상상해 보십시오. 자유 전자는 초기 우주에서 빛을 산란시켰습니다. 팽창이 기체를 약 3000켈빈으로 냉각함에 따라 전자와 핵은 안정한 원자를 형성할 수 있습니다. 우리가 받는 대부분의 빛은 확장이 시작된 후 약 380000년으로 거슬러 올라갑니다.',
      "Imaginez une lampe à rayons de brouillard toutes les quelques étapes. Les électrons libres ont diffusé la lumière dans l'univers primitif. Au fur et à mesure que l'expansion refroidissait le gaz à environ 3000 kelvin, les électrons et les noyaux pouvaient former des atomes stables. La plupart des lumières que nous recevons de ces dernières dates de diffusion à environ 380 000 ans après le début de l'expansion.",
      'Imagine la niebla dispersando la luz de la lámpara cada pocos pasos. Los electrones libres dispersaron la luz en el universo primitivo. A medida que la expansión enfría el gas a unos 3000 Kelvin, los electrones y los núcleos podrían formar átomos estables. La mayor parte de la luz que recibimos de esas últimas fechas de dispersión a unos 380000 años después del comienzo de la expansión.',
      'Stellen Sie sich alle paar Schritte von Nebel Streulicht vor. Freie Elektronen streuen Licht im frühen Universum. Als die Expansion das Gas auf etwa 3000 Kelvin abkühlte, konnten Elektronen und Kerne stabile Atome bilden. Das meiste Licht, das wir von dieser letzten Streuung erhalten haben, stammt von ungefähr 380000 Jahren nach Beginn der Expansion.',
    ],
  'Gravity drew matter towards dense regions while radiation pressure pushed back. Sound waves travelled through the hot gas. When the photons escaped, different regions were at different stages of compression. Their small differences preserve a snapshot of the waves.':
    [
      '放射圧が押し戻される中、重力は物質を密集した領域に引き寄せました。 高温ガスの中を音波が伝わってきました。 光子がエスケープされると、異なる領域が圧縮の段階にありました。 それらの小さな違いは、波のスナップショットを保持します。',
      '중력은 물질을 빽빽한 영역으로 끌어당겼고 방사선 압력은 뒤로 밀었습니다. 뜨거운 가스를 통해 음파가 이동했습니다. 광자가 탈출했을 때 다른 영역은 압축의 다른 단계에 있었습니다. 그들의 작은 차이는 파도의 스냅샷을 보존합니다.',
      'La gravité a attiré la matière vers des régions denses tandis que la pression de rayonnement repoussait. Les ondes sonores traversaient les gaz chauds. Lorsque les photons se sont échappés, différentes régions étaient à différents stades de compression. Leurs petites différences conservent un instantané des vagues.',
      'La gravedad atrajo la materia hacia regiones densas, mientras que la presión de radiación retrocedía. Las ondas sonoras viajaron a través del gas caliente. Cuando los fotones escaparon, las diferentes regiones estaban en diferentes etapas de compresión. Sus pequeñas diferencias conservan una instantánea de las olas.',
      'Die Schwerkraft zog die Materie in dichte Regionen, während der Strahlungsdruck zurückgedrängt wurde. Schallwellen wanderten durch das heiße Gas. Als die Photonen entkamen, befanden sich verschiedene Regionen in verschiedenen Stadien der Kompression. Ihre kleinen Unterschiede bewahren eine Momentaufnahme der Wellen.',
    ],
  'The red and blue patches are greatly exaggerated. Remove the average temperature of 2.725 kelvin, the effect of our motion and emission from our Galaxy to reveal variations of tens of microkelvin. Comparing pairs of points at different angular separations reveals typical patch sizes that test cosmological models.':
    [
      '赤と青のパッチは非常に誇張されています。 2.725 ケルビンの平均気温、私たちの銀河からの運動と放出の影響を取り除き、数十マイクロケルビンの変動を明らかにします。 異なる角度分離で点のペアを比較すると、宇宙モデルをテストする典型的なパッチ サイズが明らかになります。',
      '빨간색과 파란색 패치가 크게 과장되어 있습니다. 2.725 켈빈의 평균 온도를 제거하십시오. 서로 다른 각도 분리에서 점 쌍을 비교하면 우주 모델을 테스트하는 일반적인 패치 크기가 나타납니다.',
      "Les taches rouges et bleues sont fortement exagérées. Supprimez la température moyenne de 2,725 kelvin, l'effet de notre mouvement et de notre émission de notre galaxie pour révéler des variations de dizaines de microkelvin. La comparaison de paires de points à différentes séparations angulaires révèle des tailles de patch typiques qui testent des modèles cosmologiques.",
      'Los parches rojos y azules son muy exagerados. Elimine la temperatura promedio de 2.725 Kelvin, el efecto de nuestro movimiento y emisión de nuestra galaxia para revelar variaciones de decenas de microkelvin. La comparación de pares de puntos en diferentes separaciones angulares revela tamaños de parches típicos que prueban modelos cosmológicos.',
      'Die roten und blauen Flecken sind stark übertrieben. Entfernen Sie die durchschnittliche Temperatur von 2.725 Kelvin, die Wirkung unserer Bewegung und Emission aus unserer Galaxie, um Variationen von zehn Mikrokelvin aufzudecken. Der Vergleich von Punktpaaren bei verschiedenen Winkelabständen zeigt typische Patchgrößen, die kosmologische Modelle testen.',
    ],
  "Line up Mercury, Venus, Earth and Mars and temporarily remove their atmospheres. Each has a metallic core and rocky layers of different thickness. Venus is close to Earth in size. Mercury has only about forty percent of Earth's radius but a large fraction of its interior is iron. Temperature, impacts and the supply of material all shaped these planets.":
    [
      '水星、金星、地球、火星を並べ、それらの大気を一時的に取り除きます。 それぞれに金属のコアと異なる厚さの岩の層があります。 金星は地球に近いサイズです。 水星は地球の半径の約 40% しかありませんが、その内部の大部分は鉄です。 温度、衝撃、材料の供給がすべてこれらの惑星を形作っています。',
      '수성, 금성, 지구 및 화성을 정렬하고 일시적으로 대기를 제거하십시오. 각각은 다른 두께의 금속 코어와 암석층을 가지고 있습니다. 금성은 크기가 지구에 가깝습니다. 수성은 지구 반경의 약 40%에 불과하지만 내부의 대부분은 철입니다. 온도, 충격 및 재료의 공급은 모두 이 행성을 형성했습니다.',
      "Alignez Mercure, Vénus, Terre et Mars et éliminez temporairement leur atmosphère. Chacun a un noyau métallique et des couches rocheuses d'épaisseur différente. Vénus est proche de la Terre en taille. Le mercure n'a qu'environ quarante pour cent du rayon de la Terre, mais une grande partie de son intérieur est en fer. La température, les impacts et l'offre de matériaux ont tous façonné ces planètes.",
      'Alinee Mercurio, Venus, Tierra y Marte y elimina temporalmente sus atmósferas. Cada uno tiene un núcleo metálico y capas rocosas de diferente espesor. Venus está cerca de la Tierra en tamaño. Mercurio tiene solo alrededor del cuarenta por ciento del radio de la Tierra, pero una gran fracción de su interior es hierro. La temperatura, los impactos y el suministro de material moldearon estos planetas.',
      'Stellen Sie Quecksilber, Venus, Erde und Mars auf und entfernen Sie vorübergehend ihre Atmosphäre. Jedes hat einen metallischen Kern und felsige Schichten unterschiedlicher Dicke. Venus ist nah an der Erde. Quecksilber hat nur etwa vierzig Prozent des Erdradius, aber ein großer Teil seines Inneren besteht aus Eisen. Temperatur, Stöße und Materialzufuhr prägten alle diese Planeten.',
    ],
  'Restore their atmospheres. Venus is farther from the Sun than Mercury but its surface is hotter. Dense carbon dioxide absorbs infrared radiation from the ground and emits it again. Energy escapes efficiently from higher and colder layers. The lower layers must become hotter to maintain energy balance.':
    [
      '彼らの雰囲気を取り戻す。 金星は水星よりも太陽から離れていますが、その表面はより熱くなっています。 高密度の二酸化炭素は地面からの赤外線を吸収し、再び放出します。 エネルギーは、より高い層や低温層から効率的に逃げます。 エネルギー バランスを維持するには、下層がより熱くなる必要があります。',
      '그들의 대기를 회복하십시오. 금성은 수성보다 태양에서 더 멀지만 표면은 더 뜨겁습니다. 고밀도 이산화탄소는 땅에서 적외선을 흡수하고 다시 방출합니다. 에너지는 더 높고 차가운 층에서 효율적으로 빠져 나옵니다. 에너지 균형을 유지하려면 하층이 더 뜨거워야 합니다.',
      "restaurer leur atmosphère. Vénus est plus éloignée du soleil que le mercure, mais sa surface est plus chaude. Le dioxyde de carbone dense absorbe le rayonnement infrarouge du sol et l'émet à nouveau. L'énergie s'échappe efficacement des couches supérieures et froides. Les couches inférieures doivent devenir plus chaudes pour maintenir l'équilibre énergétique.",
      'restaurar sus atmósferas. Venus está más lejos del sol que Mercurio, pero su superficie está más caliente. El dióxido de carbono denso absorbe la radiación infrarroja del suelo y la emite nuevamente. La energía se escapa eficientemente de las capas más altas y frías. Las capas inferiores deben calentarse más para mantener el equilibrio energético.',
      'ihre Atmosphäre wiederherstellen. Venus ist weiter von der Sonne entfernt als Quecksilber, aber ihre Oberfläche ist heißer. Dichtes Kohlendioxid absorbiert Infrarotstrahlung aus dem Boden und strahlt sie wieder aus. Energie entweicht effizient aus höheren und kälteren Schichten. Die unteren Schichten müssen heißer werden, um die Energiebilanz aufrechtzuerhalten.',
    ],
  'In a photograph of overlapping craters the impact that broke an older rim came later. Look for lava covering crater floors. For similar impact rates a region with fewer craters often has a younger surface. Compare different planets carefully because atmospheres also intercept small impactors.':
    [
      'クレーターが重なっている写真では、古いリムを壊した衝撃が後で発生しました。 クレーターの底を覆う溶岩を探してください。 同様の影響率のため、クレーターが少ない地域では、多くの場合、表面が若くなります。 大気は小さなインパクターも傍受するため、さまざまな惑星を注意深く比較してください。',
      '겹치는 분화구의 사진에서 오래된 림을 부러뜨린 충격은 나중에 나왔습니다. 분화구 바닥을 덮고 있는 용암을 찾으십시오. 유사한 충격률의 경우 분화구가 더 적은 지역의 표면은 종종 더 젊습니다. 대기가 작은 충돌기를 가로막기 때문에 다른 행성을 주의 깊게 비교하십시오.',
      "Sur une photographie de cratères qui se chevauchent, l'impact qui a brisé une jante plus ancienne est survenu plus tard. Recherchez des sols de cratère couvrant la lave. Pour des taux d'impact similaires, une région avec moins de cratères a souvent une surface plus jeune. Comparez soigneusement différentes planètes, car les atmosphères interceptent également les petits impacteurs.",
      'En una fotografía de cráteres superpuestos, el impacto que rompió un borde más viejo llegó más tarde. Busque pisos de cráter que cubren lava. Para tasas de impacto similares, una región con menos cráteres a menudo tiene una superficie más joven. Compare cuidadosamente diferentes planetas porque las atmósferas también interceptan pequeños impactadores.',
      'Auf einem Foto überlappender Krater kam später der Aufprall, der einen älteren Rand durchbrach. Suchen Sie nach Lava, der Kraterböden abdeckt. Bei ähnlichen Stoßraten hat eine Region mit weniger Kratern oft eine jüngere Oberfläche. Vergleichen Sie verschiedene Planeten sorgfältig, da Atmosphären auch kleine Impaktoren abfangen.',
    ],
  'Where would a descending spacecraft measure zero altitude on Jupiter? There is no solid landing surface at the cloud tops. A pressure of one bar is a common reference. Deeper down hydrogen becomes dense enough for electrons to move freely. Motion of conducting fluid helps generate a strong magnetic field.':
    [
      '木星の降下する宇宙船は、どこでゼロの高度を測定しますか? 雲の頂上には、着陸面がしっかりとありません。 1 つのバーの圧力は、一般的な基準です。 水素は、電子が自由に移動できるように十分に密度が高くなります。 伝導流体の動きは、強い磁場を生成するのに役立ちます。',
      '하강하는 우주선은 목성의 고도 0을 어디에서 측정합니까? 구름 꼭대기에 단단한 착륙 표면이 없습니다. 한 막대의 압력은 일반적인 기준입니다. 더 깊은 수소는 전자가 자유롭게 움직일 수 있을 만큼 충분히 조밀해집니다. 전도성 유체의 움직임은 강한 자기장을 생성하는 데 도움이 됩니다.',
      "Où un vaisseau spatial descendant mesurerait-il l'altitude zéro sur Jupiter ? Il n'y a pas de surface d'atterrissage solide au sommet des nuages. Une pression d'une barre est une référence commune. L'hydrogène plus profond devient suffisamment dense pour que les électrons se déplacent librement. Le mouvement du fluide conducteur aide à générer un champ magnétique puissant.",
      '¿Dónde una nave espacial descendente mediría altitud cero en Júpiter? No hay una superficie sólida de aterrizaje en las nubes. Una presión de una barra es una referencia común. El hidrógeno más profundo se vuelve lo suficientemente denso para que los electrones se muevan libremente. El movimiento del fluido conductor ayuda a generar un fuerte campo magnético.',
      'Wo würde ein absteigendes Raumschiff auf dem Jupiter die Nullhöhe messen? Es gibt keine feste Landefläche an den Wolkenoberseiten. Ein Druck von einem bar ist eine gemeinsame Referenz. Tieferer Wasserstoff wird dicht genug, damit sich Elektronen frei bewegen können. Die Bewegung leitender Flüssigkeit hilft dabei, ein starkes Magnetfeld zu erzeugen.',
    ],
  'The Great Red Spot is a giant anticyclone. Align photographs taken hours apart to correct for rotation before tracking small clouds along its rim. Rapid rotation deflects air moving north or south. Heat escaping from the interior drives convection. Together these processes influence the bands.':
    [
      '大きな赤い斑点は巨大な高気圧です。 縁に沿って小さな雲を追跡する前に、写真を何時間も離れて回転を修正するように整列させます。 素早い回転により、空気が北または南に移動します。 内部からの熱が対流を駆動します。 これらのプロセスが一緒になって、バンドに影響を与えます。',
      '큰 붉은 반점은 거대한 고기압입니다. 테두리를 따라 작은 구름을 추적하기 전에 회전을 수정하기 위해 몇 시간 간격으로 찍은 사진을 정렬합니다. 급속 회전은 북쪽이나 남쪽으로 이동하는 공기를 편향시킵니다. 내부에서 나오는 열은 대류를 유도합니다. 이러한 프로세스는 함께 밴드에 영향을 미칩니다.',
      "La grande tache rouge est un anticyclone géant. Alignez les photographies prises des heures à l'un de l'autre pour corriger la rotation avant de suivre les petits nuages le long de sa jante. La rotation rapide dévie l'air se déplaçant vers le nord ou le sud. La chaleur qui s'échappe de l'intérieur entraîne la convection. Ensemble, ces processus influencent les bandes.",
      'La Gran Mancha Roja es un anticiclón gigante. Alinee las fotografías tomadas con horas de diferencia para corregir la rotación antes de rastrear pequeñas nubes a lo largo de su borde. La rotación rápida desvía el aire que se mueve hacia el norte o hacia el sur. El calor que escapa del interior impulsa la convección. Juntos estos procesos influyen en las bandas.',
      'Der große rote Fleck ist ein riesiger Antizyklon. Richten Sie Fotos auseinander, die stundenlang auseinandergenommen wurden, um die Rotation zu korrigieren, bevor Sie kleine Wolken entlang der Felge verfolgen. Schnelle Rotation lenkt die Luft, die sich nach Norden oder Süden bewegt. Aus dem Innenraum austretende Wärme treibt die Konvektion an. Zusammen beeinflussen diese Prozesse die Bänder.',
    ],
  "Saturn has about nine times Earth's radius and more than seven hundred times its volume, but only about ninety five times its mass. Divide the mass ratio by the volume ratio. Its mean density is roughly one eighth of Earth's. Material near the centre is much denser than the clouds.":
    [
      '土星は地球の半径の約 9 倍、その体積の 700 倍以上ですが、その質量は約 95 倍です。 質量比を体積比で割ります。 その平均密度は、地球の約 8 分の 1 です。 中央付近の素材は、雲よりもはるかに密度が高いです。',
      '토성은 지구 반지름이 약 9배, 부피의 700배 이상이지만 질량의 약 95배에 불과합니다. 질량비를 부피비로 나눕니다. 평균 밀도는 지구의 약 1/8입니다. 중심 근처의 물질은 구름보다 밀도가 훨씬 높습니다.',
      "Saturne a environ neuf fois le rayon de la Terre et plus de sept cents fois son volume, mais seulement environ quatre-vingt-quinze fois sa masse. Divisez le rapport de masse par le rapport volume. Sa densité moyenne est d'environ un huitième de la Terre. Le matériau près du centre est beaucoup plus dense que les nuages.",
      'Saturno tiene alrededor de nueve veces el radio de la Tierra y más de setecientos veces su volumen, pero solo unas noventa y cinco veces su masa. Divida la relación de masa por la relación de volumen. Su densidad media es aproximadamente una octava parte de la de la Tierra. El material cerca del centro es mucho más denso que las nubes.',
      'Saturn hat ungefähr neunmal den Erdradius und mehr als das siebenhundertfache seines Volumens, aber nur etwa fünfundneunzig Mal seine Masse. Teilen Sie das Massenverhältnis durch das Volumenverhältnis. Seine mittlere Dichte beträgt ungefähr ein Achtel der Erde. Material in der Nähe des Zentrums ist viel dichter als die Wolken.',
    ],
  "Imagine many skaters seen from the highest seats of an arena. At a distance they merge into a band. Each particle in Saturn's rings follows its own orbit. Some are grains of dust, others are as large as a house. Water ice in the main rings scatters sunlight efficiently.":
    [
      'アリーナの最も高い席から見た多くのスケーターを想像してみてください。 遠くで、彼らはバンドに溶け込みます。 土星のリング内の各粒子は、独自の軌道をたどります。 ほこりの粒もあれば、家のように大きいものもあります。 メイン リングの水氷は、日光を効率的に散乱します。',
      '경기장의 가장 높은 자리에서 본 많은 스케이터를 상상해 보십시오. 멀리서 그들은 밴드로 합쳐집니다. 토성의 고리에 있는 각 입자는 고유한 궤도를 따릅니다. 일부는 먼지 알갱이이고 다른 일부는 집만큼 큽니다. 메인 링의 물 얼음은 햇빛을 효율적으로 산란시킵니다.',
      "Imaginez de nombreux patineurs vus depuis les sièges les plus élevés d'une arène. À distance, ils se fondent dans une bande. Chaque particule dans les anneaux de Saturne suit sa propre orbite. Certains sont des grains de poussière, d'autres sont aussi gros qu'une maison. La glace d'eau dans les anneaux principaux disperse efficacement la lumière du soleil.",
      'Imagina muchos patinadores vistos desde los asientos más altos de una arena. A la distancia se fusionan en una banda. Cada partícula en los anillos de Saturno sigue su propia órbita. Algunos son granos de polvo, otros son tan grandes como una casa. El hielo de agua en los anillos principales dispersa la luz solar de manera eficiente.',
      'Stellen Sie sich viele Skater von den höchsten Sitzen einer Arena aus. In der Ferne verschmelzen sie zu einer Band. Jedes Teilchen in den Ringen des Saturn folgt seiner eigenen Umlaufbahn. Einige sind Staubkörner, andere sind so groß wie ein Haus. Wassereis in den Hauptringen streut das Sonnenlicht effizient.',
    ],
  'Cassini sometimes watched a star disappear behind the rings. If the star became half as bright, about half its direct light was blocked. Matching the transmitted light at each instant to a position across the rings revealed narrow structures and waves too small to resolve in an image. This is a stellar occultation.':
    [
      'カッシーニは、リングの後ろで星が消えるのを時々見ていました。 星が半分明るくなった場合、その直接光の約半分が遮断されます。 各瞬間の透過光をリングの向こう側の位置に一致させると、狭い構造と波が小さすぎて画像で解決できないことが明らかになりました。 これは恒星の掩蔽です。',
      'Cassini는 때때로 링 뒤에서 별이 사라지는 것을 보았습니다. 별이 절반만큼 밝아지면 직사광선의 약 절반이 차단되었습니다. 각 순간에 투과된 빛을 링을 가로지르는 위치에 일치시키면 이미지에서 해결하기에는 너무 작은 좁은 구조와 파동이 드러났습니다. 이것은 스텔라 오컬테이션입니다.',
      "Cassini regardait parfois une étoile disparaître derrière les anneaux. Si l'étoile devenait à moitié aussi brillante, environ la moitié de sa lumière directe était bloquée. La correspondance de la lumière transmise à chaque instant à une position à travers les anneaux a révélé des structures étroites et des ondes trop petites pour être résolues dans une image. Il s'agit d'une occultation stellaire.",
      'Cassini a veces veía desaparecer una estrella detrás de los anillos. Si la estrella se volvió la mitad de brillante, aproximadamente la mitad de su luz directa estaba bloqueada. Coincidir la luz transmitida en cada instante con una posición a través de los anillos reveló estructuras estrechas y ondas demasiado pequeñas para resolver en una imagen. Esta es una ocultación estelar.',
      'Cassini sah manchmal einen Stern hinter den Ringen verschwinden. Wenn der Stern halb so hell wurde, war etwa die Hälfte seines direkten Lichts blockiert. Das Anpassen des Durchlichts zu jedem Zeitpunkt an eine Position über den Ringen zeigte schmale Strukturen und Wellen, die zu klein sind, um sie in einem Bild aufzulösen. Dies ist eine herausragende Okkultation.',
    ],
  'Seen nearly edge on, the projected area shrinks and the bright bands seem to vanish. Rotate a sheet of paper until only its edge is visible. A thin line may remain because the rings have some thickness and because light scatters differently at different angles.':
    [
      'ほぼ近づくと、投影された領域が縮小し、明るい帯域が消えるように見えます。 紙の端だけが見えるまで回転させます。 リングの厚さが一定であり、光が異なる角度で異なるように散乱するため、細い線が残る場合があります。',
      '거의 가장자리에 있는 것을 보면 예상되는 면적이 줄어들고 밝은 띠가 사라지는 것처럼 보입니다. 가장자리만 보일 때까지 용지를 회전합니다. 고리가 약간의 두께를 가지고 있고 빛이 다른 각도에서 다르게 산란하기 때문에 얇은 선이 남을 수 있습니다.',
      "Vu presque bord, la zone projetée rétrécit et les bandes brillantes semblent disparaître. Faites pivoter une feuille de papier jusqu'à ce que seul son bord soit visible. Une fine ligne peut rester parce que les anneaux ont une certaine épaisseur et parce que la lumière se disperse différemment à des angles différents.",
      'Visto casi al borde, el área proyectada se encoge y las bandas brillantes parecen desaparecer. Gire una hoja de papel hasta que solo se vea su borde. Puede quedar una línea delgada porque los anillos tienen algo de grosor y porque la luz se dispersa de manera diferente en diferentes ángulos.',
      'Fast kantig gesehen schrumpft der projizierte Bereich und die hellen Bänder scheinen zu verschwinden. Drehen Sie ein Blatt Papier, bis nur seine Kante sichtbar ist. Eine dünne Linie kann bleiben, weil die Ringe eine gewisse Dicke haben und weil das Licht in unterschiedlichen Winkeln unterschiedlich streut.',
    ],
  'Film pilots often dodge boulders. The real belt spans over a hundred million kilometres. In such a large volume even numerous objects stay far apart. To visit one particular asteroid engineers must choose a launch window carefully and plan the encounter years ahead.':
    [
      '映画のパイロットはしばしば岩をかわします。 本物のベルトは 1 億キロメートルを超えます。 このような大量では、多くのオブジェクトでさえ遠く離れています。 ある特定の小惑星を訪問するには、打ち上げウィンドウを慎重に選択し、数年先の出会いを計画する必要があります。',
      '영화 조종사는 종종 볼더를 피합니다. 실제 벨트는 1억 킬로미터가 넘습니다. 그런 큰 볼륨에서는 수많은 물체도 멀리 떨어져 있습니다. 한 명의 특정 소행성 엔지니어를 방문하려면 발사 창을 신중하게 선택하고 앞으로의 만남을 계획해야 합니다.',
      "Les pilotes de cinéma esquivent souvent des rochers. La vraie ceinture s'étend sur plus de cent millions de kilomètres. Dans un si grand volume, même de nombreux objets restent éloignés. Pour visiter un astéroïde particulier, les ingénieurs doivent choisir une fenêtre de lancement avec soin et planifier la rencontre des années à venir.",
      'Los pilotos de cine suelen esquivar cantos rodados. El cinturón real abarca más de cien millones de kilómetros. En un volumen tan grande, incluso numerosos objetos se mantienen muy separados. Para visitar a un asteroides en particular, los ingenieros deben elegir una ventana de lanzamiento con cuidado y planificar el encuentro con los años venideros.',
      'Filmpiloten weichen oft Felsbrocken aus. Der wahre Gürtel erstreckt sich über hundert Millionen Kilometer. In solch einem großen Volumen bleiben sogar zahlreiche Objekte weit auseinander. Um einen bestimmten Asteroiden zu besuchen, müssen Sie ein Startfenster sorgfältig auswählen und die Begegnung jahrelang planen.',
    ],
  'Vesta has basalt from cooled lava. Ceres has bright salts in a crater. Although both live at similar distances from the Sun, water content and heating produced different histories. The wavelengths absorbed in reflected sunlight reveal minerals that can be compared with meteorites in a laboratory.':
    [
      'ベスタには、冷却された溶岩からの玄武岩が含まれています。 Ceres は、クレーターに明るい塩が含まれています。 どちらも太陽から同じ距離に住んでいますが、水分と暖房により、異なる歴史が生まれました。 反射した太陽光で吸収された波長は、実験室で隕石と比較できるミネラルを明らかにします。',
      'Vesta는 냉각된 용암에서 현무암을 가지고 있습니다. 세레스는 분화구에 밝은 소금이 있습니다. 둘 다 태양과 비슷한 거리에 살고 있지만 수분 함량과 난방은 다른 역사를 생성했습니다. 반사된 햇빛에 흡수된 파장은 실험실에서 운석과 비교할 수 있는 광물을 나타냅니다.',
      "Vesta a du basalte de lave refroidie. Ceres a des sels brillants dans un cratère. Bien que les deux vivent à des distances similaires du soleil, la teneur en eau et le chauffage ont produit des histoires différentes. Les longueurs d'onde absorbées par la lumière du soleil réfléchies révèlent des minéraux qui peuvent être comparés aux météorites en laboratoire.",
      'Vesta tiene basalto de lava enfriada. Ceres tiene sales brillantes en un cráter. Aunque ambos viven a distancias similares del sol, el contenido de agua y la calefacción produjeron diferentes historias. Las longitudes de onda absorbidas en la luz solar reflejada revelan minerales que se pueden comparar con meteoritos en un laboratorio.',
      'Vesta hat Basalt aus gekühlter Lava. Ceres hat helle Salze in einem Krater. Obwohl beide in ähnlichen Entfernungen von der Sonne leben, erzeugten Wassergehalt und Heizung unterschiedliche Geschichten. Die im reflektierten Sonnenlicht absorbierten Wellenlängen zeigen Mineralien, die in einem Labor mit Meteoriten verglichen werden können.',
    ],
  'The afternoon side of a spinning asteroid can be warmer than the morning side. The uneven emission of thermal photons removes momentum in preferred directions. Over long periods this small force can change the orbit. A fragment drifting into a resonance can gain enough eccentricity to visit the inner Solar System.':
    [
      '回転する小惑星の午後側は、朝の側よりも暖かい場合があります。 熱光子の不均一な放出は、好ましい方向の運動量を取り除きます。 長期間にわたって、この小さな力が軌道を変えることができます。 共鳴に流れる破片は、太陽系の内部を訪れるのに十分な偏心を得ることができます。',
      '회전하는 소행성의 오후 쪽은 아침 쪽보다 따뜻할 수 있습니다. 열 광자의 불균일 방출은 선호하는 방향으로 운동량을 제거합니다. 장기간에 걸쳐 이 작은 힘은 궤도를 변경할 수 있습니다. 공명으로 표류하는 조각은 내부 태양계를 방문하기에 충분한 편심을 얻을 수 있습니다.',
      "Le côté de l'après-midi d'un astéroïde tournant peut être plus chaud que le côté du matin. L'émission inégale de photons thermiques élimine la quantité de mouvement dans les directions préférées. Sur de longues périodes, cette petite force peut changer l'orbite. Un fragment dérivant dans une résonance peut gagner suffisamment d'excentricité pour visiter le système solaire interne.",
      'El lado de la tarde de un asteroide giratorio puede ser más cálido que el lado de la mañana. La emisión desigual de los fotones térmicos elimina el impulso en las direcciones preferidas. Durante largos períodos, esta pequeña fuerza puede cambiar la órbita. Un fragmento a la deriva en una resonancia puede ganar suficiente excentricidad para visitar el sistema solar interior.',
      'Die Nachmittagsseite eines sich drehenden Asteroiden kann wärmer sein als die Morgenseite. Die ungleichmäßige Emission von thermischen Photonen beseitigt den Impuls in bevorzugten Richtungen. Über lange Zeiträume kann diese kleine Kraft die Umlaufbahn verändern. Ein Fragment, das in eine Resonanz driftet, kann genug Exzentrizität gewinnen, um das innere Sonnensystem zu besuchen.',
    ],
  'Beyond Neptune the Sun is still bright but delivers little energy per square metre. Take photographs of the same sky several hours apart. Align the stars and alternate the frames. A slowly moving dot is a candidate icy world. Several nights of tracking help reject noise and determine its orbit.':
    [
      '海王星を超えて、太陽はまだ明るいですが、平方メートルあたりのエネルギーはほとんどありません。 数時間間隔で同じ空の写真を撮ります。 星を整列させ、フレームを交互にします。 ゆっくりと動くドットは、氷の世界の候補です。 数夜の追跡は、騒音を拒絶し、その軌道を特定するのに役立ちます。',
      '해왕성을 넘어 태양은 여전히 밝지만 평방 미터당 에너지를 거의 공급하지 않습니다. 몇 시간 간격으로 같은 하늘의 사진을 찍습니다. 별을 정렬하고 프레임을 번갈아 사용합니다. 천천히 움직이는 점은 후보 얼음 세계입니다. 며칠 밤의 추적은 소음을 거부하고 궤도를 결정하는 데 도움이 됩니다.',
      "Au-delà de Neptune, le soleil est toujours brillant mais fournit peu d'énergie au mètre carré. Prenez des photos du même ciel à plusieurs heures d'intervalle. Alignez les étoiles et alternez les cadres. Un point qui se déplace lentement est un monde glacial candidat. Plusieurs nuits de suivi aident à rejeter le bruit et à déterminer son orbite.",
      'Más allá de Neptuno, el sol sigue siendo brillante, pero ofrece poca energía por metro cuadrado. Toma fotografías del mismo cielo con varias horas de diferencia. Alinee las estrellas y alterne los marcos. Un punto que se mueve lentamente es un mundo candidato helado. Varias noches de seguimiento ayudan a rechazar el ruido y determinar su órbita.',
      'Jenseits von Neptun ist die Sonne immer noch hell, liefert aber wenig Energie pro Quadratmeter. Fotografieren Sie den gleichen Himmel im Abstand von mehreren Stunden. Richten Sie die Sterne aus und wechseln Sie die Rahmen. Ein langsam bewegender Punkt ist eine eisige Welt. Mehrere Nächte der Verfolgung helfen dabei, das Rauschen abzulehnen und seine Umlaufbahn zu bestimmen.',
    ],
  'New Horizons found a bright heart on Pluto. Its western half contains nitrogen ice divided into polygons. One explanation is slow convection. Warmer ice rises, cools at the surface and sinks along the boundaries. Even with weak sunlight, internal heat can renew the surface.':
    [
      'ニューホライズンズは冥王星に明るい心を見つけました。 その西半分には、ポリゴンに分割された窒素氷が含まれています。 1 つの説明は、遅い対流です。 より暖かい氷が上昇し、地表で冷え、境界に沿って沈みます。 太陽光が弱い場合でも、内部の熱が表面を再生する可能性があります。',
      'New Horizons는 명왕성에서 밝은 마음을 찾았습니다. 서쪽 절반은 다각형으로 나뉘는 질소 얼음을 포함합니다. 한 가지 설명은 느린 대류입니다. 따뜻한 얼음이 상승하고 표면에서 냉각되며 경계를 따라 가라앉습니다. 햇빛이 약하더라도 내부 열이 표면을 새롭게 할 수 있습니다.',
      "New Horizons a trouvé un cœur brillant sur Pluton. Sa moitié ouest contient de la glace d'azote divisée en polygones. Une explication est la convection lente. La glace plus chaude se lève, se refroidit à la surface et s'enfonce le long des limites. Même avec une faible lumière du soleil, la chaleur interne peut renouveler la surface.",
      'New Horizons encontró un corazón brillante en Plutón. Su mitad occidental contiene hielo de nitrógeno dividido en polígonos. Una explicación es la convección lenta. El hielo más cálido se eleva, se enfría en la superficie y se hunde a lo largo de los límites. Incluso con luz solar débil, el calor interno puede renovar la superficie.',
      'New Horizons fand ein helles Herz auf Pluto. Seine westliche Hälfte enthält Stickstoff-Eis, das in Polygone unterteilt ist. Eine Erklärung ist langsame Konvektion. Das wärmere Eis steigt, kühlt an der Oberfläche ab und sinkt entlang der Grenzen. Auch bei schwachem Sonnenlicht kann die innere Wärme die Oberfläche erneuern.',
    ],
  'The same spacecraft later passed Arrokoth. Its two lobes appear to have joined gently. Smaller bodies can preserve shapes from the early stages of planet formation because they have undergone less internal change. A single encounter cannot represent every object in the belt.':
    [
      '同じ宇宙船が後にアロコスを通過しました。 その 2 つの葉が穏やかに結合したようです。 小さな体は、内部変化が少ないため、惑星形成の初期段階から形状を維持できます。 1 回の遭遇だけでは、ベルト内のすべてのオブジェクトを表すことはできません。',
      '같은 우주선이 나중에 아로코스를 통과했습니다. 두 개의 엽이 부드럽게 연결되어 있는 것 같습니다. 작은 몸체는 내부 변화가 덜하기 때문에 행성 형성의 초기 단계에서 모양을 보존할 수 있습니다. 한 번의 만남이 벨트의 모든 물체를 나타낼 수는 없습니다.',
      "Le même vaisseau spatial a ensuite dépassé Arrokoth. Ses deux lobes semblent s'être rejoints doucement. Les corps plus petits peuvent préserver les formes dès les premiers stades de la formation de la planète car ils ont subi moins de changements internes. Une seule rencontre ne peut pas représenter tous les objets de la ceinture.",
      'La misma nave espacial pasó más tarde Arrokoth. Sus dos lóbulos parecen haberse unido suavemente. Los cuerpos más pequeños pueden preservar las formas desde las primeras etapas de la formación de planetas porque han sufrido menos cambios internos. Un solo encuentro no puede representar todos los objetos del cinturón.',
      'Das gleiche Raumschiff kam später an Arrokoth vorbei. Seine beiden Lappen scheinen sich sanft zusammengeschlossen zu haben. Kleinere Körper können Formen aus den frühen Stadien der Planetenbildung bewahren, weil sie weniger innere Veränderungen erfahren haben. Eine einzelne Begegnung kann nicht jedes Objekt im Gürtel darstellen.',
    ],
  'Seen from above, the planetary orbits resemble rings lying on a table. Add the paths of long period comets and many pierce the table from above and below. A distant, roughly spherical reservoir is one explanation. Its shape is inferred from orbits.':
    [
      '上から見ると、惑星の軌道はテーブルの上にあるリングに似ています。 長期間の彗星の小道を追加すると、多くの人がテーブルの上と下から穴をあけます。 遠く離れた、大まかな球状の貯水池が説明の 1 つです。 その形状は軌道から推測されます。',
      '위에서 볼 때 행성 궤도는 탁자 위에 놓여 있는 고리와 비슷합니다. 긴 혜성의 경로를 추가하고 많은 혜성의 경로를 위와 아래에서 테이블을 관통합니다. 멀리 있고 대략 구형 저수지가 하나의 설명입니다. 그 모양은 궤도에서 추론됩니다.',
      "Vus d'en haut, les orbites planétaires ressemblent à des anneaux posés sur une table. Ajoutez les chemins des comètes de longue période et beaucoup percent le tableau d'en haut et d'en bas. Un réservoir éloigné, à peu près sphérique, est une explication. Sa forme est déduite des orbites.",
      'Visto desde arriba, las órbitas planetarias se asemejan a los anillos que yacen sobre una mesa. Agregue los caminos de los cometas de largo período y muchos perforan la mesa desde arriba y desde abajo. Un reservorio distante y áspero esférico es una explicación. Su forma se infiere de las órbitas.',
      'Von oben gesehen ähneln die planetarischen Umlaufbahnen auf einem Tisch liegenden Ringen. Fügen Sie die Pfade von Kometen mit langer Periode hinzu und viele durchbohren die Tabelle von oben und unten. Ein entferntes, grob sphärisches Reservoir ist eine Erklärung. Seine Form wird aus den Umlaufbahnen abgeleitet.',
    ],
  "At ten thousand astronomical units the acceleration due to the Sun is one hundred million times weaker than at Earth's orbit. A passing star pulls slightly differently on the Sun and on a distant icy object. The accumulated difference can change how close the object will come to the Sun. It spends most of its time far away.":
    [
      '天文単位の 1 万単位では、太陽による加速度は地球の軌道よりも 1 億倍弱くなっています。 通り過ぎる星は、太陽の下や遠くの氷の物体で、少し違った形で引っ張られます。 蓄積された差によって、物体が太陽に近づく程度が変わる可能性があります。 ほとんどの時間を遠く離れて過ごします。',
      '만 천문 단위에서 태양에 의한 가속도는 지구의 궤도보다 1억 배 약합니다. 지나가는 별은 태양과 먼 얼음 물체를 약간 다르게 당깁니다. 축적된 차이는 물체가 태양에 얼마나 가까이 오는지 변화시킬 수 있습니다. 그것은 대부분의 시간을 멀리 보냅니다.',
      "À dix mille unités astronomiques, l'accélération due au soleil est cent millions de fois plus faible qu'à l'orbite de la Terre. Une étoile qui passe tire légèrement différemment sur le soleil et sur un objet glacial lointain. La différence accumulée peut changer la proximité de l'objet au soleil. Il passe la plupart de son temps au loin.",
      'A diez mil unidades astronómicas la aceleración debida al Sol es cien millones de veces más débil que en la órbita de la Tierra. Una estrella que pasa tira un poco diferente sobre el sol y sobre un objeto helado distante. La diferencia acumulada puede cambiar qué tan cerca se acercará el objeto al sol. pasa la mayor parte de su tiempo lejos.',
      'Bei zehntausend astronomischen Einheiten ist die Beschleunigung durch die Sonne hundert Millionen Mal schwächer als in der Erdumlaufbahn. Ein vorbeiziehender Stern zieht etwas anders an der Sonne und an einem entfernten eisigen Objekt. Die kumulierte Differenz kann sich ändern, wie nahe das Objekt der Sonne kommt. Es verbringt die meiste Zeit weit weg.',
    ],
  'Near the Sun ice changes directly into gas and carries dust away. The solar wind affects charged particles and forms a relatively straight ion tail. Radiation pressure affects dust grains differently according to size and produces a curved dust tail. Neither tail reliably indicates the direction of motion.':
    [
      '太陽の近くでは、氷が直接ガスに変化し、ほこりを取り除きます。 太陽風は荷電粒子に影響を与え、比較的まっすぐなイオン テールを形成します。 放射圧力は、サイズによって粉塵に異なる影響を与え、湾曲したダスト テールを生成します。 どちらのテールも、動きの方向を確実に示しています。',
      '태양 근처에서 얼음은 직접 가스로 변하고 먼지를 운반합니다. 태양풍은 하전 입자에 영향을 미치고 비교적 직선적인 이온 꼬리를 형성합니다. 방사선 압력은 크기에 따라 먼지 입자에 다르게 영향을 미치며 휘어진 먼지 꼬리를 생성합니다. 어느 쪽 꼬리도 움직임의 방향을 확실하게 나타내지 않습니다.',
      "Près du soleil, la glace se transforme directement en gaz et évacue la poussière. Le vent solaire affecte les particules chargées et forme une queue d'ion relativement droite. La pression de rayonnement affecte les grains de poussière différemment selon la taille et produit une queue de poussière incurvée. Aucune des deux queues n'indique la direction du mouvement.",
      'Cerca del sol, el hielo se transforma directamente en gas y lleva el polvo. El viento solar afecta las partículas cargadas y forma una cola de iones relativamente recta. La presión de radiación afecta los granos de polvo de manera diferente según el tamaño y produce una cola de polvo curvada. Ninguna cola indica de forma fiable la dirección del movimiento.',
      'In der Nähe des Sonneneises wandelt sich direkt in Gas und transportiert Staub weg. Der Sonnenwind beeinflusst geladene Teilchen und bildet einen relativ geraden Ionenschwanz. Der Strahlendruck beeinflusst Staubkörner je nach Größe unterschiedlich und erzeugt einen gebogenen Staubschwanz. Kein Heck zeigt zuverlässig die Bewegungsrichtung an.',
    ],
  'The solar corona reaches millions of degrees. Electrons and nuclei move separately in a conducting plasma. Imagine a rotating garden sprinkler. Each drop moves outwards but together the drops trace a curve. The rotation of the Sun and the outward flow of plasma produce a spiral pattern in the magnetic field.':
    [
      '太陽コロナは数百万度に達します。 電子と核は、伝導プラズマで別々に移動します。 回転する庭のスプリンクラーを想像してみてください。 各ドロップは外側に移動しますが、ドロップが一緒になってカーブをトレースします。 太陽の回転とプラズマの外向きの流れは、磁場にスパイラル パターンを生成します。',
      '태양 코로나는 수백만 도에 도달합니다. 전자와 핵은 전도성 플라즈마에서 별도로 움직입니다. 회전하는 정원 스프링클러를 상상해보십시오. 각 방울은 바깥쪽으로 이동하지만 함께 드롭은 곡선을 추적합니다. 태양의 회전과 플라즈마의 바깥쪽 흐름은 자기장에서 나선형 패턴을 생성합니다.',
      "La couronne solaire atteint des millions de degrés. Les électrons et les noyaux se déplacent séparément dans un plasma conducteur. Imaginez un arroseur de jardin tournant. Chaque goutte se déplace vers l'extérieur, mais ensemble, les gouttes tracent une courbe. La rotation du soleil et le flux vers l'extérieur du plasma produisent un motif en spirale dans le champ magnétique.",
      'La corona solar alcanza millones de grados. Los electrones y los núcleos se mueven por separado en un plasma conductor. Imagine un rociador de jardín giratorio. Cada gota se mueve hacia afuera pero juntas las gotas trazan una curva. La rotación del sol y el flujo hacia afuera del plasma producen un patrón en espiral en el campo magnético.',
      'Die Sonnenkorona erreicht Millionen Grad. Elektronen und Kerne bewegen sich getrennt in einem leitenden Plasma. Stellen Sie sich einen rotierenden Gartensprinkler vor. Jeder Tropfen bewegt sich nach außen, aber zusammen verfolgen die Tropfen eine Kurve. Die Rotation der Sonne und der nach außen gerichtete Plasmastrom erzeugen ein spiralförmiges Muster im Magnetfeld.',
    ],
  "Earth's magnetic field is compressed on the sunward side and stretched into a tail behind us. When magnetic fields reconnect, energy can be stored and released. Electrons entering the upper atmosphere excite oxygen atoms. As these atoms return to lower energy states they can emit green light.":
    [
      '地球の磁場は太陽側で圧縮され、私たちの後ろの尾部に伸びています。 磁場が再接続されると、エネルギーを蓄えて解放することができます。 上層大気に入る電子は、酸素原子を励起します。 これらの原子が低エネルギー状態に戻ると、緑色の光を発することができます。',
      '지구의 자기장은 태양쪽으로 압축되어 우리 뒤의 꼬리로 뻗어 있습니다. 자기장이 다시 연결되면 에너지를 저장하고 방출할 수 있습니다. 상부 대기로 들어가는 전자는 산소 원자를 흥분시킵니다. 이 원자는 더 낮은 에너지 상태로 돌아감에 따라 녹색 빛을 방출할 수 있습니다.',
      "Le champ magnétique de la Terre est comprimé du côté du soleil et s'étire derrière nous. Lorsque les champs magnétiques se reconnectent, l'énergie peut être stockée et libérée. Les électrons entrant dans la haute atmosphère excitent les atomes d'oxygène. Au fur et à mesure que ces atomes reviennent à des états d'énergie plus faibles, ils peuvent émettre une lumière verte.",
      'El campo magnético de la Tierra está comprimido en el lado del sol y se estira en una cola detrás de nosotros. Cuando los campos magnéticos se vuelven a conectar, se puede almacenar y liberar energía. Los electrones que entran en la atmósfera superior excitan los átomos de oxígeno. A medida que estos átomos regresan a estados de energía más bajos, pueden emitir luz verde.',
      'Das Erdmagnetfeld wird auf der Sonnenseite zusammengedrückt und hinter uns zu einem Schwanz gestreckt. Wenn sich Magnetfelder wieder verbinden, kann Energie gespeichert und freigesetzt werden. Elektronen, die in die obere Atmosphäre gelangen, erregen Sauerstoffatome. Wenn diese Atome zu niedrigeren Energiezuständen zurückkehren, können sie grünes Licht emittieren.',
    ],
  'For aurora forecasts compare speed, density and magnetic field direction. Two streams of equal speed can have very different effects if one carries a persistent southward field. The photograph shows a different kind of experiment. Apollo astronauts exposed metal foil to collect solar wind ions for analysis on Earth.':
    [
      'Aurora 予測では、速度、密度、磁場の方向を比較してください。 同じ速度の 2 つのストリームは、永続的な南方のフィールドを持っている場合、非常に異なる効果をもたらす可能性があります。 写真は別の種類の実験を示しています。 アポロの宇宙飛行士は、金属ホイルを露出させて、地球上での分析のために太陽風イオンを収集しました。',
      '오로라 예측의 경우 속도, 밀도 및 자기장 방향을 비교합니다. 동일한 속도의 두 개 흐름은 지속적인 남쪽 필드를 운반하는 경우 매우 다른 효과를 가질 수 있습니다. 사진은 다른 종류의 실험을 보여줍니다. Apollo 우주비행사는 지구에서 분석을 위해 태양풍 이온을 수집하기 위해 금속 호일을 노출시켰습니다.',
      "Pour les prévisions d'Aurora, comparez la vitesse, la densité et la direction du champ magnétique. Deux flux de vitesse égale peuvent avoir des effets très différents si l'on porte un champ persistant vers le sud. La photographie montre un autre type d'expérience. Les astronautes d'Apollo ont exposé une feuille de métal pour collecter des ions solaires pour l'analyse sur Terre.",
      'Para los pronósticos de Aurora compare la velocidad, la densidad y la dirección del campo magnético. Dos corrientes de igual velocidad pueden tener efectos muy diferentes si uno lleva un campo persistente hacia el sur. La fotografía muestra un tipo diferente de experimento. Los astronautas de Apolo expusieron la lámina de metal para recolectar iones de viento solar para el análisis en la Tierra.',
      'Für Aurora-Vorhersagen vergleichen Geschwindigkeit, Dichte und Magnetfeldrichtung. Zwei Ströme gleicher Geschwindigkeit können sehr unterschiedliche Auswirkungen haben, wenn man ein persistentes Feld nach Süden trägt. Das Foto zeigt eine andere Art von Experiment. Apollo-Astronauten freiliegende Metallfolie, um Sonnenwindionen zur Analyse auf der Erde zu sammeln.',
    ],
  'Imagine someone waving from the Moon. By the time you see the hand it has moved. Your reply takes another interval to arrive. On Mars the delay is much longer and changes with the positions of both planets. Controllers cannot drive a rover like a toy car in real time.':
    [
      '月から手を振っている人を想像してみてください。 手が動いたのが見える頃には。 あなたの返信は、到着するまでに別の間隔が必要です。 火星では、遅延ははるかに長く、両方の惑星の位置によって変化します。 コントローラーは、おもちゃの車のようにリアルタイムでローバーを運転することはできません。',
      '누군가가 달에서 손을 흔들고 있다고 상상해보십시오. 손을 볼 때쯤이면 움직인다. 귀하의 회신이 도착하는 데 또 다른 간격이 걸립니다. 화성에서 지연은 훨씬 더 길고 두 행성의 위치에 따라 변경됩니다. 컨트롤러는 실시간으로 장난감 자동차처럼 로버를 운전할 수 없습니다.',
      "Imaginez quelqu'un qui agite de la lune. Au moment où vous voyez la main, elle a bougé. Votre réponse prend un autre intervalle pour arriver. Sur Mars, le délai est beaucoup plus long et change avec les positions des deux planètes. Les contrôleurs ne peuvent pas conduire un rover comme une voiture jouet en temps réel.",
      'Imagina a alguien saludando desde la luna. Para cuando veas la mano se ha movido. Su respuesta toma otro intervalo para llegar. En Marte el retraso es mucho más largo y cambia con las posiciones de ambos planetas. Los controladores no pueden conducir un rover como un coche de juguete en tiempo real.',
      'Stellen Sie sich jemanden vor, der vom Mond winkt. Wenn Sie die Hand sehen, hat sie sich bewegt. Ihre Antwort dauert ein weiteres Intervall, um anzukommen. Auf dem Mars ist die Verzögerung viel länger und ändert sich mit den Positionen beider Planeten. Controller können einen Rover wie ein Spielzeugauto in Echtzeit nicht fahren.',
    ],
  'The night sky is a photo album open at several dates. Sunlight is over eight minutes old. Light from Proxima Centauri is over four years old. Light from Andromeda is about two and a half million years old. A larger telescope gathers fainter light but cannot make it arrive sooner.':
    [
      'The Night Sky は、いくつかの日付で公開されているフォト アルバムです。 日光は 8 分を超えています。 プロキシマ ケンタウリからの光は 4 年以上経過しています。 アンドロメダからの光は約 250 万年前のものです。 より大きな望遠鏡はより薄い光を集めますが、より早く到着することはできません。',
      '밤하늘은 여러 날짜에 열리는 사진 앨범입니다. 햇빛은 8분이 넘었습니다. Proxima Centauri의 빛은 4년이 넘었습니다. 안드로메다의 빛은 약 250만 년 전입니다. 더 큰 망원경은 희미한 빛을 모으지만 더 빨리 도착할 수는 없습니다.',
      "The Night Sky est un album photo ouvert à plusieurs dates. La lumière du soleil a plus de huit minutes. La lumière de Proxima Centauri a plus de quatre ans. La lumière d'Andromède date d'environ deux millions et demi. Un télescope plus grand ramasse une lumière plus faible mais ne peut pas le faire arriver plus tôt.",
      'El cielo nocturno es un álbum de fotos abierto en varias fechas. La luz del sol tiene más de ocho minutos. La luz de Proxima Centauri tiene más de cuatro años. La luz de Andrómeda tiene unos dos millones y medio de años. Un telescopio más grande recoge la luz más débil pero no puede hacer que llegue antes.',
      'The Night Sky ist ein Fotoalbum, das zu mehreren Terminen geöffnet ist. Das Sonnenlicht ist über acht Minuten alt. Das Licht von Proxima Centauri ist über vier Jahre alt. Das Licht von Andromeda ist ungefähr zweieinhalb Millionen Jahre alt. Ein größeres Teleskop sammelt schwächeres Licht, kann es aber nicht früher ankommen.',
    ],
  'Apollo missions left reflectors with three perpendicular faces that return light towards its source. Observatories measure the round trip of laser pulses and correct for the atmosphere, Earth rotation and station position. One nanosecond of round trip time corresponds to about fifteen centimetres of distance in one direction.':
    [
      'アポロ ミッションでは、光源に向かって光を返す 3 つの垂直面を持つリフレクターが残されました。 天文台は、レーザー パルスの往復を測定し、大気、地球の回転、およびステーションの位置を補正します。 往復時間の 1 ナノ秒は、一方向の約 15 センチメートルの距離に相当します。',
      'Apollo Mission은 빛을 광원으로 돌려보내는 3개의 수직 면이 있는 반사경을 남겼습니다. 천문대는 레이저 펄스의 왕복을 측정하고 대기, 접지 회전 및 스테이션 위치를 수정합니다. 왕복 시간의 1 나노초는 한 방향으로 약 15센티미터의 거리에 해당합니다.',
      "Apollo Missions a laissé des réflecteurs avec trois faces perpendiculaires qui renvoient la lumière vers sa source. Les observatoires mesurent le aller-retour des impulsions laser et corrigent la position de la rotation de l'atmosphère, de la terre et de la station. Une nanoseconde de temps aller-retour correspond à environ quinze centimètres de distance dans une direction.",
      'Las misiones Apolo dejaron reflectores con tres caras perpendiculares que devuelven la luz hacia su fuente. Los observatorios miden el viaje de ida y vuelta de los pulsos láser y corrigen la atmósfera, la rotación de la tierra y la posición de la estación. Un nanosegundo del tiempo de ida y vuelta corresponde a unos quince centímetros de distancia en una dirección.',
      'Apollo-Missionen ließen Reflektoren mit drei senkrechten Gesichtern zurück, die das Licht in Richtung seiner Quelle zurückgeben. Observatorien messen die Rundfahrt von Laserpulsen und korrigieren die Atmosphäre, die Erdrotation und die Stationsposition. Eine Nanosekunde der Rücklaufzeit entspricht etwa fünfzehn Zentimeter Entfernung in eine Richtung.',
    ],
  'An old massive star resembles an onion with different nuclear reactions in different shells. Combining light nuclei can release energy. Near the iron group further fusion no longer supplies the necessary heat. An unstable core thousands of kilometres across can collapse into a compact object the size of a city.':
    [
      '古い巨大な星はタマネギに似ており、さまざまな殻でさまざまな核反応を起こしています。 軽い核を組み合わせると、エネルギーが放出されます。 鉄基の近くでは、さらに核融合によって必要な熱が供給されなくなります。 数千キロメートルの不安定なコアが、都市のサイズのコンパクトな物体に崩壊する可能性があります。',
      '오래된 거대한 별은 다른 껍질에서 서로 다른 핵 반응을 가진 양파와 비슷합니다. 가벼운 핵을 결합하면 에너지가 방출될 수 있습니다. 철 그룹 근처에서 추가 융합으로 더 이상 필요한 열을 공급하지 않습니다. 수천 킬로미터를 가로지르는 불안정한 코어는 도시 크기의 조밀한 물체로 붕괴될 수 있습니다.',
      "Une vieille étoile massive ressemble à un oignon avec différentes réactions nucléaires dans différentes coquilles. La combinaison de noyaux légers peut libérer de l'énergie. Près du groupe de fer, une fusion supplémentaire n'apporte plus la chaleur nécessaire. Un noyau instable à des milliers de kilomètres de travers peut s'effondrer en un objet compact de la taille d'une ville.",
      'Una vieja estrella masiva se parece a una cebolla con diferentes reacciones nucleares en diferentes caparazones. La combinación de núcleos de luz puede liberar energía. Cerca del grupo de hierro, la fusión adicional ya no suministra el calor necesario. Un núcleo inestable miles de kilómetros de ancho puede colapsar en un objeto compacto del tamaño de una ciudad.',
      'Ein alter massiver Stern ähnelt einer Zwiebel mit unterschiedlichen Kernreaktionen in verschiedenen Schalen. Die Kombination von leichten Kernen kann Energie freisetzen. In der Nähe der Eisengruppe liefert die weitere Fusion nicht mehr die notwendige Wärme. Ein instabiler Kern von Tausenden von Kilometern kann zu einem kompakten Objekt von der Größe einer Stadt zusammenfallen.',
    ],
  'In 1987 a star exploded in the Large Magellanic Cloud. Underground detectors recorded neutrinos hours before the first optical observations of the explosion. Neutrinos interact weakly and escape quickly. The shock must travel through the outer layers before light can escape easily. The signals start their journeys differently.':
    [
      '1987 年、大きなマゼラン雲の中で星が爆発しました。 地下検知器は、爆発の最初の光学観測の数時間前にニュートリノを記録しました。 ニュートリノは弱く相互作用し、すぐに逃げます。 光が簡単に逃げる前に、衝撃が外層を通過する必要があります。 信号は、旅の始まりが異なります。',
      '1987년에 큰 마젤란 구름에서 별이 폭발했습니다. 지하 탐지기는 폭발의 첫 번째 광학 관측 전에 중성미자 시간을 기록했습니다. 중성미자는 약하게 상호 작용하고 빠르게 탈출합니다. 충격은 빛이 쉽게 빠져나가기 전에 외부 층을 통해 이동해야 합니다. 신호는 여행을 다르게 시작합니다.',
      "En 1987, une étoile a explosé dans le grand nuage de Magellan. Les détecteurs souterrains ont enregistré des neutrinos quelques heures avant les premières observations optiques de l'explosion. Les neutrinos interagissent faiblement et s'échappent rapidement. Le choc doit traverser les couches extérieures avant que la lumière ne puisse s'échapper facilement. Les signaux démarrent leur voyage différemment.",
      'En 1987 estalló una estrella en la gran nube de Magallanes. Los detectores subterráneos registraron neutrinos horas antes de las primeras observaciones ópticas de la explosión. Los neutrinos interactúan débilmente y escapan rápidamente. El choque debe viajar a través de las capas exteriores antes de que la luz pueda escapar fácilmente. Las señales comienzan sus viajes de manera diferente.',
      '1987 explodierte ein Stern in der großen Magellanschen Wolke. Untergrunddetektoren zeichneten Stunden vor den ersten optischen Beobachtungen der Explosion Neutrinos auf. Neutrinos interagieren schwach und entkommen schnell. Der Stoß muss sich durch die äußeren Schichten bewegen, bevor das Licht leicht entweichen kann. Die Signale beginnen ihre Reisen anders.',
    ],
  'Radioactive nickel in the debris decays into cobalt and then iron, releasing energy that can sustain the glow. Centuries later a shock can still heat surrounding gas. Align photographs of the Crab Nebula from different years to measure the expansion of its filaments and estimate the date of the explosion.':
    [
      '破片中の放射性ニッケルはコバルトに崩壊し、次に鉄に分解され、輝きを維持できるエネルギーを放出します。 Centuries later a shock can still heat surrounding gas. 異なる年のカニ星雲の写真を揃えて、フィラメントの膨張を測定し、爆発の日付を推定します。',
      '파편의 방사성 니켈은 코발트와 철로 붕괴되어 빛을 지탱할 수 있는 에너지를 방출합니다. 수세기가 지난 후에도 충격은 여전히 주변 가스를 가열할 수 있습니다. 다른 연도의 게 성운 사진을 정렬하여 필라멘트의 확장을 측정하고 폭발 날짜를 추정하십시오.',
      "Le nickel radioactif dans les débris se décompose en cobalt puis en fer, libérant de l'énergie qui peut soutenir la lueur. Des siècles plus tard, un choc peut encore chauffer le gaz environnant. Alignez les photographies de la nébuleuse de Crabe de différentes années pour mesurer l'expansion de ses filaments et estimer la date de l'explosion.",
      'El níquel radiactivo en los escombros decae en cobalto y luego hierro, liberando energía que puede sostener el brillo. Siglos más tarde, un choque aún puede calentar el gas que rodea. Alinear fotografías de la Nebulosa del Cangrejo de diferentes años para medir la expansión de sus filamentos y estimar la fecha de la explosión.',
      'Radioaktives Nickel in den Trümmern zerfällt in Kobalt und dann in Eisen und setzt Energie frei, die den Glanz aufrechterhalten kann. Jahrhunderte später kann ein Schock noch das umgebende Gas erwärmen. Richten Sie Fotos des Krabbennebels aus verschiedenen Jahren aus, um die Ausdehnung seiner Filamente zu messen und das Datum der Explosion zu schätzen.',
    ],
  'Slide a small coin across a white paper disk. First contact, complete entry, the beginning of exit and final separation mark four instants. The longest path crosses the centre. A grazing passage ends sooner even at exactly the same speed.':
    [
      '小さなコインをホワイト ペーパー ディスクにスライドさせます。 最初の接触、完全な入力、終了の開始と最終的な分離は、4 つのインスタントを示します。 最長の道が中心を横切ります。 放牧路は、まったく同じ速度でも早く終わります。',
      '흰 종이 원반을 가로질러 작은 동전을 밀어 넣습니다. 첫 번째 접촉, 완전한 입력, 출구의 시작 및 최종 분리 표시 4 순간. 가장 긴 길은 중심을 가로지릅니다. 방목 통로는 정확히 같은 속도로도 더 빨리 끝납니다.',
      'Faites glisser une petite pièce sur un disque de papier blanc. Premier contact, entrée complète, début de sortie et séparation finale marque quatre instants. Le chemin le plus long traverse le centre. Un passage de pâturage se termine plus tôt même à exactement la même vitesse.',
      'Deslice una pequeña moneda a través de un disco de papel blanco. Primer contacto, entrada completa, inicio de salida y separación final marca cuatro instantes. El camino más largo cruza el centro. Un pasaje de pastoreo termina antes incluso a la misma velocidad.',
      'Schieben Sie eine kleine Münze über eine weiße Papierplatte. Erster Kontakt, vollständiger Einstieg, Ausgangsbeginn und endgültige Trennung markieren vier Augenblicke. Der längste Weg durchquert das Zentrum. Eine Weidepassage endet auch bei exakt gleicher Geschwindigkeit früher.',
    ],
  'From Earth only Mercury and Venus can normally pass in front of the Sun as planets. Their orbits are tilted. A transit requires alignment near the intersection of orbital planes. Sunspots also appear dark. In a sequence of pictures the motion of a round planetary outline helps distinguish it from a spot.':
    [
      '地球からは、通常、水星と金星だけが惑星として太陽の前を通過できます。 彼らの軌道は傾いています。 トランジットは、軌道面の交差点付近で整列する必要があります。 黒点も暗く見えます。 一連の写真では、円形の惑星の輪郭の動きは、それをスポットと区別するのに役立ちます。',
      '지구에서 오직 수성과 금성만이 일반적으로 행성으로 태양 앞에서 지나갈 수 있습니다. 그들의 궤도는 기울어져 있습니다. 통과는 궤도면의 교차점 근처에서 정렬이 필요합니다. 흑점도 어둡게 보입니다. 일련의 그림에서 둥근 행성 윤곽의 움직임은 반점과 구별하는 데 도움이 됩니다.',
      "De la Terre, seuls Mercure et Vénus peuvent normalement passer devant le Soleil en tant que planètes. Leurs orbites sont inclinées. Un transit nécessite un alignement près de l'intersection des plans orbitaux. Les taches solaires semblent également sombres. Dans une séquence d'images, le mouvement d'un contour planétaire rond aide à le distinguer d'un point.",
      'Desde la Tierra, solo Mercurio y Venus pueden pasar normalmente frente al Sol como planetas. Sus órbitas están inclinadas. Un tránsito requiere una alineación cerca de la intersección de los planos orbitales. Las manchas solares también aparecen oscuras. En una secuencia de imágenes, el movimiento de un contorno planetario redondo ayuda a distinguirlo de un punto.',
      'Von der Erde aus können normalerweise nur Quecksilber und Venus als Planeten vor der Sonne passieren. Ihre Umlaufbahnen sind geneigt. Ein Transit erfordert eine Ausrichtung in der Nähe des Schnittpunkts von Orbitalebenen. Sonnenflecken erscheinen ebenfalls dunkel. In einer Folge von Bildern hilft die Bewegung eines runden Planetenumrisses, ihn von einem Fleck zu unterscheiden.',
    ],
  'In the eighteenth century observers timed Venus from widely separated sites. They saw slightly different paths across the Sun, just as a nearby finger shifts against the background when you alternate eyes. A known baseline and parallax help determine the scale of the Solar System. Use paper or archival images and never stare at the Sun.':
    [
      '18 世紀のオブザーバーは、大きく離れた場所から金星のタイミングを合わせました。 目を交互にすると、近くの指が背景に向かって移動するのと同じように、彼らは太陽の上でわずかに異なる経路を見ました。 既知のベースラインとパララックスは、太陽系の規模を決定するのに役立ちます。 紙やアーカイブの画像を使用し、太陽を見つめないでください。',
      '18세기에 관찰자들은 광범위하게 분리된 장소에서 금성을 시간을 정했습니다. 눈이 번갈아 가며 주변 손가락이 배경으로 이동하는 것처럼 태양을 가로질러 약간 다른 경로를 보았습니다. 알려진 기준선과 시차는 태양계의 규모를 결정하는 데 도움이 됩니다. 종이나 아카이브 이미지를 사용하고 태양을 응시하지 마십시오.',
      "Au XVIIIe siècle, les observateurs ont chronométré Vénus à partir de sites largement séparés. Ils ont vu des chemins légèrement différents à travers le soleil, tout comme un doigt à proximité se déplace sur l'arrière-plan lorsque vous alternez les yeux. Une ligne de base et une parallaxe connues aident à déterminer l'échelle du système solaire. Utilisez du papier ou des images d'archives et ne regardez jamais le soleil.",
      'En el siglo XVIII, los observadores cronometraron Venus desde sitios muy separados. Vieron caminos ligeramente diferentes a través del sol, justo cuando un dedo cercano se desplaza contra el fondo cuando alternas los ojos. Una línea de base conocida y un paralaje ayudan a determinar la escala del sistema solar. Use papel o imágenes de archivo y nunca mire al sol.',
      'Im 18. Jahrhundert haben Beobachter die Venus von weit getrennten Standorten zeitlich festgelegt. Sie sahen leicht unterschiedliche Wege über die Sonne, genau wie sich ein Finger in der Nähe gegen den Hintergrund bewegt, wenn Sie die Augen abwechseln. Eine bekannte Grundlinie und Parallaxe helfen dabei, den Umfang des Sonnensystems zu bestimmen. Verwenden Sie Papier- oder Archivbilder und starren Sie niemals in die Sonne.',
    ],
  'Put two counters on concentric tracks for Earth and Mars. Move Earth faster. At equal intervals draw a line from Earth through Mars and extend it towards a distant background. Near the time Earth overtakes Mars the direction briefly reverses even though both counters keep moving forwards.':
    [
      '地球と火星の同心円状のトラックに 2 つのカウンターを置きます。 地球をより速く移動させます。 等間隔で、地球から火星を通って線を引き、それを遠くの背景に向かって伸ばします。 地球が火星を追い越す時間の近くで、両方のカウンターが前進し続けているにもかかわらず、火星の方向が一時的に逆になります。',
      '지구와 화성의 동심 트랙에 두 개의 카운터를 놓습니다. 지구를 더 빨리 움직입니다. 같은 간격으로 화성을 통해 지구에서 선을 그려 먼 배경으로 확장합니다. 지구가 화성을 추월할 즈음에 두 카운터가 계속 전진하고 있음에도 불구하고 방향이 잠시 반전됩니다.',
      "Mettez deux compteurs sur des pistes concentriques pour la Terre et Mars. Déplacez la Terre plus rapidement. À intervalles égaux, tracez une ligne de la Terre à Mars et l'étend vers un arrière-plan lointain. Près du temps que la Terre dépasse Mars, la direction s'inverse brièvement, même si les deux compteurs continuent d'avancer.",
      'Pon dos fichas en pistas concéntricas para la Tierra y Marte. mover la tierra más rápido. A intervalos iguales, dibuja una línea desde la Tierra a través de Marte y la extiende hacia un fondo distante. Cerca del momento en que la Tierra se adelanta a Marte, la dirección se invierte brevemente, aunque ambos contadores siguen avanzando.',
      'Setzen Sie zwei Zähler auf konzentrische Spuren für Erde und Mars. Bewege die Erde schneller. Zeichnen Sie in gleichen Abständen eine Linie von der Erde durch den Mars und strecken Sie sie in Richtung eines entfernten Hintergrunds. In der Nähe der Zeit, die die Erde überholt, kehrt die Richtung kurz um, obwohl sich beide Zähler vorwärts bewegen.',
    ],
  'The tilted orbit of Mars can turn its apparent path into a loop or hook over several months. Near each turn Mars almost stops relative to the stars. Use a nearby bright star as a reference and record their angular separation each night. A week reveals more than a few minutes.':
    [
      '火星の傾斜した軌道は、見かけの経路を数か月かけてループまたはフックに変えることができます。 ターンごとに、火星は星に対してほぼ停止します。 近くの明るい星を参照として使用し、毎晩その角度分離を記録します。 1 週間で数分以上が明らかになります。',
      '화성의 기울어진 궤도는 몇 달에 걸쳐 겉보기 경로를 고리 또는 고리로 바꿀 수 있습니다. 각 회전 근처에서 화성은 별에 비해 거의 멈춥니다. 근처의 밝은 별을 참조로 사용하고 매일 밤 각진 분리를 기록하십시오. 일주일은 몇 분 이상을 공개합니다.',
      "L'orbite inclinée de Mars peut transformer son chemin apparent en boucle ou s'accrocher sur plusieurs mois. Près de chaque tour, Mars s'arrête presque par rapport aux étoiles. Utilisez une étoile brillante à proximité comme référence et enregistrez leur séparation angulaire chaque nuit. Une semaine révèle plus de quelques minutes.",
      'La órbita inclinada de Marte puede convertir su camino aparente en un bucle o gancho durante varios meses. Cerca de cada turno Marte casi se detiene en relación con las estrellas. Use una estrella brillante cercana como referencia y registre su separación angular cada noche. Una semana revela más de unos pocos minutos.',
      'Die geneigte Umlaufbahn des Mars kann seinen scheinbaren Weg über mehrere Monate in eine Schlaufe oder einen Haken verwandeln. In der Nähe jeder Kurve hält der Mars relativ zu den Sternen fast an. Verwenden Sie einen nahe gelegenen hellen Stern als Referenz und zeichnen Sie jede Nacht ihre Winkeltrennung auf. Eine Woche zeigt mehr als ein paar Minuten.',
    ],
  'Some oppositions are closer than others. Mars often looks larger near an opposition close to its nearest point to the Sun. Altitude also matters. Light from a low planet crosses more air. A steady night with Mars high in the sky can reveal more detail than the exact night of opposition.':
    [
      '一部の反対は、他の反対よりも近いものです。 火星は、太陽に最も近い点に近い反対側の近くで、より大きく見えることがよくあります。 高度も重要です。 低い惑星からの光は、より多くの空気を横切ります。 火星が空高く舞い降りる安定した夜は、反対の夜よりも詳細を明らかにすることができます。',
      '일부 반대는 다른 반대보다 가깝습니다. 화성은 종종 태양에 가장 가까운 지점에 가까운 반대 근처에서 더 크게 보입니다. 고도도 중요합니다. 낮은 행성의 빛은 더 많은 공기를 가로지릅니다. 하늘 높이 화성이 높은 꾸준한 밤은 반대의 정확한 밤보다 더 세부 사항을 드러낼 수 있습니다.',
      "Certaines oppositions sont plus proches que d'autres. Mars semble souvent plus grande près d'une opposition proche de son point le plus proche du soleil. L'altitude compte également. La lumière d'une planète basse traverse plus d'air. Une nuit régulière avec Mars haut dans le ciel peut révéler plus de détails que la nuit exacte de l'opposition.",
      'Algunas oposiciones están más cerca que otras. Marte a menudo parece más grande cerca de una oposición cerca de su punto más cercano al sol. La altitud también importa. La luz de un planeta bajo cruza más aire. Una noche constante con Marte en lo alto del cielo puede revelar más detalles que la noche exacta de la oposición.',
      'Einige Gegensätze sind näher als andere. Der Mars sieht in der Nähe einer Opposition in der Nähe des nächstgelegenen Sonnenpunkts oft größer aus. Auch die Höhe ist wichtig. Licht von einem niedrigen Planeten kreuzt mehr Luft. Eine ruhige Nacht mit Mars hoch am Himmel kann mehr Details offenbaren als die genaue Nacht der Opposition.',
    ],
  'Place a small ball between a lamp and a white wall. The darkest region sees none of the lamp. This is the umbra. The surrounding penumbra sees part of the lamp. Move the ball towards the light. With a large enough luminous surface the umbra can end at a point before reaching the wall.':
    [
      'ランプと白い壁の間に小さなボールを置きます。 最も暗い領域にはランプが見えません。 これがアンブラです。 周囲の半影はランプの一部を認識しています。 ボールを光に向かって動かします。 十分に明るい表面があれば、アンブラは壁に到達する前にある時点で終わることができます。',
      '램프와 흰색 벽 사이에 작은 공을 놓습니다. 가장 어두운 지역은 램프를 보지 못합니다. 이것이 움브라입니다. 주변의 반감기는 램프의 일부를 봅니다. 공을 빛 쪽으로 움직입니다. 충분히 큰 발광 표면으로 움브라는 벽에 도달하기 전에 한 지점에서 끝날 수 있습니다.',
      "Placez une petite boule entre une lampe et un mur blanc. La région la plus sombre ne voit aucune de la lampe. C'est l'ombre. La pénombre environnante voit une partie de la lampe. Déplacez la balle vers la lumière. Avec une surface lumineuse suffisamment grande, l'ombre peut se terminer à un point avant d'atteindre le mur.",
      'Coloque una pequeña bola entre una lámpara y una pared blanca. La región más oscura no ve nada de la lámpara. Esta es la Umbra. La penumbra circundante ve parte de la lámpara. Mueve la pelota hacia la luz. Con una superficie luminosa lo suficientemente grande, la umbra puede terminar en un punto antes de llegar a la pared.',
      'Legen Sie eine kleine Kugel zwischen eine Lampe und eine weiße Wand. Die dunkelste Region sieht keine der Lampe. Das ist die Umbra. Das umgebende Halbschatten sieht einen Teil der Lampe. Bewege den Ball in Richtung Licht. Mit einer ausreichend großen Leuchtfläche kann der Umbra an einem Punkt enden, bevor er die Wand erreicht.',
    ],
  'The Sun has about four hundred times the diameter of the Moon and is roughly four hundred times as far away. Their angular sizes are therefore similar but not identical. A more distant Moon can leave a ring even when perfectly centred. Observers at different distances from the shadow axis see different amounts covered.':
    [
      '太陽は月の直径の約 400 倍で、約 400 倍の距離にあります。 したがって、それらの角度サイズは似ていますが、同一ではありません。 より遠い月は、完全に中心にある場合でもリングを離れることができます。 影の軸から異なる距離にいる観察者は、さまざまな量がカバーされていることを確認します。',
      '태양은 달의 지름이 약 400배이며 약 400배 떨어져 있습니다. 따라서 각 크기는 유사하지만 동일하지는 않습니다. 더 먼 달은 완벽하게 중심이 되어 있어도 고리를 남길 수 있습니다. 그림자 축에서 다른 거리에 있는 관찰자는 적용되는 다른 양을 봅니다.',
      "Le soleil a environ quatre cents fois le diamètre de la lune et est environ quatre cents fois plus éloigné. Leurs tailles angulaires sont donc similaires mais pas identiques. Une lune plus éloignée peut laisser un anneau même lorsqu'il est parfaitement centré. Les observateurs à différentes distances de l'axe des ombres voient différentes quantités couvertes.",
      'El sol tiene unas cuatrocientas veces el diámetro de la luna y está aproximadamente cuatrocientas veces más lejos. Sus tamaños angulares son, por lo tanto, similares pero no idénticos. Una luna más distante puede dejar un anillo incluso cuando está perfectamente centrado. Los observadores a diferentes distancias del eje de sombra ven diferentes cantidades cubiertas.',
      'Die Sonne hat ungefähr das Vierhundertfache des Mondes und ist ungefähr vierhundert Mal so weit entfernt. Ihre Winkelgrößen sind daher ähnlich, aber nicht identisch. Ein entfernterer Mond kann einen Ring verlassen, selbst wenn er perfekt zentriert ist. Beobachter in unterschiedlichen Abständen von der Schattenachse sehen unterschiedliche Beträge.',
    ],
  'For safe projection turn your back to the Sun. Let sunlight pass through a tiny hole in one card and look only at the image on another card. Gaps between leaves can also project many crescents on the ground. Never look through the hole at the Sun. Ordinary sunglasses do not protect your eyes for solar viewing.':
    [
      '太陽に背を向け、厚紙の小さな穴を通った光をもう一枚の紙に映し、その像だけを見ます。木漏れ日が三日月の形になることもあります。穴から太陽をのぞいてはいけません。普通のサングラスでは目を守れません。',
      '태양을 등지고 종이에 뚫은 작은 구멍으로 햇빛이 통과하게 한 뒤 다른 종이에 맺힌 상만 보세요. 나뭇잎 틈으로도 초승달 모양이 비칠 수 있습니다. 구멍으로 태양을 직접 보면 안 됩니다. 일반 선글라스로는 눈을 보호할 수 없습니다.',
      "Pour une projection sûre, tournez le dos au soleil. Laissez passer la lumière du soleil à travers un petit trou dans une carte et ne regardez que l'image sur une autre carte. Les écarts entre les feuilles peuvent également projeter de nombreux croissants sur le sol. Ne regardez jamais à travers le trou au soleil. Les lunettes de soleil ordinaires ne protègent pas vos yeux pour la visualisation solaire.",
      'Para una proyección segura, dele la espalda al sol. Deje que la luz del sol pase a través de un pequeño agujero en una tarjeta y mire solo la imagen en otra tarjeta. Las brechas entre las hojas también pueden proyectar muchas medias lunas en el suelo. Nunca mires a través del agujero al sol. Las gafas de sol ordinarias no protegen sus ojos para la visualización solar.',
      'Für eine sichere Projektion wenden Sie sich der Sonne zuwenden. Lassen Sie das Sonnenlicht durch ein winziges Loch in einer Karte gehen und schauen Sie nur auf das Bild auf einer anderen Karte. Lücken zwischen den Blättern können auch viele Halbmonde auf dem Boden projizieren. Schau niemals durch das Loch in der Sonne. Gewöhnliche Sonnenbrillen schützen Ihre Augen nicht für die Sonnenbeobachtung.',
    ],
  'From Earth the Moon darkens during a total lunar eclipse. From the Moon you would see Earth covering the Sun with a red rim around it. Sunlight passes obliquely through our atmosphere. It is as if sunrises and sunsets around Earth were projected onto the Moon together.':
    [
      '地球から、月食が全身で暗くなります。 月からは、地球が太陽を覆い、周囲に赤い縁で覆われているのが見えます。 私たちの大気の中を太陽光が斜めに通過します。 地球の周りの日の出と日没が一緒に月に投影されたかのようです。',
      '지구에서 달은 개기월식 동안 어두워집니다. 달에서 당신은 지구 주위에 붉은 테두리로 태양을 덮고 있는 지구를 볼 것입니다. 햇빛은 우리의 대기를 비스듬히 통과합니다. 마치 지구 주변의 일출과 일몰이 달에 함께 투영된 것과 같습니다.',
      "De la Terre, la lune s'assombrit lors d'une éclipse lunaire totale. De la lune, vous verriez la Terre recouvrir le soleil d'un bord rouge autour d'elle. La lumière du soleil traverse obliquement notre atmosphère. C'est comme si les levers de soleil et les couchers de soleil sur la Terre étaient projetés ensemble sur la lune.",
      'De la Tierra la luna se oscurece durante un eclipse lunar total. Desde la luna verías la tierra cubriendo el sol con un borde rojo a su alrededor. La luz del sol pasa oblicuamente a través de nuestra atmósfera. Es como si los amaneceres y atardeceres alrededor de la Tierra se proyectaran juntos en la luna.',
      'Von der Erde verdunkelt sich der Mond während einer totalen Mondfinsternis. Vom Mond aus würde man die Erde mit einem roten Rand um sie herum sehen. Das Sonnenlicht geht schräg durch unsere Atmosphäre. Es ist, als ob Sonnenaufgänge und Sonnenuntergänge um die Erde zusammen auf den Mond projiziert wurden.',
    ],
  'During a total solar eclipse the lunar umbra sweeps a narrow path across Earth. During a total lunar eclipse the entire Moon enters the shadow of Earth. Observers far apart can see the same phase wherever the Moon is above the horizon and skies are clear. Lunar eclipses are safe to watch directly.':
    [
      '皆既日食の間、月面下傘は地球を横切る狭い道を一掃します。 月食の間、月全体が地球の影に入ります。 オブザーバーは、月が地平線上にあり、空が澄んでいるところならどこでも同じ位相を見ることができます。 月食は安全に直接見ることができます。',
      '개기일식 동안 달의 움브라는 지구를 가로지르는 좁은 길을 휩쓸고 있습니다. 월식이 진행되는 동안 전체 달이 지구의 그림자에 들어갑니다. 멀리 떨어져 있는 관찰자들은 달이 지평선 위에 있고 하늘이 맑은 곳에서 같은 위상을 볼 수 있습니다. 월식은 직접 볼 수 있습니다.',
      "Au cours d'une éclipse solaire totale, l'ombre lunaire balaie un chemin étroit à travers la Terre. Au cours d'une éclipse lunaire totale, la lune entière pénètre dans l'ombre de la Terre. Les observateurs éloignés peuvent voir la même phase là où la lune est au-dessus de l'horizon et le ciel est dégagé. Les éclipses lunaires sont sûres à regarder directement.",
      'Durante un eclipse solar total, la umbra lunar recorre un camino estrecho a través de la Tierra. Durante un eclipse lunar total, toda la luna entra en la sombra de la Tierra. Los observadores muy separados pueden ver la misma fase dondequiera que la luna esté sobre el horizonte y los cielos estén despejados. Los eclipses lunares son seguros para ver directamente.',
      'Während einer totalen Sonnenfinsternis fegt die Mondumbra einen schmalen Weg über die Erde. Während einer totalen Mondfinsternis tritt der gesamte Mond in den Schatten der Erde. Beobachter, die weit voneinander entfernt sind, können dieselbe Phase überall dort sehen, wo sich der Mond über dem Horizont befindet und der Himmel klar ist. Mondfinsternisse lassen sich sicher direkt beobachten.',
    ],
  'Draw a circle every ten minutes and mark the craters crossed by the shadow edge. Compare entry and exit to estimate time inside the umbra. The shade of red also varies. Dust and aerosols change the amount of light transmitted through the atmosphere, especially after major volcanic eruptions.':
    [
      '10 分ごとに円を描き、影の端を越えたクレーターをマークします。 アンブラ内の時間の見積もりと入口と終了を比較してください。 赤の色合いも異なります。 ほこりやエアロゾルは、大気中の光の量を変化させます。特に大規模な火山の噴火の後です。',
      '10분마다 원을 그리고 그림자 가장자리가 교차하는 분화구를 표시하십시오. 움브라 내부의 시간을 추정하기 위해 진입과 퇴장을 비교하십시오. 빨간색의 음영도 다양합니다. 먼지와 에어로졸은 특히 화산 폭발이 발생한 후 대기를 통해 전달되는 빛의 양을 변화시킵니다.',
      "Dessinez un cercle toutes les dix minutes et marquez les cratères croisés par le bord de l'ombre. Comparez l'entrée et la sortie pour estimer le temps à l'intérieur de l'Umbra. La nuance de rouge varie également. La poussière et les aérosols modifient la quantité de lumière transmise par l'atmosphère, en particulier après des éruptions volcaniques majeures.",
      'Dibuja un círculo cada diez minutos y marca los cráteres cruzados por el borde de la sombra. Compare la entrada y la salida para estimar el tiempo dentro de la umbra. El tono de rojo también varía. El polvo y los aerosoles cambian la cantidad de luz transmitida a través de la atmósfera, especialmente después de grandes erupciones volcánicas.',
      'Zeichnen Sie alle zehn Minuten einen Kreis und markieren Sie die von der Schattenkante gekreuzten Krater. Vergleichen Sie Ein- und Ausgang, um die Zeit innerhalb der Umbra zu schätzen. Auch der Rotton variiert. Staub und Aerosole verändern die Lichtmenge, die durch die Atmosphäre übertragen wird, insbesondere nach schweren Vulkanausbrüchen.',
    ],
  'For a uniform stellar disk and a full transit, the dip is approximately the squared radius ratio. Real models account for limb darkening, spots and grazing transits.':
    [
      '恒星面の明るさが一様で、惑星全体が星の手前を通るとき、減光率は半径比の二乗にほぼ等しくなります。実際には周縁減光、黒点、縁をかすめる通過の影響も考慮します。',
      '별 표면이 균일하고 행성 전체가 별 앞을 지나면 밝기 감소율은 반지름 비의 제곱과 비슷합니다. 실제로는 주변 감광, 흑점, 가장자리를 스치는 경로도 고려합니다.',
      'Si le disque est uniforme et le transit complet, la baisse de luminosité vaut environ le carré du rapport des rayons. Les modèles tiennent aussi compte de l’assombrissement au bord, des taches et des transits rasants.',
      'Con un disco uniforme y un tránsito completo, la caída es aproximadamente el cuadrado del cociente de radios. Los modelos incluyen el oscurecimiento del limbo, las manchas y los tránsitos rasantes.',
      'Bei gleichmäßig heller Sternscheibe und vollständigem Transit entspricht der Lichtverlust ungefähr dem Quadrat des Radienverhältnisses. Modelle berücksichtigen auch Randverdunkelung, Flecken und streifende Transite.',
    ],
  'Expansion stretched this afterglow into microwaves. Today it has a temperature near 2.7 K. Tiny variations preserve information about density fluctuations that later grew into cosmic structure.':
    [
      '宇宙の膨張で光の波長はマイクロ波まで伸び、現在の温度は約2.7 Kです。わずかな温度差には銀河や銀河団に成長した密度のゆらぎが刻まれています。',
      '우주 팽창으로 빛의 파장이 마이크로파 영역까지 늘어났고 오늘날 온도는 약 2.7 K입니다. 미세한 온도 차이는 훗날 은하와 은하단으로 자란 밀도 요동을 보여 줍니다.',
      'L’expansion a étiré ce rayonnement jusque dans les micro-ondes. Sa température actuelle est voisine de 2,7 K. Les faibles écarts de température gardent la trace des variations de densité qui ont donné naissance aux galaxies et aux amas.',
      'La expansión estiró la radiación hasta las microondas. Su temperatura actual ronda los 2,7 K. Las pequeñas diferencias de temperatura conservan las fluctuaciones de densidad que dieron origen a galaxias y cúmulos.',
      'Die Expansion dehnte die Strahlung bis in den Mikrowellenbereich. Heute beträgt ihre Temperatur rund 2,7 K. Kleine Temperaturunterschiede verraten die Dichteschwankungen, aus denen Galaxien und Galaxienhaufen entstanden.',
    ],
}))
  phrases.set(key, row)
