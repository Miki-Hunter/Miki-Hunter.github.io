const guestWords = `
nav|留言板|Guestbook|掲示板|방명록|Livre d’or|Firmas|Gästebuch
title|星际留言板|Cosmic Guestbook|星空の掲示板|별빛 방명록|Livre d’or cosmique|Libro de visitas cósmico|Kosmisches Gästebuch
intro|在同一片星空下，分享你看到的宇宙。|One sky, many perspectives. Share your view of the universe.|同じ空の下、あなたの見た宇宙を語りましょう。|같은 하늘 아래, 여러분이 만난 우주를 들려주세요.|Sous le même ciel, partagez votre regard sur l’Univers.|Bajo el mismo cielo, comparte tu visión del universo.|Unter demselben Himmel – teile deinen Blick ins All.
map|全球星光地图|World of starlight|世界の星明かり|세계 별빛 지도|Carte des étoiles du monde|Mapa mundial de estrellas|Weltkarte der Sterne
desc|星光代表自愿展示的国家或地区，位置为示意。点击星光筛选留言。|Stars mark shared regions, never exact locations. Select one to filter.|星は公開された国・地域の目安です。選択すると絞り込めます。|별은 공개한 국가·지역을 나타냅니다. 별을 눌러 필터링하세요.|Les étoiles indiquent des régions approximatives. Sélectionnez une étoile pour filtrer.|Las estrellas indican regiones aproximadas. Selecciona una para filtrar.|Sterne zeigen freigegebene Regionen, keine genauen Orte. Zum Filtern auswählen.
posts|留言|Messages|投稿|메시지|Messages|Mensajes|Beiträge
regions|国家与地区|Regions|国・地域|국가 및 지역|Régions|Regiones|Regionen
all|全球|Worldwide|すべて|전 세계|Monde entier|Todo el mundo|Weltweit
new|写留言|Write a message|投稿する|글 남기기|Écrire|Escribir|Eintrag schreiben
nickname|昵称|Nickname|ニックネーム|닉네임|Pseudo|Apodo|Spitzname
message|你想对世界说什么？|What would you tell the world?|世界へメッセージを|세계에 전할 이야기|Votre message au monde|Tu mensaje al mundo|Deine Nachricht an die Welt
avatar|选择星球|Choose a world|天体を選ぶ|천체 선택|Choisir un astre|Elige un astro|Himmelskörper wählen
share|公开 IP 所属国家或地区，在地图上点亮一颗星|Show my IP country/region and light a star on the map|IP の国・地域を公開し星を灯す|IP 국가·지역을 공개하고 별 밝히기|Afficher la région de mon IP et allumer une étoile|Mostrar la región de mi IP y encender una estrella|IP-Region zeigen und einen Stern setzen
privacy|我同意自动审核后公开昵称和内容。为防滥用，完整 IP 加密保存约 7 天，仅管理员可见。点赞使用逐条去重标识。请勿留下联系方式。|I agree to publish my nickname and message after automated review. For abuse prevention, my encrypted IP is admin-only for about 7 days. Likes use a per-post identifier. No contact details, please.|自動審査後の名前と投稿の公開に同意します。不正防止のためIPは暗号化され管理者のみ約7日閲覧可能です。いいねは投稿別の識別子で管理します。連絡先は書かないでください。|자동 검토 후 닉네임과 내용 공개에 동의합니다. 악용 방지를 위해 암호화된 IP는 관리자만 약 7일간 볼 수 있습니다. 좋아요는 글별 식별자를 사용합니다. 연락처는 적지 마세요.|J’accepte la publication après modération automatique. Pour prévenir les abus, mon IP chiffrée est réservée à la modération pendant environ 7 jours. Les mentions J’aime utilisent un identifiant par message. Sans coordonnées personnelles.|Acepto publicar apodo y mensaje tras la revisión automática. Para prevenir abusos, solo el administrador verá mi IP cifrada durante unos 7 días. Los votos usan un identificador por mensaje. No publiques datos de contacto.|Ich stimme der Veröffentlichung nach automatischer Prüfung zu. Zum Schutz vor Missbrauch ist meine verschlüsselte IP ca. 7 Tage nur für die Moderation sichtbar. Likes nutzen eine Kennung pro Beitrag. Keine Kontaktdaten angeben.
send|发送留言|Post message|投稿する|등록|Publier|Publicar|Absenden
published|已自动发布，其他地区可能需要约 45 秒更新。|Published. Other regions may take 45 seconds to update.|公開しました。反映まで約45秒かかる場合があります。|게시되었습니다. 반영에 약 45초 걸릴 수 있습니다.|Publié. Mise à jour sous 45 secondes.|Publicado. Puede tardar 45 segundos.|Veröffentlicht. Aktualisierung in ca. 45 Sekunden.
sent|已转入人工复核，通过后将公开。|Received. Your message will appear after approval.|審査後に公開されます。|검토 후 공개됩니다.|Reçu. Publication après validation.|Recibido. Se publicará tras la revisión.|Eingegangen. Erscheint nach Freigabe.
empty|这里还没有公开留言。来点亮第一颗星吧。|No public messages here yet. Light the first star.|まだ公開投稿がありません。最初の星を灯しましょう。|아직 공개 글이 없습니다. 첫 별을 밝혀 주세요.|Aucun message publié. Allumez la première étoile.|Sin mensajes públicos. Enciende la primera estrella.|Noch keine Einträge. Setze den ersten Stern.
reply|回复|Reply|返信|답글|Répondre|Responder|Antworten
like|喜欢|Like|いいね|좋아요|J’aime|Me gusta|Gefällt mir
more|更多留言|More messages|もっと見る|더 보기|Voir plus|Ver más|Mehr laden
cancel|取消|Cancel|キャンセル|취소|Annuler|Cancelar|Abbrechen
verify|请完成人机验证|Complete verification|認証してください|인증을 완료하세요|Effectuez la vérification|Completa la verificación|Bitte bestätigen
invalid|请检查昵称和正文长度|Check nickname and message length|名前と本文の長さを確認|글자 수 확인|Vérifiez la longueur|Revisa la longitud|Länge prüfen
rate|每分钟 1 条，每 24 小时 3 条。回复也可能已满。|One per minute, three per 24 h. Thread may also be full.|1分1件、24時間3件まで。返信上限の場合もあります。|분당 1개, 24시간 3개까지입니다. 답글이 가득 찼을 수 있습니다.|Un par minute, trois par 24 h. Fil peut-être complet.|Uno por minuto, tres por 24 h. El hilo puede estar lleno.|Ein Beitrag pro Minute, drei in 24 h. Eventuell ist der Thread voll.
quota|当前额度已满，请稍后再试|Budget reached. Try later.|上限に達しました。後でお試しください。|한도에 도달했습니다. 나중에 다시 시도하세요.|Limite atteinte. Réessayez plus tard.|Límite alcanzado. Inténtalo más tarde.|Limit erreicht. Bitte später versuchen.
offline|暂时无法连接，请刷新重试|Unavailable. Please reload.|再読み込みしてください|새로고침하세요|Veuillez actualiser|Vuelve a cargar la página|Bitte neu laden
denied|请求未获许可|Request denied|アクセス拒否|요청 거부|Accès refusé|Acceso denegado|Zugriff verweigert
reload|刷新|Refresh|更新|새로고침|Actualiser|Actualizar|Aktualisieren
ip|IP 属地|IP region|IP 地域|IP 지역|Région IP|Región IP|IP-Region
`
  .trim()
  .split('\n')
  .reduce((d, line) => {
    const [k, ...v] = line.split('|')
    d[k] = v
    return d
  }, {})
const g = (k) => (guestWords[k] || guestWords.offline)[Object.keys(languages).indexOf(lang)]
