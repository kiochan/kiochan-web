import "server-only";
import { type ReportLocale, reportLocales } from "@/lib/report-locale";
import {
  cosplayPractices as practices,
  practiceSources as references,
  regionalPracticeCases,
  cosplayObservation as study,
} from "./site";

const culture = study.cultureReview;
const argumentsReview = study.argumentAnalysis;
const hypotheses = study.findings;
const evidence = study.evidence;

const editions = new Map<string, readonly [string, string, string, string]>([
  [
    "Riding in costume",
    [
      "穿装乘车",
      "コスプレでの乗車",
      "Fahrt im Kostüm",
      "코스프레 복장으로 승차",
    ],
  ],
  [
    "Entry and changing",
    ["入场与换装", "入場と更衣", "Einlass und Umziehen", "입장과 환복"],
  ],
  [
    "Taking and sharing photos",
    [
      "拍摄与发布",
      "撮影と公開",
      "Fotografieren und Veröffentlichen",
      "촬영과 게시",
    ],
  ],
  [
    "Use of shared space",
    [
      "公共空间的使用",
      "共用スペースの利用",
      "Nutzung gemeinsamer Flächen",
      "공용 공간 이용",
    ],
  ],
  [
    references.chengdu.label,
    [
      "上游新闻采访，澎湃新闻转载（2024）",
      "上游新聞の取材・澎湃新聞転載（2024年）",
      "Shangyou News bei The Paper (2024)",
      "상유신문 취재·펑파이신문 전재 (2024)",
    ],
  ],
  [
    regionalPracticeCases.chengdu.title,
    ["成都地铁", "成都地下鉄", "Metro Chengdu", "청두 지하철"],
  ],
  [
    regionalPracticeCases.chengdu.text,
    [
      "2024 年 8 月，成都地铁在答复市民时说，穿动漫服饰不在禁止行为之列。工作人员接受上游新闻采访时，建议避免用可能影响其他乘客的夸张妆容或服饰。",
      "2024年8月、成都地下鉄は市民への回答で、アニメ衣装の着用は乗車禁止事項に含まれないと説明した。上游新聞の取材には、他の乗客の迷惑になるような派手な化粧や服装を控えてほしいと答えた。",
      "Im August 2024 erklärte die Metro Chengdu auf eine Bürgereingabe, Anime-Kleidung zähle nicht zu den Ausschlussgründen. Im Gespräch mit Shangyou News riet das Personal von aufwendiger Schminke oder Kleidung ab, die andere Fahrgäste stören könnte.",
      "2024년 8월 청두 지하철은 시민 질의에 애니메이션 의상이 탑승 금지 사유에 해당하지 않는다고 답했다. 직원은 상유신문에 다른 승객에게 불편을 줄 수 있는 과한 분장이나 의상은 자제해 달라고 말했다.",
    ],
  ],
  [
    references.xian.label,
    [
      "华商报大风新闻采访（2024）",
      "華商報の取材（2024年）",
      "Interview der Huashang Daily (2024)",
      "화상보 인터뷰 (2024)",
    ],
  ],
  [
    regionalPracticeCases.xian.title,
    ["西安地铁", "西安地下鉄", "Metro Xi’an", "시안 지하철"],
  ],
  [
    regionalPracticeCases.xian.text,
    [
      "2024 年 1 月，西安地铁工作人员告诉华商报记者，乘客可以穿汉服或 Cosplay 服饰乘车，要留意服饰有无尖锐配件，以及是否影响其他乘客的安全。",
      "2024年1月、西安地下鉄の職員は華商報の取材に、漢服やコスプレ衣装で乗車できると回答した。注意点として、とがった装飾や他の乗客の安全を挙げた。",
      "Im Januar 2024 teilte das Personal der Metro Xi’an der Huashang Daily mit, dass Fahrgäste in Hanfu oder Cosplay mitfahren können. Es verwies auf spitze Accessoires und die Sicherheit anderer Fahrgäste.",
      "2024년 1월 시안 지하철 직원은 화상보에 한푸나 코스프레 의상을 입고 탈 수 있다고 답했다. 뾰족한 장식과 다른 승객의 안전을 주의할 점으로 꼽았다.",
    ],
  ],
  [
    references.guangzhou.label,
    [
      "广州市交通运输局 · 乘客守则",
      "広州市交通運輸局・乗客規則",
      "Verkehrsamt Guangzhou · Fahrgastordnung",
      "광저우시 교통운수국 · 승객 수칙",
    ],
  ],
  [
    regionalPracticeCases.guangzhou.title,
    [
      "广州城市轨道交通",
      "広州の都市鉄道",
      "Stadtbahn Guangzhou",
      "광저우 도시철도",
    ],
  ],
  [
    regionalPracticeCases.guangzhou.text,
    [
      "广州 2024 年版乘客守则适用于车站出入口、站台和车厢等区域。第十三条第九项涉及面具及容易引起不适、恐慌的妆容或装扮。第十二条第十项另行要求拍摄电影、电视剧、广告等须经运营方同意。",
      "広州の2024年版乗客規則は駅の出入口、ホーム、車内などに適用される。第13条第9号は仮面や不快感・恐怖を招きやすい化粧・服装を扱う。映画・ドラマ・広告などの撮影には第12条第10号で事業者の同意を求める。",
      "Guangzhous Fahrgastordnung von 2024 gilt unter anderem für Zugänge, Bahnsteige und Wagen. Art. 13 Nr. 9 behandelt Masken sowie Schminke oder Kleidung, die Unbehagen oder Angst auslösen können. Film-, Serien- und Werbedrehs erfordern nach Art. 12 Nr. 10 die Zustimmung des Betreibers.",
      "광저우의 2024년 승객 수칙은 역 출입구와 승강장, 객차 등에 적용된다. 제13조 9항은 가면 및 불쾌감이나 공포를 일으킬 수 있는 분장·복장을 다룬다. 제12조 10항은 영화·드라마·광고 촬영 등에 운영사 동의를 요구한다.",
    ],
  ],
  [
    references.shenzhen.label,
    [
      "深圳市交通运输局 · 两家运营方答复（2023）",
      "深圳市交通運輸局・2社の回答（2023年）",
      "Verkehrsamt Shenzhen · Antworten beider Betreiber (2023)",
      "선전시 교통운수국 · 두 운영사의 답변 (2023)",
    ],
  ],
  [
    regionalPracticeCases.shenzhen.title,
    [
      "深圳地铁车站",
      "深圳の地下鉄駅",
      "Metrostationen in Shenzhen",
      "선전 지하철역",
    ],
  ],
  [
    regionalPracticeCases.shenzhen.text,
    [
      "2023 年 3 月，深圳市交通运输局转述了两家运营方对在车站公共区域拍照的答复：深圳地铁运营集团要求先咨询车站人员；港铁（深圳）要求使用专业设备者主动向站控室报备。双方都要求关闭闪光灯，并避免影响列车瞭望和开关门。",
      "2023年3月、深圳市交通運輸局は駅の公共エリアでの個人撮影について2社の回答を掲載した。深圳地下鉄は駅員への相談を、港鉄深圳は専門機材の使用者に駅の管理室への申告を求めた。両社ともフラッシュを使わず、前方確認やドア操作を妨げないことを条件とした。",
      "Im März 2023 verwies die Metro Shenzhen für private Fotos in öffentlichen Stationsbereichen an das Personal. MTR Shenzhen bat Nutzer professioneller Ausrüstung, sich bei der Stationsleitstelle zu melden. Beide verlangten, ohne Blitz zu arbeiten und Sicht und Türbetrieb frei zu halten.",
      "2023년 3월 선전시 교통운수국은 역 공용 구역에서의 개인 촬영에 대한 두 운영사의 답을 공개했다. 선전 지하철은 직원에게 먼저 문의하고, MTR 선전은 전문 장비 이용 시 역 관제실에 알리라고 했다. 두 회사 모두 플래시 사용과 열차 시야·출입문 작동 방해를 금했다.",
    ],
  ],
  [
    references.hangzhou.label,
    [
      "中国国际动漫节入场须知，杭州网转载（2026）",
      "主催者の入場案内・杭州網転載（2026年）",
      "Einlasshinweise des Festivals bei Hangzhou.com (2026)",
      "행사 입장 안내·항저우망 전재 (2026)",
    ],
  ],
  [
    regionalPracticeCases.hangzhou.title,
    [
      "杭州 · 中国国际动漫节",
      "杭州・中国国際動漫節",
      "Hangzhou · Chinesisches Zeichentrick- und Animationsfestival",
      "항저우 · 중국국제애니메이션페스티벌",
    ],
  ],
  [
    regionalPracticeCases.hangzhou.text,
    [
      "2026 年 6 月，中国国际动漫节在白马湖举办的品牌展示交流活动要求特殊着装观众先走服装审核通道。需要调整衣装的观众可以在入口的指定区域换装。",
      "2026年6月、白馬湖で開かれた同フェスの展示交流イベントでは、特別な衣装での来場者は入場前に衣装審査レーンを通った。衣装の調整用に入口に更衣場所が設けられた。",
      "Bei der Ausstellung am Baima-See im Juni 2026 mussten Gäste in besonderer Kleidung vor dem Einlass eine Kostümkontrolle passieren. Für Anpassungen stand am Eingang ein Umkleidebereich bereit.",
      "2026년 6월 바이마후 전시 행사에서는 특수 복장 관람객이 입장 전 의상 심사 통로를 거쳐야 했다. 주최 측은 의상을 조정할 수 있도록 입구에 환복 공간을 마련했다.",
    ],
  ],
  [
    references.beijing.label,
    [
      "北京环球度假区 · Cosplay 入园问答",
      "ユニバーサル北京リゾート・仮装入園FAQ",
      "Universal Beijing Resort · Cosplay-FAQ",
      "유니버설 베이징 리조트 · 코스프레 FAQ",
    ],
  ],
  [
    regionalPracticeCases.beijing.title,
    [
      "北京 · 北京环球度假区",
      "北京・ユニバーサル北京リゾート",
      "Peking · Universal Beijing Resort",
      "베이징 · 유니버설 베이징 리조트",
    ],
  ],
  [
    regionalPracticeCases.beijing.text,
    [
      "北京环球度假区在回答游客能否穿 Cosplay 入园时，明确禁止可能让其他游客误以为穿着者是工作人员或演职人员的服装。这是度假区的入园要求。",
      "リゾートのFAQでは、他の来園者がスタッフや出演者と見間違えるおそれのある服装での入園を認めていない。対象はリゾートの来園者である。",
      "In seiner Cosplay-FAQ untersagt das Resort seinen Gästen Kleidung, in der sie mit Personal oder Darstellern verwechselt werden könnten. Die Regel betrifft den Einlass ins Resort.",
      "리조트는 코스프레 관련 안내에서 다른 방문객이 직원이나 공연자로 오인할 수 있는 복장을 금지한다. 리조트에 입장하는 방문객에게 적용되는 규정이다.",
    ],
  ],
  [
    references.hongkong.label,
    [
      "香港动漫电玩节 · 2025 年 Cosplayer 登记证（PDF）",
      "香港動漫電玩節・2025年登録証（PDF）",
      "ACGHK · Cosplay-Pass 2025 (PDF)",
      "홍콩 애니콤 · 2025 코스플레이어 등록증 (PDF)",
    ],
  ],
  [
    regionalPracticeCases.hongkong.title,
    [
      "香港 · 动漫电玩节",
      "香港・動漫電玩節",
      "Hongkong · Ani-com & Games Hong Kong",
      "홍콩 · 애니콤 앤드 게임스",
    ],
  ],
  [
    regionalPracticeCases.hongkong.text,
    [
      "香港动漫电玩节 2025 年的 Cosplayer 登记证要求持证人入场时出示官方角色图，并展示服装或已完成的装扮。持证人可以使用更衣室。",
      "2025年の香港動漫電玩節では、コスプレイヤー登録証で入場する際、公式キャラクター画像と衣装を提示するか、衣装を着用して公式画像を提示する必要があった。登録証で更衣室も利用できた。",
      "Für den Cosplay-Pass 2025 verlangte die ACGHK am Einlass ein offizielles Charakterbild. Das Kostüm durfte vorgezeigt oder bereits getragen werden. Der Pass umfasste den Zugang zur Umkleide.",
      "2025년 홍콩 애니콤에서 코스플레이어 등록증으로 입장하려면 공식 캐릭터 이미지와 의상을 제시해야 했다. 의상을 이미 입고 와도 됐고, 등록증으로 탈의실을 이용할 수 있었다.",
    ],
  ],
  [
    regionalPracticeCases.tokyoConvention.title,
    [
      "东京 · Comic Market 108",
      "東京・コミックマーケット108",
      "Tokio · Comic Market 108",
      "도쿄 · 코믹마켓 108",
    ],
  ],
  [
    regionalPracticeCases.tokyoConvention.text,
    [
      "Comic Market 108 要求参加者穿便装往返会场，在指定更衣室换装。主办方提醒，直接穿角色服到场可能被拒绝入场。",
      "コミックマーケット108では普段着で来場・帰宅し、指定更衣室で着替えることが求められた。コスプレのまま来場すると入場を断られる場合があった。",
      "Comic Market verlangte für An- und Abreise Alltagskleidung und für den Kostümwechsel die vorgesehenen Umkleiden. Wer bereits im Kostüm erschien, konnte am Einlass abgewiesen werden.",
      "코믹마켓 108은 사복으로 오가고 지정 탈의실에서 갈아입도록 했다. 이미 의상을 입고 도착하면 입장이 거절될 수 있다고 안내했다.",
    ],
  ],
  [
    regionalPracticeCases.nagoyaEvents.title,
    [
      "名古屋 · 两场活动，两种乘车要求",
      "名古屋・同じ市内でも異なる移動ルール",
      "Nagoya · Zwei Veranstaltungen, zwei Anreiseregeln",
      "나고야 · 같은 도시의 서로 다른 이동 지침",
    ],
  ],
  [
    regionalPracticeCases.nagoyaEvents.text,
    [
      "Meicos 请穿装乘坐公共交通的参加者披上外套、遮盖道具，并服从站务人员指引。同城鹤舞公园的 acosta! 禁止参加者穿装搭乘公共列车或巴士，但明确允许乘出租车。",
      "メイコスはコスプレで公共交通を使う場合、上着を羽織る、道具を覆うなどの配慮と駅係員の指示に従うことを求める。同じ名古屋でも鶴舞公園のacosta!は衣装での電車・路線バス利用を禁じ、タクシーは認めている。",
      "Meicos bittet bei Fahrten im Kostüm um eine Jacke, abgedeckte Requisiten und Rücksicht auf Anweisungen des Stationspersonals. Bei acosta! im Tsuruma-Park sind öffentliche Züge und Busse im Kostüm für Teilnehmende untersagt, Taxis ausdrücklich erlaubt.",
      "메이코스는 코스프레 차림으로 대중교통을 이용할 때 겉옷을 걸치고 소품을 가리며 역무원의 안내를 따르라고 한다. 같은 도시의 쓰루마 공원 acosta!는 참가자의 코스프레 차림 전철·노선버스 이용을 금하지만 택시는 허용한다.",
    ],
  ],
  [
    references.toyako.label,
    [
      "洞爷湖漫画动画节 · 穿装与摄影",
      "TOYAKOマンガ・アニメフェスタ・コスプレと撮影",
      "TOYAKO-Festival · Cosplay und Fotografie",
      "도야호 페스타 · 코스프레와 촬영",
    ],
  ],
  [
    regionalPracticeCases.toyako.title,
    [
      "北海道 · 洞爷湖温泉街",
      "北海道・洞爺湖温泉街",
      "Hokkaido · Thermalviertel am Tōya-See",
      "홋카이도 · 도야호 온천가",
    ],
  ],
  [
    regionalPracticeCases.toyako.text,
    [
      "洞爷湖漫画动画节允许参加者穿装在温泉街拍照、到餐饮店用餐。地图未列入的酒店和私人住宅等不在开放范围。拍人前要征得本人同意，上网发布还要说明用途并获得许可。",
      "洞爺湖のTMAFでは衣装のまま温泉街で撮影や食事ができる。マップにないホテルや民家などは対象外。人物撮影は本人の許可を取り、ネット公開も説明した上で許可を得る。",
      "Beim TOYAKO-Festival können Teilnehmende im Kostüm im Thermalviertel fotografieren und essen gehen. Nicht aufgeführte Hotels und Privathäuser sind ausgenommen. Vor Aufnahmen ist die Person zu fragen. Für eine Veröffentlichung im Netz muss sie informiert werden und zustimmen.",
      "도야호 만화·애니메이션 페스타는 온천가에서 코스프레 차림으로 촬영과 식사를 허용한다. 지도에 없는 호텔이나 개인 주택 등은 제외된다. 인물 촬영 전에는 당사자에게 동의를 구하고, 온라인에 올릴 때도 설명한 뒤 허락을 받아야 한다.",
    ],
  ],
  [
    references.osaka.label,
    [
      "日本 Cosplay 委员会 · 大阪活动规则",
      "日本コスプレ委員会・大阪イベント規約",
      "Japan Cosplay Committee · Regeln der Veranstaltung",
      "일본 코스프레 위원회 · 오사카 행사 규정",
    ],
  ],
  [
    regionalPracticeCases.osaka.title,
    [
      "泉佐野 · Osaka Night Gateway",
      "泉佐野・OSAKA NIGHT GATEWAY",
      "Izumisano · Osaka Night Gateway",
      "이즈미사노 · 오사카 나이트 게이트웨이",
    ],
  ],
  [
    regionalPracticeCases.osaka.text,
    [
      "日本 Cosplay 委员会准许自驾并在活动附近停车的参加者穿装到场。往返均请勿穿装乘电车或巴士；如要穿装乘出租车，应直接询问出租车公司。",
      "日本コスプレ委員会は近隣駐車場を使う自家用車でのコスプレ来場を認める。往復とも衣装での電車・バス利用を控え、タクシーは衣装で乗れるか事業者に直接確認するよう案内する。",
      "Das Japan Cosplay Committee erlaubt die Ankunft im Kostüm im eigenen Auto bei Nutzung eines nahen Parkplatzes. Für Hin- und Rückfahrt sollen Teilnehmende im Kostüm weder Zug noch Bus nutzen. Bei Taxis sollen sie vorher beim Unternehmen nachfragen.",
      "일본 코스프레 위원회는 주변 주차장을 이용하는 자가용 참가자가 의상을 입고 오는 것을 허용한다. 오갈 때 의상을 입고 전철이나 버스를 타지 말고, 택시는 해당 업체에 미리 확인하라고 안내한다.",
    ],
  ],
  [
    references.hakata.label,
    [
      "JR 博多城 · 2025 活动条款（PDF）",
      "JR博多シティ・2025年参加規約（PDF）",
      "JR Hakata City · Teilnahmebedingungen 2025 (PDF)",
      "JR 하카타시티 · 2025 참가 규정 (PDF)",
    ],
  ],
  [
    regionalPracticeCases.hakata.title,
    [
      "福冈 · JR 博多城",
      "福岡・JR博多シティ",
      "Fukuoka · JR Hakata City",
      "후쿠오카 · JR 하카타시티",
    ],
  ],
  [
    regionalPracticeCases.hakata.text,
    [
      "2025 年博多站的 Cosplay City Hakata 要求参加者在会场换装，离场前换回便装。即使在同一座车站商业设施内，也只有活动列明的商店允许穿装进入。",
      "2025年のコスプレcity博多では、会場で着替え、衣装のまま退場することはできなかった。駅ビル内でも衣装で入店できたのは対象店舗に限られた。",
      "Bei Cosplay City Hakata 2025 mussten Teilnehmende sich vor Ort umziehen und in Alltagskleidung gehen. Selbst im selben Bahnhofskomplex durften sie im Kostüm nur die aufgeführten Geschäfte betreten.",
      "2025년 코스프레 시티 하카타 참가자는 현장에서 환복하고 사복으로 퇴장해야 했다. 같은 역 건물 안에서도 의상을 입고 들어갈 수 있는 곳은 지정된 점포뿐이었다.",
    ],
  ],
  [
    regionalPracticeCases.chigasaki.title,
    [
      "神奈川 · 茅崎车辆停放场",
      "神奈川・茅ケ崎の車両留置施設",
      "Kanagawa · Abstellanlage Chigasaki",
      "가나가와 · 지가사키 차량 유치장",
    ],
  ],
  [
    regionalPracticeCases.chigasaki.text,
    [
      "JR 东日本为 2026 年 2 月的 Cosplay 活动开设了预约方案，允许参加者在调车列车驶入车辆停放场途中从车内拍照。许可限定于这次预约行程。",
      "JR東日本は2026年2月のコスプレイベントで、入換車両で留置施設へ移動する間に車内撮影ができるプランを販売した。許可の対象は予約した行程だった。",
      "Für eine Cosplay-Veranstaltung im Februar 2026 bot JR East ein buchbares Programm an, das Fotos im Rangierzug auf der Fahrt in die Abstellanlage erlaubte. Die Erlaubnis galt für diese gebuchte Fahrt.",
      "JR동일본은 2026년 2월 코스프레 행사에서 차량 유치장으로 이동하는 입환 열차 안에서 촬영할 수 있는 예약 프로그램을 마련했다. 허용 범위는 해당 예약 여정이었다.",
    ],
  ],
  [
    references.sanDiego.label,
    [
      "圣迭戈 MTS · Comic-Con 乘车指南",
      "サンディエゴMTS・Comic-Con乗車案内",
      "MTS San Diego · Fahrgastinfo zur Comic-Con",
      "샌디에이고 MTS · 코믹콘 교통 안내",
    ],
  ],
  [
    regionalPracticeCases.sanDiego.title,
    [
      "美国 · 圣迭戈轻轨与巴士",
      "米国・サンディエゴのトロリーとバス",
      "USA · Stadtbahn und Busse in San Diego",
      "미국 · 샌디에이고 트롤리와 버스",
    ],
  ],
  [
    regionalPracticeCases.sanDiego.text,
    [
      "圣迭戈都会运输系统在 Comic-Con 乘车指南中欢迎穿角色服的乘客。车上禁带真武器及仿制武器；工作人员判断道具不安全时，可要求乘客下车。",
      "サンディエゴのMTSはComic-Con向けの乗車案内で、コスプレ姿の乗客を歓迎している。車内への本物・模造の武器の持ち込みは禁じ、危険な小道具を持つ乗客に降車を求めることがある。",
      "Der Verkehrsverbund MTS heißt im Comic-Con-Leitfaden Fahrgäste im Kostüm willkommen. Echte Waffen und Nachbildungen sind an Bord untersagt. Bei gefährlichen Requisiten kann das Personal Fahrgäste zum Aussteigen auffordern.",
      "샌디에이고 MTS는 코믹콘 교통 안내에서 코스프레 차림의 승객을 환영한다. 실제 무기와 모형 무기는 차내 반입이 금지되며, 소품이 위험하다고 판단되면 직원이 하차를 요구할 수 있다.",
    ],
  ],
  [
    references.paris.label,
    [
      "巴黎 Japan Expo · 安检与更衣室",
      "Japan Expo Paris・保安検査と更衣室",
      "Japan Expo Paris · Sicherheitskontrolle und Umkleiden",
      "파리 재팬 엑스포 · 보안 검색 및 탈의실",
    ],
  ],
  [
    regionalPracticeCases.paris.title,
    [
      "法国 · 巴黎 Japan Expo",
      "フランス・Japan Expo Paris",
      "Frankreich · Japan Expo Paris",
      "프랑스 · 파리 재팬 엑스포",
    ],
  ],
  [
    regionalPracticeCases.paris.text,
    [
      "巴黎 Japan Expo 为服装行李超出入场尺寸限制的观众在安检前设置更衣室。观众可以先穿上服装、寄存行李，再通过安检。",
      "パリのJapan Expoは、衣装の荷物が持込サイズを超える来場者のため、手荷物検査の前に更衣室を設けている。着替えて荷物を預けてから検査に進める。",
      "Auf der Japan Expo Paris können Gäste mit zu großen Kostümtaschen vor der Sicherheitskontrolle eine Umkleide nutzen. Dann geben sie das Gepäck ab und gehen in ihrem Kostüm durch die Kontrolle.",
      "파리 재팬 엑스포는 의상 가방이 반입 허용 크기를 넘는 관람객을 위해 보안 검색대 앞에 탈의실을 둔다. 옷을 갈아입고 짐을 맡긴 뒤 검색을 받을 수 있다.",
    ],
  ],
  [
    references.london.label,
    [
      "伦敦动漫游戏展 · 摄影问答",
      "London Anime & Gaming Con・撮影FAQ",
      "London Anime & Gaming Con · Foto-FAQ",
      "런던 애니메이션·게임 콘 · 촬영 안내",
    ],
  ],
  [
    regionalPracticeCases.london.title,
    [
      "英国 · 伦敦动漫游戏展",
      "英国・ロンドンAnime & Gaming Con",
      "Vereinigtes Königreich · London Anime & Gaming Con",
      "영국 · 런던 애니메이션·게임 콘",
    ],
  ],
  [
    regionalPracticeCases.london.text,
    [
      "伦敦动漫游戏展要求，给个人或一组人拍特写前要先问对方；合影、拥抱或其他身体接触也要先征得同意。",
      "ロンドンの主催者は、個人やグループをアップで撮る前に許可を取るよう求める。一緒にポーズをとること、ハグなどの身体接触も事前に確認する。",
      "Die Londoner Veranstaltung verlangt, Einzelpersonen oder Gruppen vor einer Nahaufnahme zu fragen. Auch vor gemeinsamen Posen, Umarmungen oder sonstigem Körperkontakt sollen Gäste erst die Zustimmung einholen.",
      "런던 행사에서는 개인이나 단체를 가까이서 촬영하기 전에 허락을 구해야 한다. 함께 포즈를 취하거나 포옹 등 신체 접촉을 할 때도 먼저 물어야 한다.",
    ],
  ],
  [
    references.leipzig.label,
    [
      "莱比锡展览公司 · 观众问答",
      "ライプツィヒ見本市・来場者FAQ",
      "Leipziger Messe · FAQ für Besucher",
      "라이프치히 박람회 · 관람객 FAQ",
    ],
  ],
  [
    regionalPracticeCases.leipzig.title,
    [
      "德国 · 莱比锡漫画展",
      "ドイツ・ライプツィヒManga Comic Con",
      "Deutschland · Manga Comic Con Leipzig",
      "독일 · 라이프치히 망가 코믹콘",
    ],
  ],
  [
    regionalPracticeCases.leipzig.text,
    [
      "莱比锡漫画展要求摄影者在拍人前说明用途、询问本人。要公开发布照片，还须取得被摄者的明确许可。",
      "ライプツィヒの主催者は人物撮影の前に用途を説明し、本人に確認するよう求める。写真の公開には被写体の明示的な許可が必要。",
      "Die Leipziger Messe bittet darum, den Zweck der Aufnahme zu erklären und die Person vor dem Fotografieren zu fragen. Für die Veröffentlichung ist ihre ausdrückliche Erlaubnis einzuholen.",
      "라이프치히 행사 안내는 인물 촬영 전 용도를 설명하고 당사자의 동의를 구하도록 한다. 사진을 공개하려면 당사자의 명시적인 허락이 필요하다.",
    ],
  ],
  [
    references.comicWorld.label,
    [
      "Comic World · 会场摄影问答",
      "Comic World・撮影FAQ",
      "Comic World · Foto-FAQ",
      "코믹월드 · 행사장 촬영 FAQ",
    ],
  ],
  [
    regionalPracticeCases.comicWorld.title,
    [
      "韩国 · Comic World",
      "韓国・Comic World",
      "Südkorea · Comic World",
      "한국 · 코믹월드",
    ],
  ],
  [
    regionalPracticeCases.comicWorld.text,
    [
      "韩国 Comic World 要求在会场内指定区域拍摄。拍 Coser 前必须先获本人同意；普通大堂及室外区域均不属于活动摄影区。",
      "韓国のComic Worldは撮影場所を屋内の指定エリアに限り、コスプレイヤーを撮るには事前に本人の同意を求める。一般ロビーや屋外はイベントの撮影エリアに含まれない。",
      "Comic World verweist Fotografen auf ausgewiesene Innenbereiche. Vor einer Aufnahme ist die Zustimmung der kostümierten Person einzuholen. Allgemeine Foyers und Außenbereiche gehören nicht zu den Fotozonen.",
      "코믹월드는 행사장 안의 지정 구역에서 촬영하도록 안내한다. 코스어를 촬영하려면 당사자의 사전 동의를 받아야 한다. 일반 로비와 야외 공간은 행사 촬영 구역에서 제외된다.",
    ],
  ],
  [
    references.singapore.label,
    [
      "新加坡 Comic Con · 服装规则",
      "Singapore Comic Con・衣装ルール",
      "Singapore Comic Con · Kostümregeln",
      "싱가포르 코믹콘 · 의상 규정",
    ],
  ],
  [
    regionalPracticeCases.singapore.title,
    [
      "新加坡 · Singapore Comic Con",
      "シンガポール・Singapore Comic Con",
      "Singapur · Singapore Comic Con",
      "싱가포르 · 싱가포르 코믹콘",
    ],
  ],
  [
    regionalPracticeCases.singapore.text,
    [
      "新加坡 Comic Con 要求军事或警察主题服装带有可辨识的扮装标记，方便公众识别。面具或头盔遮住面部时，工作人员可能要求摘下。",
      "シンガポールのSGCCは軍・警察風の衣装に仮装と分かる目印を付けるよう求める。顔を隠すマスクやヘルメットは、スタッフに外すよう求められることがある。",
      "Die SGCC bittet bei Kostümen im Militär- oder Polizeistil um ein Merkmal, das sie als Verkleidung erkennbar macht. Das Personal kann verlangen, eine gesichtsverdeckende Maske oder einen Helm abzunehmen.",
      "싱가포르 코믹콘은 군복이나 경찰복을 본뜬 의상에 코스튬임을 알아볼 수 있는 표식을 넣도록 안내한다. 얼굴을 가리는 마스크나 헬멧은 직원이 벗어 달라고 할 수 있다.",
    ],
  ],
  [
    references.montreal.label,
    [
      "Otakuthon 2026 · 聚会规则",
      "Otakuthon 2026・交流会規約",
      "Otakuthon 2026 · Regeln für Meetups",
      "오타쿠톤 2026 · 모임 규정",
    ],
  ],
  [
    regionalPracticeCases.montreal.title,
    [
      "加拿大 · 蒙特利尔 Otakuthon",
      "カナダ・モントリオールOtakuthon",
      "Kanada · Otakuthon Montréal",
      "캐나다 · 몬트리올 오타쿠톤",
    ],
  ],
  [
    regionalPracticeCases.montreal.text,
    [
      "蒙特利尔 Otakuthon 2026 允许粉丝组织的 Cosplay 聚会在集合点停留最多一小时。即使在预约时段内，只要影响通行，工作人员也可要求小组移位。",
      "モントリオールのOtakuthon 2026では、ファン主催のコスプレ交流会に集合場所を最長1時間割り当てた。通行を妨げれば時間内でもスタッフが移動を求めることができた。",
      "Bei Otakuthon 2026 durften von Fans organisierte Cosplay-Treffen einen Treffpunkt bis zu einer Stunde nutzen. Behinderte eine Gruppe den Durchgang, konnte das Personal sie auch innerhalb ihrer Zeit zum Weitergehen auffordern.",
      "몬트리올 오타쿠톤 2026에서 팬이 주최한 코스프레 모임은 집결 장소를 최대 한 시간 이용할 수 있었다. 통행에 지장을 주면 배정 시간 안이라도 직원이 이동을 요청할 수 있었다.",
    ],
  ],
  [
    references.australia.label,
    [
      "Supanova · 摄影问答",
      "Supanova・撮影FAQ",
      "Supanova · Foto-FAQ",
      "수파노바 · 촬영 FAQ",
    ],
  ],
  [
    regionalPracticeCases.australia.title,
    [
      "澳大利亚 · Supanova 动漫游戏展",
      "オーストラリア・Supanova",
      "Australien · Supanova Comic Con & Gaming",
      "호주 · 수파노바 코믹콘",
    ],
  ],
  [
    regionalPracticeCases.australia.text,
    [
      "澳大利亚 Supanova 允许手持设备进行非商业摄影，拍摄 Coser 要先获本人同意。三脚架、摄影背景等影棚式布置不在许可范围内。",
      "オーストラリアのSupanovaは手持ち機材による非商用撮影を認め、コスプレイヤーの撮影前に本人の許可を求める。三脚や背景幕などのスタジオ設営は認めていない。",
      "Supanova erlaubt nichtkommerzielle Aufnahmen mit der Kamera in der Hand. Wer Cosplayer fotografiert, soll vorher fragen. Studioaufbauten mit Stativen oder Hintergründen sind ausgeschlossen.",
      "호주 수파노바는 휴대용 카메라로 비상업적 사진을 찍는 것을 허용하며 코스플레이어 촬영 전 본인에게 허락을 구하도록 한다. 삼각대나 배경막 같은 스튜디오식 설치는 허용되지 않는다.",
    ],
  ],
  [
    references.brazil.label,
    [
      "CCXP 2026 · Cosplay 设施",
      "CCXP 2026・コスプレ設備",
      "CCXP 2026 · Cosplay-Ausstattung",
      "CCXP 2026 · 코스프레 시설",
    ],
  ],
  [
    regionalPracticeCases.brazil.title,
    [
      "巴西 · 圣保罗 CCXP",
      "ブラジル・サンパウロCCXP",
      "Brasilien · CCXP São Paulo",
      "브라질 · 상파울루 CCXP",
    ],
  ],
  [
    regionalPracticeCases.brazil.text,
    [
      "圣保罗 CCXP 2026 的介绍列出了为 Coser 准备的更衣室和现场协助。这能确认观众可到场换装；指南并未说明穿装前往会场时能否搭乘公共交通。",
      "サンパウロのCCXP 2026は更衣室とコスプレのサポートを案内している。会場で着替えられることは確認できるが、この案内では会場までの公共交通での着用条件は分からない。",
      "Die CCXP 2026 in São Paulo nennt Umkleiden und Unterstützung für Cosplayer vor Ort. Damit ist das Umziehen am Veranstaltungsort belegt. Zur Anreise im Kostüm mit öffentlichen Verkehrsmitteln macht diese Auskunft keine Angabe.",
      "상파울루 CCXP 2026은 코스플레이어를 위한 탈의실과 현장 지원을 안내한다. 행사장에서 갈아입을 수 있다는 근거이며, 이 안내만으로는 대중교통을 타고 의상 차림으로 이동할 수 있는지 알 수 없다.",
    ],
  ],
  [
    study.cover.caption,
    [
      "二次元风格的 AI 示意图。服装与手势取自 @miquyo 原帖中的第一张照片。",
      "アニメ調のAI生成イラスト。衣装とポーズは @miquyo の元投稿の1枚目を参考にしています。",
      "KI-generierte Illustration im Anime-Stil. Kostüm und Pose sind dem ersten Foto von @miquyo nachempfunden.",
      "애니메이션 스타일로 AI가 그린 삽화입니다. 의상과 손동작은 @miquyo의 원 게시물에 실린 첫 번째 사진을 참고했습니다.",
    ],
  ],
  [
    study.cover.alt,
    [
      "扮演 Vesna 的 Coser 站在车门前，戴银色头饰，留着浅金色卷发，身穿青蓝色服装，双手戴白手套竖起拇指。",
      "銀色のティアラに金髪の巻き髪、青緑色の衣装でVesnaに扮したコスプレイヤーが、電車のドアの前で白い手袋をはめた両手の親指を立てている。",
      "Die als Vesna verkleidete Cosplayerin steht mit silbernem Diadem, blonden Locken und türkisfarbenem Kostüm vor den Zugtüren. Mit weißen Handschuhen hebt sie beide Daumen.",
      "Vesna로 분장한 코스플레이어가 은빛 관과 금발 가발, 청록색 의상을 착용하고 전철 문 앞에서 흰 장갑을 낀 양손의 엄지를 세우고 있다.",
    ],
  ],
  [
    study.name,
    [
      "东京列车上的 Cosplay",
      "東京の電車でのコスプレ",
      "Cosplay in einem Zug in Tokio",
      "도쿄 전철 안의 코스프레",
    ],
  ],
  [
    study.description,
    [
      "从 665 条 X 帖子看东京列车上的 Cosplay 争议，对照日本社群惯例、活动规则、交通指引与海外案例。",
      "東京の電車でのコスプレをめぐるXの665件を読み、日本のファンの慣習、イベント規則、交通機関の案内を海外の事例と比較する。",
      "Eine Untersuchung von 665 X-Beiträgen über Cosplay in einem Zug in Tokio. Sie vergleicht japanische Fanpraktiken, Veranstaltungsregeln und Verkehrshinweise mit Beispielen aus anderen Regionen.",
      "도쿄 전철 코스프레 논쟁을 다룬 X 게시물 665건을 바탕으로 일본 팬 문화의 관행과 행사·교통 지침을 해외 사례와 비교한다.",
    ],
  ],
  [
    study.purpose,
    [
      "本研究只分析观察期内收录的公开 X 帖子，记录发帖时间、讨论话题、立场和语气。研究不对网民的行为作价值判断。",
      "本研究では、観察期間中に収集したXの公開投稿を対象に、投稿時刻、話題、意見、語調を分析する。議論に参加した人の行動の是非は問わない。",
      "Diese Studie beschreibt die öffentliche Diskussion auf X im Beobachtungszeitraum. Wir untersuchen, wann Beiträge erschienen, welche Themen sie aufgriffen und welche Ansichten und Tonlagen darin zum Ausdruck kamen. Das Verhalten der Beteiligten bewerten wir nicht.",
      "이 연구는 관찰 기간에 수집한 X의 공개 게시물을 바탕으로 게시 시점, 논의 주제, 글에 드러난 입장과 어조를 분석한다. 토론 참여자의 행동은 평가하지 않는다.",
    ],
  ],
  [
    study.lead,
    [
      "一组《原神》Cosplay 照片引出了三个问题：能不能穿这身衣服乘车，能不能在车厢里拍照，又是谁在为公共空间定规则？获赞靠前的帖子多在批评当事人的行为。也有人支持她、反对网络围攻，或把敌意指向其他评论者和群体。",
      "『原神』のコスプレ写真をきっかけに、車内撮影やファンのマナー、共有空間のルールを誰が決めるかが議論になった。「いいね」が多い投稿では行為への批判が目立った。一方で、本人を擁護する声、非難の集中に異議を唱える声、立場や属性の異なる相手への敵意も見られた。",
      "Fotos eines Genshin-Impact-Cosplays lösten eine Debatte aus. Darf man so Zug fahren, im Wagen fotografieren und wer bestimmt die Regeln im gemeinsamen Raum? Unter den besonders sichtbaren Reaktionen überwog Kritik am Verhalten. Andere verteidigten die Cosplayerin, wandten sich gegen die heftigen Reaktionen oder griffen Beteiligte wegen ihrer Herkunft an.",
      "《원신》 코스프레 사진을 계기로 전철 안 촬영과 팬 예절, 공공장소의 규칙을 누가 정하는지를 둘러싼 논쟁이 일었다. 좋아요가 많은 글은 당사자의 행동을 주로 비판했다. 그를 옹호하거나 집단 비난에 반대한 글도 있었고, 여러 집단을 향한 적대적 표현도 있었다.",
    ],
  ],
  [
    study.status,
    ["原帖研究", "原文調査", "Auswertung der Originalbeiträge", "원문 조사"],
  ],
  [
    study.coverage[0].label,
    ["归档帖子", "収録投稿", "Archivierte Beiträge", "수집 게시물"],
  ],
  [
    study.coverage[1].label,
    [
      "不同的公开账号",
      "公開アカウント数",
      "Öffentliche Konten",
      "서로 다른 공개 계정",
    ],
  ],
  [
    study.coverage[2].label,
    [
      "纳入分析的第三方帖子",
      "分析対象の第三者投稿",
      "Untersuchte Beiträge Dritter",
      "분석한 제3자 게시물",
    ],
  ],
  [
    study.collection,
    [
      "671 条记录逐一核对了原帖链接、采集来源、发帖时间、类型和回复关系。其中有 200 条直接引用、124 条确认直接回复、2 条确认嵌套回复。另有 345 条回复无法确定直接回复对象。665 条第三方帖子之外，当事人的 6 条帖子用于交代背景。",
      "671件についてリンク、取得元、投稿期限、種類、返信関係を照合した。直接引用200件、直接返信を確認できたもの124件、返信への返信と確認できたもの2件、直前の返信先が不明なもの345件。第三者の665件とは別に、当事者の6件を経緯の確認に用いた。",
      "Für 671 Einträge prüften wir Link, Herkunft, Frist, Typ und Bezug im Thread. Darunter waren 200 direkte Zitate, 124 bestätigte direkte Antworten, zwei bestätigte Antworten auf Antworten und 345 Antworten mit unbekanntem unmittelbarem Bezug. Sechs Beiträge der Beteiligten ergänzen die 665 Beiträge Dritter.",
      "671건의 링크, 수집 출처, 게시 시각, 유형, 답글 관계를 확인했다. 직접 인용 200건, 확인된 직접 답글 124건, 확인된 대댓글 2건, 바로 위 게시물이 불명확한 답글 345건이다. 제3자 글 665건과 별도로 당사자의 글 6건을 맥락 파악에 사용했다.",
    ],
  ],
  [
    study.coverageNote,
    [
      "镜像显示 418 条引用、148 条回复。归档的 200 条直接引用约占显示数的 48%，确认直接回复的 124 条约占 84%。平台计数涵盖哪些帖子并不明确，因此无法据此确定真实采集率。",
      "ミラーの表示は引用418件、返信148件だった。取得した直接引用200件は表示数の約48%、確認済み直接返信124件は約84%に相当する。表示数の範囲が不明なため、実際の捕捉率はわからない。",
      "Der Spiegel zeigte 418 Zitate und 148 Antworten an. Die 200 erfassten direkten Zitate entsprechen rund 48 %, die 124 bestätigten direkten Antworten rund 84 % dieser Anzeigen. Was die Plattform mitzählt, ist unklar. Die tatsächliche Abdeckung bleibt offen.",
      "미러에는 인용 418건, 답글 148건이 표시됐다. 수집한 직접 인용 200건은 표시값의 약 48%, 확인한 직접 답글 124건은 약 84%다. 표시값의 집계 범위가 불분명해 실제 수집률은 알 수 없다.",
    ],
  ],
  [
    study.wording,
    [
      "在内置浏览器逐一复查了 665 个 X 帖子 ID。114 条在 X 的原文视图确认，另有 529 条与公开镜像核对。643 条可读帖子中，630 条与镜像完全一致，13 条仅链接显示形式不同。X 限制访问 2 条，1 页缺失，19 条仅有链接、提及、表情或标点。档案保留全部 665 个链接，语言、情绪和立场比较使用 643 条可读文本。",
      "ブラウザでXのタイムラインと個別ページから665件のIDを再確認した。114件はXの原文表示で確認し、さらに529件を公開ミラーと照合した。読める643件中630件はミラーと完全に一致し、13件はリンク表示のみ異なった。Xで閲覧制限が2件、ページ欠落が1件、リンク・メンション・絵文字・句読点のみが19件。全665件のリンクを保存し、言語・感情・立場の比較には643件を用いた。",
      "Wir prüften alle 665 IDs im Browser anhand von X-Timelines und Einzelbeiträgen. 114 Texte bestätigten wir in der Originalansicht von X, weitere 529 glichen wir mit dem öffentlichen Spiegel ab. Von 643 lesbaren Texten stimmten 630 exakt mit dem Spiegel überein, bei 13 unterschied sich nur die Linkdarstellung. X beschränkte zwei Beiträge, eine Seite fehlte. Weitere 19 bestanden nur aus Links, Erwähnungen, Emoji oder Satzzeichen. Das Archiv enthält alle 665 Links. Die Vergleiche beruhen auf 643 lesbaren Texten.",
      "브라우저에서 타임라인과 개별 페이지를 통해 X 게시물 ID 665개를 재확인했다. 114건은 X 원문 보기에서 확인했고 529건은 공개 미러와 대조했다. 읽을 수 있는 643건 중 630건은 미러와 완전히 같았고 13건은 링크 표기만 달랐다. X가 2건의 접근을 제한했고 1건은 페이지가 없었다. 19건에는 링크·멘션·이모지·문장부호만 있었다. 링크 665개를 모두 보존했고 언어·어조·입장 비교에는 643건을 사용했다.",
    ],
  ],
  [
    study.revision,
    [
      "第三方帖子中获赞最多的是一篇西班牙语梳理。一位韩语发言者提到街头 Cosplay 引发反弹，并表示可以接受在作品相关地点进行。复核可读帖子后，110 条的整体立场分类和 44 条的语气分类发生变化。",
      "第三者投稿で最多の「いいね」を集めたのはスペイン語のまとめだった。韓国語の一投稿は街中のコスプレへの反発に触れ、作品ゆかりの場所なら受け入れられると述べた。再読で全体的な立場は110件、語調は44件で分類を更新した。",
      "Die meisten Likes erhielt eine spanischsprachige Zusammenfassung. Ein koreanischsprachiger Beitrag beschrieb Widerstand gegen Straßen-Cosplay und akzeptierte es an Schauplätzen des Werks. Bei der Zweitlektüre änderte sich die Gesamtposition in 110 Fällen, der Ton in 44.",
      "제3자 글 중 좋아요가 가장 많았던 글은 스페인어 요약이었다. 한 한국어 글은 거리 코스프레에 대한 반발을 언급하며 작품과 관련된 장소에서는 수용할 수 있다고 했다. 재검토 후 읽을 수 있는 글 중 110건의 전체 입장 분류와 44건의 어조 분류가 바뀌었다.",
    ],
  ],
  [
    study.languages,
    [
      "按帖子原文计，日语 412、英语 145、中文 43、俄语 12、西班牙语 11、印尼语 6、意大利语 4、泰语 3、葡萄牙语 3、韩语 2、德语 1、法语 1。另有 22 条无法判断语言。发帖所用语言不能证明作者的国籍。",
      "原文の言語は日本語412、英語145、中国語43、ロシア語12、スペイン語11、インドネシア語6、イタリア語4、タイ語3、ポルトガル語3、韓国語2、ドイツ語1、フランス語1件。22件は言語を判定できなかった。投稿言語から国籍はわからない。",
      "Die Texte waren auf Japanisch (412), Englisch (145), Chinesisch (43), Russisch (12), Spanisch (11), Indonesisch (6), Italienisch (4), Thai (3), Portugiesisch (3), Koreanisch (2), Deutsch (1) und Französisch (1). Für 22 Einträge blieb die Sprache offen. Die Textsprache belegt keine Staatsangehörigkeit.",
      "원문 언어는 일본어 412건, 영어 145건, 중국어 43건, 러시아어 12건, 스페인어 11건, 인도네시아어 6건, 이탈리아어 4건, 태국어 3건, 포르투갈어 3건, 한국어 2건, 독일어 1건, 프랑스어 1건이다. 22건은 판별할 수 없었다. 글의 언어로 국적을 알 수는 없다.",
    ],
  ],
  [
    study.questionCaption,
    [
      "每个问题以讨论该问题的可读帖子为分母，包含提及问题但没有明确表态的帖子。一条帖子可以讨论多个问题。按语言查看时，分母为以该语言讨论同一问题的帖子数。",
      "割合の分母は、その論点に触れた読める投稿の数。判断を示さない投稿も含む。1件が複数の論点に入ることがある。言語別の分母は、その言語で同じ論点に触れた投稿数となる。",
      "Der Nenner umfasst alle lesbaren Beiträge zur jeweiligen Frage, auch ohne eindeutiges Urteil. Ein Beitrag kann mehrere Fragen behandeln. Im Sprachvergleich zählen nur Beiträge in der jeweiligen Sprache zur selben Frage.",
      "비율의 분모는 해당 질문을 다룬 판독 가능한 글이며, 입장이 모호한 글도 포함한다. 한 글이 여러 질문을 다룰 수 있다. 언어별 비교의 분모는 해당 언어로 같은 질문을 다룬 글 수다.",
    ],
  ],
  [
    study.questionExample.label,
    [
      "一位作者既反对在公共场所穿 Cosplay 服装，也批评了其他评论者的反应。",
      "ある投稿者は公共の場でのコスプレに反対しながら、他の人の反応も批判した。",
      "Ein Beitrag lehnt öffentliches Cosplay ab und kritisiert zugleich die Reaktion anderer Kommentierender.",
      "한 작성자는 공공장소 코스프레에 반대하면서 다른 댓글 작성자들의 반응도 비판했다.",
    ],
  ],
  [
    study.stance,
    [
      "最初每帖只记一项整体立场。643 条可读帖子中，273 条（42.5%）批评行为或当事人，28 条（4.4%）支持穿角色服或在列车拍照，106 条（16.5%）反对围攻或限制，但没有明确支持这次拍摄。仪表板把六个问题分别判断，一个人可以同时反对公共 Cosplay 和网络围攻。语气独立编码，28 条支持帖中有 7 条带有敌意或轻蔑。",
      "当初は1件に一つの全体的立場を付けた。読める643件のうち273件（42.5%）が行為や本人を批判し、28件（4.4%）が衣装での乗車や車内撮影を擁護。106件（16.5%）は撮影への賛同を明言せず、非難の集中や制限に反対した。図表では6論点を別々に判定する。公共のコスプレと集団非難の双方に反対することもある。語調は独立して判定し、擁護28件のうち7件に敵意や侮蔑があった。",
      "Die erste Auswertung vergab eine Gesamtposition je Beitrag. Von 643 lesbaren Texten kritisierten 273 (42,5 %) das Verhalten oder die Cosplayerin. 28 (4,4 %) verteidigten das Kostüm oder die Aufnahmen im Zug. 106 (16,5 %) lehnten die heftigen Reaktionen oder Einschränkungen ab, ohne die Aufnahmen klar zu befürworten. Die Grafik trennt sechs Fragen. Wer öffentliches Cosplay ablehnt, kann zugleich die Angriffe kritisieren. Der Ton wurde separat erfasst. Sieben der 28 Verteidigungen enthielten Feindseligkeit oder Verachtung.",
      "처음에는 글마다 전체 입장을 하나씩 부여했다. 판독 가능한 643건 중 273건(42.5%)이 행동이나 당사자를 비판했고 28건(4.4%)이 의상 착용 또는 전철 내 촬영을 옹호했다. 106건(16.5%)은 촬영에 찬성한다는 말 없이 집단 비난이나 제한에 반대했다. 차트는 여섯 질문을 따로 판정한다. 공공장소 코스프레와 집단 비난에 동시에 반대할 수 있다. 어조는 별도로 분류했으며 옹호 글 28건 중 7건은 적대적이거나 경멸하는 어조였다.",
    ],
  ],
  [
    study.comparison,
    [
      "412 条日语帖子中有 15 条支持该行为（3.6%）。换一个分母，28 条支持帖中有 15 条使用日语（53.6%）。两个数字采用最初的整体立场分类，互动图另按具体问题统计。",
      "日本語412件のうち行為を擁護したのは15件（3.6%）。逆に、擁護28件のうち日本語は15件（53.6%）だった。いずれも当初の全体分類に基づく。図表では論点ごとの立場を集計する。",
      "15 der 412 japanischsprachigen Beiträge verteidigten das Verhalten (3,6 %). Von den 28 Verteidigungen waren 15 auf Japanisch (53,6 %). Beide Werte verwenden die ursprüngliche Gesamtposition. Die interaktive Grafik zählt Positionen je Frage.",
      "일본어 글 412건 중 15건(3.6%)이 행동을 옹호했다. 반대로 옹호 글 28건 중 15건(53.6%)이 일본어였다. 두 수치는 최초의 전체 입장 분류에 따르며 차트는 질문별로 집계한다.",
    ],
  ],
  [
    study.engagement,
    [
      "按点赞排序，第三方帖子前 10 条中有 9 条批评，前 25 条中有 21 条，前 50 条中有 37 条。第一名的西班牙语梳理有 17,687 赞。273 条批评帖来自 195 个账号，记录到 25,247 赞。点赞是互动次数。671 条帖子中有 126 条可见浏览量。",
      "「いいね」順で第三者投稿の上位10件中9件、25件中21件、50件中37件が批判的だった。首位のスペイン語のまとめは17,687件。批判273件は195アカウントからで、計25,247件の「いいね」が記録された。「いいね」は反応回数を表す。表示回数を取得できたのは671件中126件。",
      "Unter den zehn meistgelikten Beiträgen Dritter waren neun kritisch, unter den ersten 25 waren es 21, unter den ersten 50 waren es 37. Die spanische Zusammenfassung an der Spitze erhielt 17.687 Likes. 273 kritische Beiträge von 195 Konten kamen auf 25.247 Likes. Likes zählen Interaktionen. Aufrufzahlen lagen für 126 von 671 Beiträgen vor.",
      "좋아요 순위 상위 10건 중 9건, 25건 중 21건, 50건 중 37건이 비판적이었다. 1위인 스페인어 요약은 17,687개를 받았다. 비판 글 273건은 195개 계정이 썼으며 기록된 좋아요는 25,247개다. 좋아요는 상호작용 횟수다. 조회 수는 671건 중 126건에서 확인할 수 있었다.",
    ],
  ],
  [
    study.methods,
    [
      "初次采集使用登录后的 X 引用信息流、原帖、搜索、部分回复链及镜像分页回复。复核期间固定截止时间和 ID 清单，按时间戳链接核对 ID，分清发帖者与被引内容，在可用时查看 X 原文，并按 ID 对照镜像。核对仅能说明复核时所见的措辞，无法排除先前编辑或确定母语。15 条可能截断的记录保留标记。对 643 条可读帖子，根据复核笔记和选查原文划分可重叠话题，六个问题各自判定立场，未明确表态单独记录。重复发帖者、平台可见性和单人分析均限制了结论的推广。",
      "初回はログインしたXの引用一覧、元スレッド、検索、一部の返信枝とミラーのページ別返信を収集。再読時に期限とID一覧を固定し、時刻リンクをIDと照合した。投稿者と引用元の言葉を分け、可能な場合はX原文を確認し、同じIDのミラーと突き合わせた。確認できるのは再読時点の表現で、過去の編集や母語は判定できない。途中で切れている可能性のある15件には印を残した。読める643件は再読メモと一部原文の確認から重複可能な論点を付け、6問の立場を独立に判定した。不明確な判断は別に記録。投稿者の重複、表示範囲、一人による分析が一般化を制約する。",
      "Die erste Erhebung nutzte den angemeldeten X-Zitatfeed, den Ausgangsthread, Suchen, ausgewählte Antwortzweige und paginierte Spiegelantworten. Beim zweiten Lesen blieben Frist und IDs fest. Wir prüften Zeitstempellinks, trennten eigene und zitierte Worte und erfassten die Textsprache. Soweit möglich verglichen wir die Originalansicht von X mit derselben ID im Spiegel. Frühere Änderungen und die Erstsprache lassen sich so nicht feststellen. 15 Hinweise auf mögliche Kürzungen blieben erhalten. Für 643 lesbare Texte wurden anhand der Lesenotizen und ausgewählter Originale überlappende Themen vergeben. Sechs Fragen wurden unabhängig bewertet, fehlende Urteile separat erfasst. Mehrfachbeiträge, eingeschränkte Sichtbarkeit und eine einzige auswertende Person begrenzen die Übertragbarkeit.",
      "처음에는 로그인한 X의 인용 목록, 원 스레드, 검색, 일부 답글 갈래, 미러의 페이지별 답글을 수집했다. 재검토 때는 마감 시각과 ID 목록을 고정했다. 시각 링크와 ID를 맞추고 작성자의 말과 인용문을 나눠 원문 언어를 기록했다. 가능하면 X 원문을 확인한 뒤 같은 ID의 미러와 대조했다. 이는 재검토 시점의 표현을 확인하는 방법이며 이전 편집 여부나 모어를 판정할 수는 없다. 잘림 가능성이 있던 15건에는 표시를 남겼다. 판독 가능한 643건은 검토 메모와 일부 원문 확인을 통해 주제를 중복 분류했다. 여섯 질문의 입장을 독립 판정하고 불분명한 경우를 따로 기록했다. 반복 작성자, 플랫폼 노출, 분석자 한 명이라는 점이 일반화를 제한한다.",
    ],
  ],
  [
    culture.title,
    [
      "文化接纳与排斥",
      "文化的な受け入れと排除",
      "Kulturelle Aufnahme und Ausgrenzung",
      "문화적 수용과 배척",
    ],
  ],
  [
    culture.question,
    [
      "谁在邀请她来自己的国家或地区？",
      "自分の国や地域に彼女を招いたのは誰か？",
      "Wer lädt sie ins eigene Land oder die eigene Region ein?",
      "누가 자신의 나라나 지역으로 초대했나?",
    ],
  ],
  [
    culture.findings[0],
    [
      "不限定语言或目的地，共找到 3 条友善邀请，都是直接回复且都提到中国。其中 1 条用「我们」介绍当地态度，显示发言者可能与当地有联系（中文 43 条中的 1 条，2.3%）。另外 2 条推荐她前往，未说明自己是否为当地人（2/43，4.7%）。目的地不足以证明发言者的居住地或国籍。",
      "言語や行き先を限定せず調べると、好意的な誘いは直接返信3件で、いずれも中国を挙げた。1件は「我们」（私たち）で現地の態度を語り、土地とのつながりを示唆した（中国語43件中1件、2.3%）。他の2件は訪問を勧めたが、自身が地元かは不明（2/43、4.7%）。行き先から居住地や国籍は確定できない。",
      "Über alle Sprachen und Ziele fanden sich drei freundliche Einladungen in direkten Antworten, alle nach China. Ein Beitrag sprach mit 我们 („wir“) über die Haltung vor Ort, was eine persönliche Verbindung nahelegt (1 von 43 chinesischen Beiträgen, 2,3 %). Zwei weitere empfahlen einen Besuch, ohne sich als Ortsansässige zu erkennen zu geben (2/43, 4,7 %). Das Ziel belegt weder Wohnort noch Staatsangehörigkeit.",
      "언어와 목적지를 한정하지 않고 살펴본 결과, 호의적인 초대는 직접 답글 3건이었고 모두 중국을 언급했다. 한 글은 현지 분위기를 설명하며 ‘我们(우리)’라고 해 지역과의 연결을 시사했다(중국어 43건 중 1건, 2.3%). 나머지 2건은 현지인인지 밝히지 않고 방문을 권했다(2/43, 4.7%). 목적지만으로 거주지나 국적은 확인할 수 없다.",
    ],
  ],
  [
    culture.findings[1],
    [
      "5 条日语帖子借邀请或道别赶人（5/412，1.2%）。2 条把客套话与「离开」「别再来」放在一起，3 条要求别人发出邀请或把游客带走。5 条中有 4 条的直接回复对象不明，不能都算作对当事人说的。另有 2 条中文帖让日本人离开地球或移居火星。",
      "日本語5件（5/412、1.2%）は誘いや見送りを退去の要求に使った。2件は丁寧な表現に「帰れ」「二度と来るな」を重ね、3件は第三者に招待や観光客の引き取りを求めた。4件は直前の返信先が未確認で、すべてが本人宛てとは言えない。別に中国語2件が日本人に地球を去るか火星へ移るよう言った。",
      "Fünf japanische Beiträge (5/412, 1,2 %) benutzten Einladung oder Abschied zur Abweisung. Zwei verbanden Höflichkeit mit der Aufforderung zu gehen oder nie wiederzukommen. Drei verlangten von Dritten, Besucher einzuladen oder mitzunehmen. Bei vier ist der unmittelbare Adressat ungeklärt. Zwei chinesische Beiträge forderten Japaner auf, die Erde zu verlassen oder auf den Mars zu ziehen.",
      "일본어 글 5건(5/412, 1.2%)은 초대나 인사를 빌려 상대를 내쫓았다. 2건은 공손한 말에 떠나라거나 다시 오지 말라는 요구를 붙였고, 3건은 다른 사람에게 초대하거나 관광객을 데려가라고 했다. 4건은 바로 위 답글 대상이 불명확해 모두 당사자에게 한 말로 볼 수 없다. 별도로 중국어 글 2건은 일본인들에게 지구를 떠나거나 화성으로 가라고 했다.",
    ],
  ],
  [
    culture.findings[2],
    [
      "另有 20 条明确叫人离开或别来，均为日语。18 条给离开或回避加了条件（日语 16、英语 1、中文 1），其中中文回复把说法反用在评论者身上。16 条建议去别国进行活动，但未明确邀请。以上是互斥的主要解读。早先按主论点得到的 43 条回答的是另一个问题，两种统计有重叠。",
      "ほかに明示的に退去や来訪回避を求めた20件はすべて日本語だった。条件付きの退去・回避は18件（日本語16、英語1、中国語1）。中国語の返信は相手の論法を返した。16件は別の国での活動を提案したが招待は明確でなかった。ここでは各投稿に主な解釈を一つ付けた。以前の主要論点による43件とは問いが異なり重複する。",
      "Weitere 20 Beiträge forderten direkt zum Gehen oder Fernbleiben auf, alle auf Japanisch. 18 knüpften Weggehen oder Meiden an Bedingungen (16 japanisch, einer englisch, einer chinesisch). Die chinesische Antwort wandte das Argument gegen einen Kommentator. 16 verlagerten die Aktivität ins Ausland, ohne Gastgeber zu sein. Jede Kategorie ist eine Hauptlesart. Die frühere Zahl von 43 zu einem Hauptargument beantwortet eine andere Frage und überschneidet sich damit.",
      "별도로 20건이 떠나거나 오지 말라고 직접 요구했으며 모두 일본어였다. 조건부로 떠나거나 피하라는 글은 18건(일본어 16, 영어 1, 중국어 1)이었다. 중국어 답글은 상대의 논리를 되돌려 주었다. 16건은 다른 나라에서 하라고 했지만 초대 의사는 분명하지 않았다. 이 분류는 글마다 하나의 주된 해석을 부여했다. 앞선 주된 논점 집계의 43건과는 질문이 달라 일부 겹친다.",
    ],
  ],
  [
    culture.findings[3],
    [
      "665 条记录中，42 条为该行为辩护或认为无害，18 条有条件接受，91 条反对在该场景进行或主张限制场地。主张限制场地不代表希望排斥来访者。两条韩语帖中，一条涉及认错人，另一条接受在与作品有关的地点进行 Cosplay。",
      "665件のうち42件が行為を擁護するか無害と捉え、18件が条件付きで容認し、91件がその場での行為に反対するか場所を限定した。場所の制限だけで来訪者の排除を望んだとはいえない。韓国語2件の一方は人違いに関し、他方は作品ゆかりの場所でのコスプレを容認した。",
      "Von 665 Einträgen verteidigten 42 die Aktivität oder sahen keinen Schaden, 18 akzeptierten sie unter Bedingungen und 91 lehnten sie dort ab oder begrenzten sie auf bestimmte Orte. Eine Ortsbeschränkung allein belegt keinen Wunsch, Besucher auszugrenzen. Ein koreanischer Beitrag betraf eine Verwechslung, der andere akzeptierte Cosplay an Orten mit Bezug zum Werk.",
      "665건 중 42건은 행동을 옹호하거나 무해하다고 봤고 18건은 조건부로 수용했다. 91건은 그 장소에서의 활동에 반대하거나 장소를 제한했다. 장소 제한만으로 방문객을 배척한다고 판단할 수 없다. 한국어 글 중 하나는 인물 오인에 관한 것이었고 다른 하나는 작품과 관련된 장소에서의 코스프레를 수용했다.",
    ],
  ],
  [
    culture.method,
    [
      "一名分析者重读 665 条，每条保留一个主要解读。22 条缺少可判读文字，29 条在文化接纳维度上含义不明。另行保留 15 条可能截断的标记。语言比较纳入该语言中含义不明的记录。明确邀请或驱赶优先于一般规则讨论；判断反讽需要上下文，例如侮辱之间出现模拟邀请。提到旅行、称赞或引用旅游宣传都不足以认定为个人邀请。这些解读无法证明私人意图、国籍或整体民意。",
      "一人が665件を再読し、各投稿の主な解釈を一つ記録した。22件は判読材料がなく、29件は受容・排除の意味が不明。途中で切れている可能性のある15件は別に印を残した。言語別比較は解釈不明も含む。明示的な招待や排除を一般的な規則論より優先し、皮肉は侮辱に挟まれた模擬的な招待など文脈で判断した。旅行への言及、称賛、観光広報の引用だけでは個人的な招待に含めない。内心・国籍・世論は推定できない。",
      "Eine Person las 665 Einträge erneut und vergab je eine Hauptlesart. 22 boten keinen auswertbaren Wortlaut, bei 29 blieb die kulturelle Lesart offen. 15 mögliche Kürzungen blieben separat markiert. Sprachvergleiche schließen unklare Fälle ein. Explizite Einladungen und Abweisungen haben Vorrang vor allgemeinen Regeln. Ironie braucht Kontext, etwa ein gespieltes Angebot zwischen Beleidigungen. Reisehinweise, Lob oder Tourismuszitate allein gelten nicht als persönliche Einladung. Private Absichten, Staatsangehörigkeit und Bevölkerungsmeinungen bleiben offen.",
      "분석자 한 명이 665건을 다시 읽고 글마다 주된 해석 하나를 남겼다. 22건은 판독할 문구가 없고 29건은 문화적 수용 여부가 불분명했다. 잘림 가능성 15건은 별도로 표시했다. 언어별 비교에는 불분명한 사례도 포함했다. 명시적 초대·배척을 일반 규칙 논의보다 우선했다. 반어는 모욕 사이에 끼워 넣은 가짜 초대처럼 문맥상 근거가 있어야 했다. 여행 언급이나 칭찬, 관광 홍보 인용만으로 개인적인 초대로 분류하지 않았다. 속마음, 국적, 전체 여론은 판정할 수 없다.",
    ],
  ],
  [
    argumentsReview[0].label,
    [
      "谁有权定规矩，违反惯例有什么后果？",
      "慣習を誰が決め、破ると何が起きるのか",
      "Wer bestimmt die Etikette und welche Folgen werden befürchtet?",
      "누가 관행을 정하고 어기면 어떤 일이 생긴다는 것인가?",
    ],
  ],
  [
    argumentsReview[0].text,
    [
      "665 条第三方记录各取一个主论点。51 条要求遵守本地或粉丝礼仪，32 条主张使用指定场地，44 条质疑潜规则或执行者的权威，14 条询问游客如何查到规则，42 条侧重名誉损害或限制收紧等后果。玩笑、称赞、旁论、含义不明和缺少原文另行归类。",
      "第三者665件に主要論点を一つずつ付けた。51件が地元・ファンの礼儀を求め、32件が指定会場を支持し、44件が暗黙の規則や執行者の権限を疑問視。14件は訪問者が規則を知る方法を問い、42件は評判の悪化や規制強化を論じた。冗談、称賛、余談、不明、本文欠落は別に扱った。",
      "Jeder der 665 Einträge erhielt ein Hauptargument. 51 verlangten lokale oder Fan-Etikette, 32 bevorzugten ausgewiesene Orte, 44 hinterfragten ungeschriebene Regeln oder deren Durchsetzung. 14 fragten, wie Besucher die Regeln finden können. 42 betonten mögliche Folgen wie Rufschäden oder strengere Auflagen. Scherze, Lob, Randbemerkungen, Unklares und fehlender Text wurden gesondert erfasst.",
      "제3자 기록 665건에 주된 논점 하나씩을 부여했다. 51건은 현지·팬 예절 준수, 32건은 지정 장소 이용을 주장했다. 44건은 암묵적 규칙이나 집행 권한에 의문을 제기했고 14건은 방문객이 규칙을 알 방법을 물었다. 42건은 평판 손상이나 규제 강화 같은 결과를 강조했다. 농담·칭찬·곁가지 발언·의미 불명·원문 없음은 따로 분류했다.",
    ],
  ],
  [
    argumentsReview[1].label,
    [
      "发言者指控侵权，还是认为对角色或作者不尊重？",
      "著作権侵害の主張か、作者やキャラクターへの敬意の問題か",
      "Geht es um Rechtsverletzung oder um Respekt vor Figur und Urheber?",
      "저작권 침해 주장인가, 캐릭터와 창작자에 대한 존중의 문제인가?",
    ],
  ],
  [
    argumentsReview[1].text,
    [
      "早先细读的 6 条版权或创作者尊重相关帖子中，1 条指控侵权，2 条认为对角色不尊重（其中 1 条也明确提到创作者），3 条担心作品声誉或创作者受影响。没有一条明确主张版权与此事无关。不能从沉默推断这一立场。",
      "著作権や作者への敬意を扱った初期の精読6件では、1件が侵害を主張し、2件がキャラクターへの無礼を指摘（うち1件は作者にも言及）。3件は作品の評判や作者への影響を懸念した。著作権は無関係だと明言した投稿はなく、沈黙からその立場は推定できない。",
      "Von sechs früher näher gelesenen Beiträgen zu Urheberrecht oder Respekt behauptete einer eine Rechtsverletzung. Zwei sahen eine Missachtung der Figur, einer davon ausdrücklich auch des Urhebers. Drei warnten vor Rufschäden für das Werk oder Folgen für die Schöpfer. Keiner erklärte das Urheberrecht ausdrücklich für irrelevant. Schweigen belegt diese Position nicht.",
      "저작권과 창작자 존중에 관한 초기 정독 6건 중 1건은 침해를 주장했다. 2건은 캐릭터에 대한 무례를 지적했고 그중 1건은 창작자도 명시했다. 3건은 작품 평판이나 창작자에게 미칠 영향을 걱정했다. 저작권은 무관하다고 명시한 글은 없었다. 침묵만으로 그 입장을 부여할 수 없다.",
    ],
  ],
  [
    argumentsReview[2].label,
    [
      "穿衣乘车、拍照和公开发布分别引发了什么异议？",
      "衣装での乗車、撮影、公開にどんな異論があったか",
      "Welche Einwände galten dem Kostüm, den Aufnahmen und der Veröffentlichung?",
      "의상 착용, 촬영, 게시에 각각 어떤 이의가 있었나?",
    ],
  ],
  [
    argumentsReview[2].text,
    [
      "早先细读的版权、尊重、秩序或隐私相关 19 条中，5 条指出乘客入镜或要求打码，1 条同时反对车内拍摄和发布。2 条认为取景或列车拍照扰人，2 条接受在不打扰他人的前提下穿角色服乘车。这些是发言者给出的理由；要判断实际伤害或违规，还需行为、乘客情况及适用规定的证据。",
      "著作権・敬意・秩序・プライバシーに関わる初期の精読19件で、5件が乗客の写り込みやぼかしを指摘し、1件が車内撮影と公開の両方に反対した。2件は現地や車内での撮影を迷惑とし、2件は迷惑をかけなければ衣装での乗車を認めた。実害や違反の判断には行為、乗客、適用規則の証拠が要る。",
      "Unter 19 früher untersuchten Beiträgen zu Rechten, Respekt, Ordnung oder Privatsphäre nannten fünf einen sichtbaren Fahrgast oder verlangten das Verpixeln. Einer beanstandete Aufnahmen und Veröffentlichung. Zwei hielten Aufnahmen vor Ort oder im Zug für störend, zwei akzeptierten die Fahrt im Kostüm, solange niemand gestört werde. Ein tatsächlicher Schaden oder Regelverstoß erfordert Belege zu Verhalten, Fahrgästen und geltenden Regeln.",
      "권리·존중·질서·사생활에 관한 초기 정독 19건 중 5건은 승객이 찍혔음을 지적하거나 모자이크를 요구했다. 1건은 차내 촬영과 온라인 게시 모두에 반대했다. 2건은 현장·차내 촬영을 방해로 봤고 2건은 남을 방해하지 않으면 의상을 입고 타도 된다고 했다. 실제 피해나 위반 판정에는 행동·승객·적용 규정에 대한 근거가 더 필요하다.",
    ],
  ],
  [
    argumentsReview[3].label,
    [
      "敌意指向当事人，还是指向批评她的人？",
      "敵意は本人に向いたのか、批判した側に向いたのか",
      "Gegen wen richtete sich die Feindseligkeit?",
      "적대감은 당사자와 비판자 중 누구를 향했나?",
    ],
  ],
  [
    argumentsReview[3].text,
    [
      "227 条敌意或轻蔑帖中，86 条针对当事人，89 条针对其他参与者，11 条对象不明。扩大口径另纳入 9 条带定向轻蔑的讽刺帖。对象可能重叠，一条帖子可以同时提出隐私问题并侮辱他人。",
      "敵意・侮蔑に分類した227件のうち、86件が本人、89件が他の参加者に向けられ、11件は対象不明。広い集計では相手に侮蔑を向けた皮肉9件も含む。対象は重複しうる。プライバシーへの懸念と侮辱が同じ投稿に現れることもある。",
      "Von 227 feindseligen oder verächtlichen Beiträgen richteten sich 86 gegen die Cosplayerin und 89 gegen andere Beteiligte. Bei elf blieb das Ziel unklar. Die erweiterte Auswahl umfasst neun weitere sarkastische Beiträge mit gezielter Verachtung. Ziele können sich überschneiden. Ein Beitrag kann zugleich Privatsphäre ansprechen und jemanden beleidigen.",
      "적대적·경멸적 글 227건 중 86건은 당사자를, 89건은 다른 참여자를 겨냥했고 11건은 대상이 모호했다. 넓은 기준에서는 상대를 겨냥한 경멸이 담긴 비꼼 9건을 추가했다. 대상은 중복될 수 있고 사생활 우려와 모욕이 한 글에 공존할 수 있다.",
    ],
  ],
  [
    argumentsReview[4].label,
    [
      "不同语言的敌意帖分别针对谁？",
      "投稿言語によって敵意の対象はどう異なったか",
      "Wen griffen feindselige Beiträge in den einzelnen Sprachen an?",
      "언어별로 적대적 글의 대상은 어떻게 달랐나?",
    ],
  ],
  [
    argumentsReview[4].text,
    [
      "日语敌意帖 157 条中有 82 条针对当事人，中文 26 条中有 18 条针对日本、日本人或日本文化，英语 28 条中有 15 条针对其他参与者。分母是该语言中的敌意帖数，发言语言不能确定国籍。",
      "日本語の敵意投稿157件中82件が本人を、中国語26件中18件が日本・日本人・日本文化を、英語28件中15件が他の参加者を対象とした。分母は各言語の敵意投稿数であり、国籍はわからない。",
      "82 von 157 feindseligen japanischen Beiträgen griffen die Cosplayerin an. 18 von 26 chinesischen galten Japan, Japanern oder japanischer Kultur. 15 von 28 englischen richteten sich gegen andere Beteiligte. Der Nenner sind die feindseligen Beiträge der jeweiligen Sprache. Die Staatsangehörigkeit bleibt offen.",
      "적대적 일본어 글 157건 중 82건이 당사자를 겨냥했다. 중국어 26건 중 18건은 일본·일본인·일본문화, 영어 28건 중 15건은 다른 참여자를 겨냥했다. 분모는 각 언어의 적대적 글 수이며 국적은 알 수 없다.",
    ],
  ],
  [
    practices[0].title,
    [
      "在日本，这些惯例适用于哪里？",
      "日本ではこの慣習がどこまで及ぶのか",
      "Wo gilt die Etikette in Japan?",
      "일본의 관행은 어디까지 적용되나?",
    ],
  ],
  [
    practices[0].intro,
    [
      "665 条中，51 条主张遵守本地或粉丝礼仪，32 条支持指定场地，44 条质疑潜规则或其权威，14 条询问游客如何查到规则。分歧在于，活动的着装要求是否也适用于日常乘车。本次列车的运营方尚未确认。",
      "665件のうち51件が地元やファンの礼儀を求め、32件が指定会場を支持し、44件が暗黙の規則やその権威を疑い、14件が規則の調べ方を問うた。争点はイベントの期待が普通の電車にも及ぶかどうか。今回の運行会社は未確認。",
      "Von 665 Beiträgen forderten 51 lokale oder Fan-Etikette, 32 ausgewiesene Orte. 44 hinterfragten ungeschriebene Regeln oder deren Autorität, 14 fragten nach ihrer Auffindbarkeit für Besucher. Strittig war, ob die Erwartungen einer Veranstaltung bis in einen gewöhnlichen Zug reichen. Der Betreiber ist ungeklärt.",
      "665건 중 51건은 현지·팬 예절 준수, 32건은 지정 장소 이용을 주장했다. 44건은 암묵적 규칙이나 그 권한을 의심했고 14건은 방문객이 규칙을 알 방법을 물었다. 행사의 기대가 일반 전철에도 적용되는지가 쟁점이다. 해당 전철의 운영사는 확인되지 않았다.",
    ],
  ],
  [
    practices[0].items[0].title,
    [
      "在哪里换装？",
      "着替える場所",
      "Wo zieht man sich um?",
      "어디서 갈아입나?",
    ],
  ],
  [
    practices[0].items[0].text,
    [
      "有关宫代町街头 Cosplay 的研究记录了一项惯例：服装和假发留在活动区域。研究也描述了主办方如何把街区变成会场。Comic Market 108 要求以便装到离场、在指定更衣室换装，穿角色服到场者可能被拒绝入场。",
      "宮代町の街中コスプレ研究は、衣装やかつらを会場内で使う従来の慣習と、運営者が町そのものを会場にする過程を記録した。コミックマーケット108では私服で来退場し指定更衣室を利用する必要があり、衣装で来場すると入場を断られる場合があった。",
      "Eine Studie zum Straßen-Cosplay in Miyashiro beschreibt die Tradition, Kostüme und Perücken im Veranstaltungsbereich zu tragen, und wie Organisatoren eine Stadt zum Veranstaltungsort machen. Der Comic Market 108 verlangte An- und Abreise in Alltagskleidung sowie die Nutzung vorgesehener Umkleiden. Wer im Kostüm kam, konnte abgewiesen werden.",
      "미야시로 거리 코스프레 연구는 의상과 가발을 행사 구역 안에서만 쓰던 관행과 마을 자체를 행사장으로 만든 과정을 기록했다. 코믹마켓 108은 사복으로 오가고 지정 탈의실을 이용하도록 했다. 의상 차림으로 오면 입장을 거절할 수 있었다.",
    ],
  ],
  [
    practices[0].items[1].title,
    [
      "哪些街道或商店可以取景？",
      "歩いたり撮影したりできる範囲",
      "Wo darf man flanieren und fotografieren?",
      "어디서 걷고 촬영할 수 있나?",
    ],
  ],
  [
    practices[0].items[1].text,
    [
      "池袋万圣节活动允许穿角色服游览部分街区，并以地图标出参与场所。部分商店不开放。除指定酒店方案外，原则上须在现场换装。居民和购物者仍在使用同一片街道。",
      "池袋のハロウィンでは衣装で街の一部を巡れ、参加施設は地図で示される。立入対象外の店舗もあり、指定ホテルプランなどを除き会場で着替えるのが原則。街路では住民や買い物客の日常も続いている。",
      "Beim Halloween-Festival in Ikebukuro darf man Teile des Viertels im Kostüm erkunden. Eine Karte weist teilnehmende Orte aus. Manche Geschäfte sind ausgeschlossen. Meist muss man vor Ort umziehen, mit einer Ausnahme für ein bestimmtes Hotelangebot. Anwohner und Einkaufende nutzen dieselben Straßen.",
      "이케부쿠로 할로윈 행사에서는 지도에 표시된 구역을 의상 차림으로 다닐 수 있다. 제외되는 상점도 있다. 지정 호텔 상품을 제외하면 현장 환복이 원칙이다. 주민과 쇼핑객도 같은 거리를 일상적으로 이용한다.",
    ],
  ],
  [
    practices[0].items[2].title,
    [
      "乘车时谁的规定适用？",
      "移動条件を決めるのは誰か",
      "Wer legt die Bedingungen für die Fahrt fest?",
      "이동 조건은 누가 정하나?",
    ],
  ],
  [
    practices[0].items[2].text,
    [
      "名古屋市请穿角色服搭市营地铁或公交的乘客顾及他人。若有拥挤、安全或舒适度问题，工作人员可能请其避免乘车。同城鹤舞公园 acosta! 活动允许穿角色服乘私家车或出租车到场，但禁止活动参与者穿角色服搭乘公共列车或公交。两套条件可能同时适用。",
      "名古屋市は衣装で市営地下鉄・バスを利用する際に周囲への配慮を求め、混雑、安全、快適性によっては利用を控えるよう求める場合がある。同市の鶴舞公園のacosta!では衣装で自家用車・タクシーを利用できるが、電車・バスでの衣装移動は禁止。両方の条件を受ける場合がある。",
      "Nagoya bittet Fahrgäste im Kostüm um Rücksicht in städtischen Bahnen und Bussen. Bei Andrang oder Bedenken zu Sicherheit oder Komfort kann das Personal von der Mitfahrt abraten. Das acosta! im Tsuruma-Park derselben Stadt erlaubt die Anreise im Kostüm per Auto oder Taxi, untersagt sie Teilnehmenden aber mit Bus und Bahn. Beide Bedingungen können gelten.",
      "나고야시는 시영 지하철·버스에서 의상 착용객에게 다른 승객을 배려하도록 한다. 혼잡·안전·쾌적성 문제로 직원이 이용 자제를 요청할 수 있다. 같은 도시의 쓰루마 공원 acosta!는 의상 차림으로 자동차·택시로 오는 것은 허용하지만 참가자가 전철·버스를 이용하는 것은 금지한다. 두 조건이 함께 적용될 수 있다.",
    ],
  ],
  [
    practices[0].items[3].title,
    [
      "拍照和上传各需要谁的许可？",
      "撮影と公開で何が変わるか",
      "Was ändert sich bei Aufnahme und Veröffentlichung?",
      "촬영과 게시에는 누구의 허락이 필요한가?",
    ],
  ],
  [
    practices[0].items[3].text,
    [
      "东京 Metro 请爱好摄影者避免未经同意拍摄乘客或职员，其摄影问答未明文禁止角色服。日本 Cosplay 委员会要求上传活动照片前取得被摄者同意。JR 东日本另曾在茅崎开设专场，允许按特定方案在驶入车辆基地的列车上拍照；许可仅限该场活动。",
      "東京メトロは趣味の撮影で乗客や職員を無断で撮らないよう求める。撮影FAQに明文の衣装禁止はない。日本コスプレ委員会はイベント写真の公開に被写体の許諾を求める。JR東日本の茅ケ崎の企画では車両基地へ向かう列車内で撮影できるプランがあった。許可はその企画に限定された。",
      "Tokyo Metro bittet Hobbyfotografen, Fahrgäste und Personal nur mit Zustimmung aufzunehmen. Die Foto-FAQ enthält kein ausdrückliches Kostümverbot. Das Japan Cosplay Committee verlangt zur Online-Veröffentlichung von Veranstaltungsfotos die Erlaubnis der Abgebildeten. JR East bot in Chigasaki eigens Aufnahmen in einem ins Depot fahrenden Zug an. Diese Erlaubnis galt für den gebuchten Termin.",
      "도쿄메트로는 취미 촬영 시 승객·직원을 무단 촬영하지 말도록 안내한다. 촬영 FAQ에 의상 금지 명문은 없다. 일본 코스프레 위원회는 행사 사진을 게시할 때 피사체의 동의를 요구한다. JR동일본은 지가사키 행사에서 차량기지로 이동하는 열차 안 촬영 상품을 운영했다. 허가는 그 행사에 한정됐다.",
    ],
  ],
  [
    practices[1].title,
    [
      "各城市怎样规定 Cosplay？",
      "都市別に見るコスプレのルール",
      "Cosplay-Regeln im Städtevergleich",
      "도시별 코스프레 규정",
    ],
  ],
  [
    practices[1].intro,
    [
      "选择一种行为，并排查看交通方对乘客的规定，以及主办方或场馆对参加者的要求。地铁对照已核对 42 个地点。2026 年 12 月 9 日，我们用当地语言复核了此前只有一般乘客守则的 25 个地点，在其中 4 个找到针对特定节庆的穿装乘车指引。地球仪可分别查看日常乘车和这些节庆的答复。",
      "行動を選ぶと、乗客向けの規則と、主催者・会場から参加者への案内を見比べられます。地下鉄の比較は42地点が対象です。2026年12月9日、これまで一般の乗車規則のみだった25地点を現地語で再調査し、うち4地点で特定の催しに合わせた仮装乗車の案内を確認しました。地球儀では通常の乗車と開催時限定の案内を切り替えられます。",
      "Wählen Sie eine Handlung, um Fahrgastregeln mit Vorgaben für Veranstaltungsgäste zu vergleichen. Der U-Bahn-Vergleich umfasst 42 Orte. Am 9. Dezember 2026 haben wir für die 25 Orte mit bisher allgemeinen Fahrgastregeln erneut in den Ortssprachen recherchiert. Für vier fanden wir Hinweise zur Fahrt im Kostüm bei bestimmten Festen. Der Globus zeigt diese und Auskünfte zu regulären Fahrten getrennt.",
      "행동을 선택하면 승객에게 적용되는 교통 규정과 행사 참가자에게 적용되는 주최 측·행사장 지침을 나란히 볼 수 있습니다. 지하철 비교는 총 42개 지역을 대상으로 합니다. 2026년 12월 9일, 일반 승객 규정만 있었던 25곳을 현지어로 재조사해 4곳에서 특정 축제 기간 분장 탑승 안내를 확인했습니다. 지구본에서 일상 탑승과 축제 기간 안내를 따로 볼 수 있습니다.",
    ],
  ],
  [
    practices[1].items[0].title,
    [
      "丹麦 Comic Con 鼓励到场前穿好服装",
      "デンマークのComic Conは着替えてからの来場を推奨",
      "Comic Con Denmark empfiehlt die Anreise im Kostüm",
      "덴마크 코믹콘은 의상을 미리 입고 오라고 권한다",
    ],
  ],
  [
    practices[1].items[0].text,
    [
      "主办方预计更衣区拥挤，请来宾尽量提前穿好，仅在现场做最后调整。Comic Market 108 要求在现场换装。对同一个入场环节，两场活动给出了相反的指引。",
      "主催者は更衣スペースの混雑を見込み、できるだけ着替えて来場し、現地では仕上げだけにするよう案内する。コミックマーケット108は現地での着替えを求める。同じ来場手順への案内が逆になっている。",
      "Der Veranstalter erwartet volle Umkleiden. Gäste sollen möglichst fertig angezogen kommen und vor Ort nur letzte Details richten. Der Comic Market 108 schreibt das Umziehen vor Ort vor. Für denselben Schritt geben die beiden Veranstaltungen entgegengesetzte Anweisungen.",
      "주최 측은 탈의실 혼잡을 예상해 가급적 다 입고 와서 현장에서는 마무리만 하라고 한다. 코믹마켓 108은 현장 환복을 요구한다. 같은 입장 과정에 대해 안내가 정반대다.",
    ],
  ],
  [
    practices[1].items[1].title,
    [
      "上海地铁工作人员说明了乘车条件",
      "上海地下鉄が説明した条件付き乗車",
      "Die Metro Shanghai nennt Bedingungen für die Mitfahrt",
      "상하이 지하철 직원이 설명한 조건부 승차",
    ],
  ],
  [
    practices[1].items[1].text,
    [
      "2024 年 1 月，看看新闻报道一名 Cosplayer 被拦后上海地铁的回应。工作人员说可以穿角色服乘车，但易引发惊慌、围观或影响运营的装扮可能需要调整。这份有日期的说明，为一条邀请来华的回复中较宽泛的乘车承诺补上了条件。",
      "2024年1月、コスプレイヤーが制止された件で看看新聞が上海地下鉄の説明を報じた。衣装で乗車できるが、不安や人だかりを招いたり運行を妨げたりする装いは調整を求められうる。中国への誘いにあった広い意味の「乗れる」という記述にはこうした条件が付く。",
      "Knews berichtete im Januar 2024 über die Erklärung der Metro Shanghai, nachdem ein Cosplayer angehalten worden war. Kostüme seien erlaubt. Bei möglicher Beunruhigung, Menschenansammlungen oder Betriebsstörungen könne eine Anpassung verlangt werden. Dieser datierte Bericht präzisiert die pauschalere Zusicherung einer Einladung nach China.",
      "2024년 1월 칸칸뉴스는 코스플레이어 제지 이후 상하이 지하철의 설명을 보도했다. 의상 착용은 가능하지만 불안·인파·운행 지장을 유발할 복장은 조정을 요청할 수 있다고 했다. 중국 방문 초대 글에 담긴 포괄적인 승차 안내에는 이런 조건이 있다.",
    ],
  ],
  [
    practices[1].items[2].title,
    [
      "台北捷运原则上按一般乘客着装处理",
      "台北メトロは原則として通常の服装と同じ扱い",
      "Taipeh wendet die gewöhnlichen Fahrgastregeln an",
      "타이베이 MRT는 일반 승객의 복장 기준을 적용한다",
    ],
  ],
  [
    practices[1].items[2].text,
    [
      "台北捷运明确说明，Cosplay 原则上与其他穿着同等对待。若存在具体安全隐患，工作人员可介入，劝告后仍未消除隐患可拒载。这份说明针对的是穿装乘车。",
      "台北メトロはコスプレも原則として通常の服装と同様に扱うと明記する。具体的な安全上の懸念があれば係員が対応し、注意後も解消しなければ乗車を断れる。この案内の対象は衣装での乗車である。",
      "Die Metro Taipeh behandelt Cosplay grundsätzlich wie andere Kleidung. Bei konkreten Sicherheitsbedenken darf das Personal eingreifen und bei anhaltender Gefahr nach einer Warnung die Beförderung verweigern. Die Auskunft betrifft die Fahrt im Kostüm.",
      "타이베이 MRT는 코스프레도 원칙적으로 일반 복장과 같게 본다고 명시한다. 구체적인 안전 우려가 있으면 직원이 개입하고 경고 후에도 문제가 남으면 승차를 거부할 수 있다. 이 안내는 의상 차림의 승차에 관한 것이다.",
    ],
  ],
  [
    practices[1].items[3].title,
    [
      "在纽约，拍摄前须先询问当事人",
      "ニューヨークでは被写体本人が決める",
      "In New York entscheiden die Abgebildeten",
      "뉴욕에서는 촬영 대상자가 결정한다",
    ],
  ],
  [
    practices[1].items[3].text,
    [
      "纽约 Comic Con 要求给 Cosplayer 拍照或同其合影前先征得同意。Comic Market 同样要求拍摄许可，并要求保持通道畅通。两者入场惯例不同，却都强调拍摄同意。",
      "ニューヨークComic Conは、コスプレイヤーを撮影したり一緒に写ったりする前に許可を求める。コミックマーケットも撮影許可と通路の確保を求める。来場時の慣習に違いがあっても同意を重視する点は共通する。",
      "Die New York Comic Con verlangt Zustimmung, bevor man Cosplayer fotografiert oder mit ihnen posiert. Auch der Comic Market fordert eine Erlaubnis und freie Laufwege. Trotz verschiedener Anreisegewohnheiten teilen beide das Prinzip der Zustimmung.",
      "뉴욕 코믹콘은 코스플레이어를 찍거나 함께 사진을 찍기 전에 허락을 구하도록 한다. 코믹마켓도 촬영 동의를 요구하고 통로를 비워 두도록 한다. 입장 관행은 달라도 촬영 동의 원칙은 공유한다.",
    ],
  ],
  [
    practices[2].title,
    [
      "日本的主办方和部分发言者为何维护这些惯例？",
      "日本の主催者や一部の投稿者はなぜこうした慣習を支持するのか",
      "Warum verteidigen manche in Japan diese Regeln?",
      "일본의 주최 측과 일부 작성자는 왜 이런 관행을 지지하나?",
    ],
  ],
  [
    practices[2].intro,
    [
      "主办方说明自己设置条件的理由，日语发言者则表达个人顾虑，包括对未来后果的担心。发帖语言不足以确定国籍，这些例子也无法衡量全日本的民意。展开引文可核对研究解读与原帖措辞。",
      "主催者は各自の条件を説明し、日本語投稿者は将来への懸念などを語る。言語から国籍はわからず、これらは日本全体の世論を測る資料ではない。引用を開くと解釈と収録原文を照合できる。",
      "Veranstalter begründen ihre Bedingungen. Japanischsprachige Beiträge äußern persönliche Bedenken und Erwartungen für die Zukunft. Die Sprache belegt weder Nationalität noch eine repräsentative Meinung in Japan. Die aufklappbaren Belege zeigen den Originalwortlaut zur jeweiligen Lesart.",
      "주최 측은 자신들이 정한 조건을 설명하고 일본어 작성자들은 장래의 결과를 포함한 개인적 우려를 말한다. 글의 언어로 국적을 판정할 수 없고 이 사례로 일본 전체 여론을 측정할 수도 없다. 인용을 펼치면 해석과 원문을 대조할 수 있다.",
    ],
  ],
  [
    practices[2].items[0].title,
    [
      "给路人留下是否参与的选择",
      "通行人が関わるかを選べるようにする",
      "Passanten sollen selbst über ihre Teilnahme entscheiden",
      "행인은 참여할지 스스로 선택할 수 있어야 한다",
    ],
  ],
  [
    practices[2].items[0].text,
    [
      "池袋主办方指出，居民、购物者和游客都在使用街区。一位日语发言者说，粉丝自定礼仪，是想避免惊吓或打扰不熟悉 Cosplay 的路人。",
      "池袋の運営は住民・買い物客・観光客が同じ街を使うと説明する。ある日本語投稿者は、コスプレに馴染みのない人を驚かせたり困らせたりしないよう、ファンが礼儀を育ててきたと述べる。",
      "Die Veranstalter in Ikebukuro verweisen auf Anwohner, Einkaufende und Besucher auf denselben Straßen. Ein japanischer Beitrag erklärt, Fans hätten eigene Umgangsformen entwickelt, um mit Cosplay unvertraute Menschen nicht zu erschrecken oder zu stören.",
      "이케부쿠로 주최 측은 주민·쇼핑객·관광객이 같은 거리를 쓴다고 설명한다. 한 일본어 글은 코스프레에 익숙하지 않은 사람을 놀라게 하거나 방해하지 않으려 팬들이 예절을 만들었다고 했다.",
    ],
  ],
  [
    practices[2].items[1].title,
    [
      "安静的车厢里也可能有乘客入镜",
      "空いている車内でも人は写り込む",
      "Auch in einem ruhigen Wagen kann jemand ins Bild geraten",
      "조용한 객차에서도 승객이 찍힐 수 있다",
    ],
  ],
  [
    practices[2].items[1].text,
    [
      "东京 Metro 的指南提到个人信息与隐私。有发言者要求给路人打码，也有人区分穿着角色服、拍照和发布。仅凭照片无法知道乘客是否同意或投诉。",
      "東京メトロの案内は個人情報とプライバシーに触れる。写り込んだ人のぼかしを求める声もあり、衣装と撮影・投稿を分けた書き手もいた。写真だけでは同意や苦情の有無はわからない。",
      "Tokyo Metro nennt personenbezogene Daten und Privatsphäre. Ein Beitrag bat darum, einen Fahrgast unkenntlich zu machen. Ein anderer unterschied zwischen Kostüm, Aufnahme und Veröffentlichung. Das Bild allein belegt weder Zustimmung noch Beschwerde.",
      "도쿄메트로 지침은 개인정보와 사생활을 언급한다. 한 글은 행인 모자이크를 요구했고 다른 글은 의상과 촬영·게시를 구분했다. 사진만으로 승객이 동의했는지 항의했는지는 알 수 없다.",
    ],
  ],
  [
    practices[2].items[2].title,
    [
      "主办方希望活动以后还能继续举办",
      "今後もイベントを開けるようにしたい",
      "Veranstalter möchten künftige Termine sichern",
      "주최 측은 앞으로도 행사를 열고 싶어 한다",
    ],
  ],
  [
    practices[2].items[2].text,
    [
      "池袋主办方提醒，违规可能让活动难以续办。评论者提到多年积累的信任，担心投诉导致限制。所查资料没有证实此次发帖导致场地流失或新规出现。",
      "池袋の運営は違反が続くと将来の開催が難しくなると注意する。投稿者は長年の信頼を挙げ、苦情による制限を心配した。今回の投稿で会場が失われたり新たな規則ができたりした証拠は確認できなかった。",
      "Die Veranstalter in Ikebukuro warnen, Verstöße könnten künftige Termine erschweren. Kommentare verweisen auf über Jahre erworbenes Vertrauen und fürchten Einschränkungen nach Beschwerden. Einen verlorenen Veranstaltungsort oder eine neue Regel infolge dieses Posts konnten wir nicht belegen.",
      "이케부쿠로 주최 측은 위반이 향후 개최를 어렵게 할 수 있다고 경고한다. 댓글은 오랜 신뢰를 언급하며 민원으로 제한이 생길까 우려했다. 이번 게시물 때문에 행사장을 잃거나 새 규칙이 생겼다는 증거는 찾지 못했다.",
    ],
  ],
  [
    practices[2].items[3].title,
    [
      "穿角色服的人的行为会影响他人对作品的印象",
      "着る人の振る舞いが作品の印象と結び付く",
      "Das Verhalten im Kostüm kann das Bild des Werks prägen",
      "의상을 입은 사람의 행동이 작품의 인상과 연결될 수 있다",
    ],
  ],
  [
    practices[2].items[3].text,
    [
      "宫代町的研究描述了人们对作品形象的顾虑。Meicos 要求参与者维护角色形象。一位评论者把克制视为尊重创作者，另一位则追问从这种期待推到侵权是否有证据。",
      "宮代町の研究は衣装が原作に与える印象への懸念を記し、メイコスはキャラクターのイメージを守るよう求める。自制を作者への敬意と結び付けた投稿者もいれば、そこから侵害を主張する根拠を問う人もいた。",
      "Kikuchi und Shizuka beschreiben Sorgen um den Eindruck, den ein Kostüm vom Originalwerk vermittelt. Meicos bittet, das Image der Figur zu schützen. Ein Beitrag deutet Zurückhaltung als Respekt vor dem Urheber, ein anderer verlangt Belege für den Schluss auf eine Rechtsverletzung.",
      "미야시로 연구는 의상이 원작에 남기는 인상에 대한 우려를 설명한다. 메이코스는 캐릭터 이미지를 지켜 달라고 한다. 한 작성자는 자제를 창작자 존중으로 봤고 다른 이는 거기서 저작권 침해라는 결론을 끌어낼 근거를 물었다.",
    ],
  ],
  [
    practices[2].items[4].title,
    [
      "游客应当知道没有写下来的规矩吗？",
      "書かれていない慣習を旅行者は知るべきか",
      "Müssen Reisende ungeschriebene Regeln kennen?",
      "방문객이 글로 적히지 않은 관행까지 알아야 하나?",
    ],
  ],
  [
    practices[2].items[4].text,
    [
      "有人把遵守本地礼仪比作进屋脱鞋。另一位日语发言者按服装占用的空间判断。还有一条英语回复追问，要求游客事先查到多少潜规则才合理。这些发言对同一次乘车采用了不同判断标准。",
      "地元の礼儀を玄関で靴を脱ぐことにたとえた人がいた。別の日本語投稿者は衣装の占める空間で判断し、英語の返信は旅行者にどこまで事前調査を期待できるかを問うた。同じ乗車を異なる基準で見ている。",
      "Ein Beitrag vergleicht lokale Etikette mit dem Ausziehen der Schuhe in einer Wohnung. Ein zweiter japanischer Beitrag beurteilt das Kostüm nach seinem Platzbedarf. Eine englische Antwort fragt, wie viele ungeschriebene Erwartungen Reisende vernünftigerweise recherchieren können. So ergeben sich verschiedene Maßstäbe für dieselbe Fahrt.",
      "어떤 글은 현지 예절을 집에 들어갈 때 신발을 벗는 일에 비유했다. 또 다른 일본어 글은 의상이 차지하는 공간을 기준으로 삼았다. 영어 답글은 여행자에게 어느 정도까지 암묵적 관행을 미리 조사하라고 요구할 수 있는지 물었다. 같은 승차를 서로 다른 기준으로 판단했다.",
    ],
  ],
  [
    evidence[0].label,
    [
      "原帖与当事人的说法",
      "元投稿と当事者の説明",
      "Ausgangsbeitrag und Schilderung der Beteiligten",
      "원 게시물과 당사자의 설명",
    ],
  ],
  [
    evidence[0].text,
    [
      "12 月 1 日（UTC），miquyo 发布了据称在东京地铁拍摄的 Vesna Cosplay 照片。她随后说负面反应来自网上，现实中遇到的人很友好。这是当事人的说法，具体列车运营方仍未核实。",
      "12月1日（UTC）、miquyoは東京の地下鉄でのVesnaのコスプレとして写真を投稿した。後に否定的な反応はオンラインでのもので、現地では親切にされたと説明した。これは本人の説明で、鉄道事業者は未確認。",
      "Am 1. Dezember (UTC) veröffentlichte miquyo Bilder, die sie als Vesna-Cosplay in der U-Bahn in Tokio beschrieb. Später berichtete sie von negativen Reaktionen online und freundlichen Begegnungen vor Ort. Dies ist ihre Schilderung. Das Verkehrsunternehmen ist ungeklärt.",
      "12월 1일(UTC) miquyo는 도쿄 지하철에서 촬영한 Vesna 코스프레라고 소개한 사진을 게시했다. 이후 부정적 반응은 온라인에서 나왔고 현장에서는 친절한 사람을 만났다고 했다. 당사자의 설명이며 해당 운영사는 확인되지 않았다.",
    ],
  ],
  [
    evidence[1].label,
    [
      "列车上的摄影规定",
      "交通機関での撮影",
      "Fotografieren im öffentlichen Verkehr",
      "대중교통 촬영 지침",
    ],
  ],
  [
    evidence[1].text,
    [
      "东京 Metro 要求爱好者未经许可不要拍摄乘客或职员，并规定了拍摄安全条件。该文件没有明文禁止角色服。都营交通另有针对组织化取景的规定。判断哪些规定适用，须先确认运营方、具体行为及相应条款。",
      "東京メトロは無断で乗客や職員を撮影しないよう求め、安全条件も定める。この文書に明示的な衣装禁止はない。都営交通は別に組織的なロケ撮影の条件を設ける。適用には事業者、行為、該当条項の確認が必要。",
      "Tokyo Metro nennt Sicherheitsbedingungen und bittet, Fahrgäste und Personal nur mit Erlaubnis aufzunehmen. Ein Kostümverbot steht in diesem Dokument nicht. Toei veröffentlicht eigene Regeln für organisierte Drehs. Die Anwendung setzt die Identifikation von Betreiber, Handlung und einschlägiger Vorschrift voraus.",
      "도쿄메트로는 승객·직원을 무단 촬영하지 말도록 하고 안전 조건을 둔다. 해당 문서에는 의상 금지 명문이 없다. 도에이 교통은 조직적인 로케이션 촬영 규정을 따로 둔다. 어느 규정이 적용되는지 판단하려면 운영사와 행동, 해당 조항을 확인해야 한다.",
    ],
  ],
  [
    evidence[2].label,
    [
      "展会规则与二创政策",
      "イベント規則と二次創作の指針",
      "Veranstaltungsregeln und Richtlinien für Fanwerke",
      "행사 규정과 팬 창작 지침",
    ],
  ],
  [
    evidence[2].text,
    [
      "Comic Market 要求现场换装，禁止穿角色服到离场，适用范围是该展会。HoYoverse 帮助页介绍二创并链接使用指引。所引资料中没有针对本次事件的声明，也没有一概要求避免在公共场合 Cosplay。",
      "コミックマーケットは会場での更衣を求め、衣装での来退場を禁じる。同イベントの規定である。HoYoverseのヘルプは二次創作を説明して利用指針に案内する。引用資料に今回の声明や公共の場でのコスプレ全般を控える要求は見当たらない。",
      "Der Comic Market schreibt Umkleiden vor Ort vor und verbietet An- und Abreise im Kostüm. Das gilt für diese Veranstaltung. HoYoverse verweist zu Fanwerken auf Nutzungsrichtlinien. Die zitierten Quellen enthalten weder eine Stellungnahme zu diesem Vorfall noch eine allgemeine Forderung, Cosplay aus der Öffentlichkeit fernzuhalten.",
      "코믹마켓은 현장 환복을 요구하고 의상 차림의 도착·귀가를 금지한다. 해당 행사의 규정이다. 호요버스는 팬 창작 도움말과 이용 지침을 제공한다. 인용 자료에는 이번 사건에 관한 성명이나 모든 공공장소 코스프레를 삼가라는 요구가 없다.",
    ],
  ],
  [
    evidence[3].label,
    [
      "哪些说法仍无法证实？",
      "確認できていない点",
      "Welche Behauptungen bleiben offen?",
      "무엇이 아직 확인되지 않았나?",
    ],
  ],
  [
    evidence[3].text,
    [
      "所查资料未能证实乘客投诉、场地方或运营方警告、HoYoverse 反对，或本次事件导致许可撤回。多年社群自律与场地开放之间的因果关系也无法由这些资料确立。",
      "調べた範囲で乗客の苦情、会場・事業者の警告、HoYoverseの異議、今回に結び付く許可喪失は確認できなかった。長年の自主規制が会場の拡大をもたらしたという因果関係も確認できない。",
      "Die geprüften Quellen belegen weder eine Fahrgastbeschwerde noch eine Warnung eines Veranstalters oder Betreibers, einen Einspruch von HoYoverse oder einen entzogenen Zugang infolge des Falls. Auch ein ursächlicher Zusammenhang zwischen langjähriger Selbstregulierung und größerem Zugang zu Orten ließ sich nicht belegen.",
      "승객 민원, 장소·운영사의 경고, 호요버스의 이의 제기, 이번 일로 인한 허가 철회를 확인하지 못했다. 오랜 팬 자율규제가 장소 개방 확대로 이어졌다는 인과관계도 자료로 입증되지 않았다.",
    ],
  ],
  [
    hypotheses[0].label,
    [
      "H1 · 发帖语言与批评",
      "H1 · 投稿言語と批判",
      "H1 · Sprache und Kritik",
      "H1 · 언어와 비판",
    ],
  ],
  [
    hypotheses[0].text,
    [
      "最初整体分类中，日语 412 条有 238 条批评，其他语言的可读帖 231 条有 35 条批评。重复发言和平台可见性限制了向本次讨论之外的推广。",
      "初回の全体分類では日本語412件中238件、他言語の読める231件中35件が批判的だった。投稿者の重複と表示の偏りが一般化を制約する。",
      "In der ursprünglichen Gesamtwertung waren 238 von 412 japanischen und 35 von 231 lesbaren anderssprachigen Beiträgen kritisch. Mehrfachbeiträge und selektive Sichtbarkeit begrenzen Rückschlüsse über diese Diskussion hinaus.",
      "최초 전체 입장 분류에서 일본어 412건 중 238건, 기타 언어의 읽을 수 있는 글 231건 중 35건이 비판적이었다. 중복 작성자와 노출 편향이 일반화를 제한한다.",
    ],
  ],
  [
    hypotheses[1].label,
    [
      "H2 · 批评者的社群身份",
      "H2 · 批判者のコミュニティ所属",
      "H2 · Zugehörigkeit der Kritiker",
      "H2 · 비판자의 커뮤니티 소속",
    ],
  ],
  [
    hypotheses[1].text,
    [
      "定向查看的 8 个账号中，1 个有从事 Cosplay 的证据。这个小样本无法估计批评者中 Cosplayer 或二创作者的比例。仅凭熟悉礼仪、用语或头像插画不能确定成员身份。",
      "意図的に選んだ8プロフィール中1件でコスプレ活動の証拠があった。この小規模確認で批判者の活動者・二次創作者の割合は推定できない。礼儀の知識、言語、プロフィール画像だけでは所属を示せない。",
      "Unter acht gezielt geprüften Profilen zeigte eines aktive Cosplay-Praxis. Die Auswahl erlaubt keine Schätzung des Anteils von Cosplayern oder Fanschaffenden unter den Kritikern. Regelkenntnis, Sprache und Profilbilder belegen keine Zugehörigkeit.",
      "목적 표집한 프로필 8개 중 1개에서 코스프레 활동 근거가 있었다. 이 소표본으로 비판자 중 코스플레이어나 팬 창작자의 비율은 추정할 수 없다. 예절 지식, 사용 언어, 프로필 그림만으로 소속을 확인할 수 없다.",
    ],
  ],
  [
    hypotheses[2].label,
    [
      "H3 · 礼仪与实际伤害",
      "H3 · 礼儀と実害",
      "H3 · Etikette und tatsächlicher Schaden",
      "H3 · 예절과 실제 피해",
    ],
  ],
  [
    hypotheses[2].text,
    [
      "初次复核的 81 条中，53 条涉及礼仪或社群规范，14 条涉及公共秩序或隐私，话题可重叠。要求给乘客打码说明有人担忧隐私，实际干扰或乘客投诉仍需独立证据。",
      "初期の81件中、礼儀・ファン規範が53件、公共秩序・プライバシーが14件。論点は重複する。ぼかしの要望は懸念を示すが、実際の迷惑や乗客の苦情には別の証拠が要る。",
      "In der ersten Prüfung von 81 Beiträgen erwähnten 53 Etikette oder Fannormen und 14 öffentliche Ordnung oder Privatsphäre, mit möglichen Überschneidungen. Der Wunsch nach Verpixelung belegt eine Sorge. Eine tatsächliche Störung oder Beschwerde müsste separat belegt werden.",
      "초기 81건 중 53건이 예절·팬 규범, 14건이 공공질서·사생활을 언급했다. 주제는 겹칠 수 있다. 모자이크 요구는 사생활 우려를 보여 주며 실제 방해나 승객 항의에는 별도의 근거가 필요하다.",
    ],
  ],
  [
    hypotheses[3].label,
    [
      "H4 · 场地与版权限制",
      "H4 · 会場と著作権の制限",
      "H4 · Orts- und Urheberrechtsbeschränkungen",
      "H4 · 장소와 저작권 제한",
    ],
  ],
  [
    hypotheses[3].text,
    [
      "帖子预测了名誉损害、法律限制或权利人介入。所查资料未证实本案导致了新的限制。",
      "評判の悪化、法的制限、権利者の介入を予測する投稿があった。今回に起因する新たな制限は確認できなかった。",
      "Beiträge sagten Rufschäden, rechtliche Beschränkungen oder Eingriffe der Rechteinhaber voraus. Eine neue Beschränkung wegen dieses Falls ließ sich nicht bestätigen.",
      "글들은 평판 손상, 법적 제한, 권리자 개입을 예상했다. 조사한 자료로는 이번 사건으로 인한 새 제한이 확인되지 않았다.",
    ],
  ],
  [
    hypotheses[4].label,
    [
      "H5 · 排斥性言论的传播",
      "H5 · 排除的な言葉の届いた範囲",
      "H5 · Reichweite ausgrenzender Sprache",
      "H5 · 배척 발언의 확산",
    ],
  ],
  [
    hypotheses[4].text,
    [
      "一条获得 63 赞的回复要求当事人离开、永远别来，并泛指外国人。赞数较高的其他帖子中也有排斥性言论，另有帖子贬低日本人。",
      "記録時に63件の「いいね」があった返信が、外国人一般への決めつけとともに本人に退去と再訪しないことを要求した。上位の他投稿にも排除表現があり、日本人を蔑む表現もあった。",
      "Eine Antwort mit 63 Likes verlangte von der Cosplayerin zu gehen und nie zurückzukommen und verallgemeinerte über Ausländer. Auch weitere stärker gelikte Beiträge grenzten aus. Daneben fanden sich abwertende Aussagen über Japaner.",
      "기록 당시 좋아요 63개인 답글은 외국인을 일반화하며 당사자에게 떠나서 다시는 오지 말라고 했다. 다른 상위 글에도 배척 표현이 있었고 일본인을 비하하는 글도 있었다.",
    ],
  ],
  [
    hypotheses[5].label,
    [
      "H6 · 邀请来华与游戏产地",
      "H6 · 中国への招待とゲームの出自",
      "H6 · China und die Herkunft des Spiels",
      "H6 · 중국 초대와 게임의 기원",
    ],
  ],
  [
    hypotheses[5].text,
    [
      "有中文回复明确邀请她来中国，其中一条提到《原神》角色。另一条中文回复批评其行为时提到游戏源自中国。样本可证明这些论点出现过，但难以判断其普遍程度。",
      "中国語返信に中国への明示的な誘いがあり、1件は『原神』のキャラクターに結び付けた。別の中国語返信は行為を批判しつつゲームが中国発である点を挙げた。論点の存在は確認できるが広がりは不明。",
      "Chinesische Antworten luden ausdrücklich nach China ein. Eine bezog sich auf die Figur aus Genshin Impact. Eine weitere verwies bei ihrer Kritik am Verhalten auf den chinesischen Ursprung des Spiels. Die Beispiele belegen das Vorkommen, die Verbreitung bleibt ungewiss.",
      "중국어 답글이 중국에 명시적으로 초대했고 한 글은 《원신》 캐릭터와 연결했다. 또 다른 중국어 답글은 행동을 비판하면서 게임이 중국에서 나왔음을 언급했다. 논점의 존재는 확인되지만 얼마나 보편적인지는 알기 어렵다.",
    ],
  ],
  [
    hypotheses[6].label,
    [
      "H7 · 网络围攻的后果",
      "H7 · 集中的な非難の影響",
      "H7 · Folgen gehäufter Angriffe",
      "H7 · 집단 비난의 영향",
    ],
  ],
  [
    hypotheses[6].text,
    [
      "围攻可能令人不愿参与。要证明它真的减少了参与机会，需要后续许可或参与情况的变化，以及将变化与围攻联系起来的证据。",
      "非難の集中で参加をためらう可能性はある。実際に機会が減ったと示すには、その後の許可や参加の変化と、非難とのつながりを示す証拠が要る。",
      "Gehäufte Angriffe könnten von der Teilnahme abschrecken. Einen tatsächlichen Verlust an Zugang zu belegen, erfordert spätere Änderungen bei Genehmigungen oder Teilnahme sowie Belege für deren Zusammenhang mit den Angriffen.",
      "집단 비난은 참여를 위축시킬 수 있다. 실제 기회가 줄었다고 입증하려면 이후의 허가·참여 변화와 이를 집단 비난에 연결하는 근거가 필요하다.",
    ],
  ],
  [
    hypotheses[0].result,
    ["部分支持", "一部支持", "Teilweise gestützt", "부분적으로 뒷받침됨"],
  ],
  [
    hypotheses[1].result,
    ["证据不足", "根拠不足", "Unzureichende Belege", "근거 부족"],
  ],
  [
    hypotheses[4].result,
    [
      "在样本中得到支持",
      "標本内で支持",
      "In der Stichprobe gestützt",
      "표본에서 뒷받침됨",
    ],
  ],
  [
    study.participantContext[0].label,
    [
      "在嵌套回复中表示喜欢韩国",
      "返信への返信で韓国への親しみを表す",
      "Bekundet in einer verschachtelten Antwort Sympathie für Korea",
      "대댓글에서 한국에 애정을 표시",
    ],
  ],
  [
    study.participantContext[1].label,
    [
      "称反感来自网上，线下相遇很友好",
      "反発はネット上で、現地では親切にされたと説明",
      "Berichtet von Kritik online und freundlichen Begegnungen vor Ort",
      "온라인 비난과 현장에서의 친절한 만남을 설명",
    ],
  ],
  [
    study.participantContext[2].label,
    [
      "称车厢安静，拍照占用空间很小",
      "車内は静かで撮影場所は狭かったと説明",
      "Beschreibt den ruhigen Wagen und den geringen Platzbedarf",
      "객차가 조용했고 촬영 공간이 작았다고 설명",
    ],
  ],
  [
    study.participantContext[3].label,
    [
      "将对 Cosplay 的反应与自己的受骚扰经历作比较",
      "コスプレへの反応と自身の被害経験を比較",
      "Vergleicht die Reaktionen mit eigenen Belästigungserfahrungen",
      "코스프레 반응과 자신의 괴롭힘 경험을 비교",
    ],
  ],
  [
    study.participantContext[4].label,
    [
      "描述友好相遇，质疑着装限制",
      "友好的な出会いを語り衣装の制限に疑問を示す",
      "Schildert freundliche Begegnungen und hinterfragt Kostümregeln",
      "친절한 만남을 전하며 복장 제한에 의문을 제기",
    ],
  ],
  [
    study.participantContext[5].label,
    [
      "回应并驳回网上的批评",
      "ネット上の批判を退ける",
      "Weist die Onlinekritik zurück",
      "온라인 비판을 일축",
    ],
  ],
  [
    culture.sources[0].label,
    [
      "发出邀请时用「我们」介绍当地",
      "「我们」で地元を語る招待",
      "Ein örtliches „wir“ in der Einladung",
      "‘우리’로 현지를 설명한 초대",
    ],
  ],
  [
    culture.sources[1].label,
    [
      "借《原神》发出邀请，未说明与当地的联系",
      "『原神』に絡めた誘い、地元との関係は不明",
      "Einladung mit Spielbezug, Ortsbezug offen",
      "《원신》을 언급한 초대, 현지 연고 불명",
    ],
  ],
  [
    culture.sources[2].label,
    [
      "宽慰对方可以搭地铁，未说明与当地的联系",
      "地下鉄に乗れると安心させる誘い、地元との関係は不明",
      "Zusicherung zur Metro, Ortsbezug offen",
      "지하철 승차를 안심시키는 초대, 연고 불명",
    ],
  ],
  [
    culture.sources[3].label,
    [
      "客气道别后要求别再回来",
      "丁寧な見送りのあと再訪を拒む",
      "Höflicher Abschied mit Aufforderung, nie zurückzukommen",
      "정중한 배웅 뒤 다시 오지 말라고 요구",
    ],
  ],
  [
    culture.sources[4].label,
    [
      "借道别命令对方离开",
      "別れの言葉と退去要求",
      "Abschied mit Aufforderung zu gehen",
      "작별 인사와 퇴거 요구",
    ],
  ],
  [
    culture.sources[5].label,
    [
      "要求第三方去邀请对方",
      "第三者に招待を要求",
      "Aufforderung an Dritte, die Einladung auszusprechen",
      "제3자에게 초대를 요구",
    ],
  ],
  [
    culture.sources[6].label,
    [
      "讽刺地让中国接走游客",
      "中国に観光客を引き取れという皮肉",
      "Spöttischer Vorschlag, China solle die Touristen aufnehmen",
      "중국이 관광객을 데려가라는 비꼼",
    ],
  ],
  [
    culture.sources[7].label,
    [
      "替另一名评论者拟写邀请",
      "他の投稿者に言わせる招待文",
      "Einem anderen Kommentar vorgegebene Einladung",
      "다른 댓글 작성자에게 초대 문구를 제시",
    ],
  ],
  [
    culture.sources[8].label,
    [
      "引用名古屋旅游宣传语",
      "名古屋の観光広報を引用",
      "Zitat aus der Tourismuswerbung von Nagoya",
      "나고야 관광 문구를 인용",
    ],
  ],
  [
    culture.sources[9].label,
    [
      "比喻性地驱赶日本人",
      "日本人に向けた比喩的な排斥",
      "Bildliche Abweisung japanischer Menschen",
      "일본인을 향한 비유적 축출 발언",
    ],
  ],
  [
    argumentsReview[0].links[0].label,
    [
      "主张不成文的惯例仍应遵守",
      "不文の慣習も守るべきと主張",
      "Ungeschriebene Sitten seien verbindlich",
      "불문 관행도 지켜야 한다는 주장",
    ],
  ],
  [
    argumentsReview[0].links[1].label,
    [
      "追问谁有权执行粉丝规则",
      "ファンの規則を執行する権限を問う",
      "Frage nach der Befugnis zur Durchsetzung",
      "팬 규칙의 집행 권한을 질문",
    ],
  ],
  [
    argumentsReview[0].links[2].label,
    [
      "担忧活动空间收缩",
      "活動機会の縮小を懸念",
      "Sorge um künftige Möglichkeiten",
      "활동 기회 축소를 우려",
    ],
  ],
  [
    argumentsReview[1].links[0].label,
    [
      "指控侵犯版权",
      "著作権侵害を主張",
      "Behauptete Rechtsverletzung",
      "저작권 침해 주장",
    ],
  ],
  [
    argumentsReview[1].links[1].label,
    [
      "谈对角色和作者的尊重",
      "キャラクターと作者への敬意",
      "Respekt vor Figur und Urheber",
      "캐릭터와 창작자 존중",
    ],
  ],
  [
    argumentsReview[1].links[2].label,
    [
      "担忧名誉受损或限制加强",
      "評判悪化や規制への懸念",
      "Sorge um Ruf oder Auflagen",
      "평판·규제 우려",
    ],
  ],
  [
    argumentsReview[2].links[0].label,
    [
      "要求给乘客打码",
      "乗客へのぼかしを要望",
      "Bitte, einen Fahrgast unkenntlich zu machen",
      "승객 모자이크 요구",
    ],
  ],
  [
    argumentsReview[2].links[1].label,
    [
      "反对拍摄和发布",
      "撮影と公開に反対",
      "Einwand gegen Aufnahme und Veröffentlichung",
      "촬영·게시 반대",
    ],
  ],
  [
    argumentsReview[2].links[2].label,
    [
      "接受穿角色服乘车",
      "衣装での乗車を容認",
      "Zustimmung zur Fahrt im Kostüm",
      "의상 차림 승차 수용",
    ],
  ],
  [
    argumentsReview[3].links[0].label,
    [
      "提及隐私并侮辱当事人",
      "プライバシーへの言及と本人への侮辱",
      "Einwand zur Privatsphäre und Beleidigung der Cosplayerin",
      "사생활 우려와 당사자 모욕",
    ],
  ],
  [
    argumentsReview[3].links[1].label,
    [
      "对评论者使用敌意措辞",
      "投稿者への敵意ある表現",
      "Feindseligkeit gegenüber Kommentierenden",
      "댓글 작성자를 향한 적대 표현",
    ],
  ],
  [
    argumentsReview[4].links[0].label,
    [
      "中文帖对日本人的言论",
      "日本人についての中国語投稿",
      "Chinesischer Beitrag über Japaner",
      "일본인을 언급한 중국어 글",
    ],
  ],
  [
    argumentsReview[4].links[1].label,
    [
      "英语帖针对其他参与者",
      "他の参加者に向けた英語投稿",
      "Englischer Beitrag an andere Beteiligte",
      "다른 참여자를 겨냥한 영어 글",
    ],
  ],
  [
    evidence[0].links[0].label,
    ["X 上的原帖", "Xの元投稿", "Ausgangsbeitrag auf X", "X 원 게시물"],
  ],
  [
    evidence[0].links[1].label,
    [
      "当事人后续回应",
      "当事者の補足",
      "Spätere Antwort der Beteiligten",
      "당사자의 후속 답글",
    ],
  ],
  [
    evidence[1].links[0].label,
    [
      "东京 Metro 摄影指引",
      "東京メトロの撮影案内",
      "Fotohinweise von Tokyo Metro",
      "도쿄메트로 촬영 지침",
    ],
  ],
  [
    evidence[1].links[1].label,
    [
      "都营交通设施拍摄指引",
      "都営交通の施設撮影案内",
      "Drehhinweise von Toei",
      "도에이 시설 촬영 지침",
    ],
  ],
  [
    evidence[2].links[0].label,
    [
      "Comic Market 的 Cosplay 规则",
      "コミックマーケットのコスプレ規則",
      "Cosplay-Regeln des Comic Market",
      "코믹마켓 코스프레 규정",
    ],
  ],
  [
    evidence[2].links[1].label,
    [
      "HoYoverse 二创指引",
      "HoYoverseの二次創作案内",
      "HoYoverse-Richtlinien für Fanwerke",
      "호요버스 팬 창작 지침",
    ],
  ],
  [
    practices[0].items[0].scope,
    ["社群惯例", "コミュニティの慣習", "Gemeinschaftspraxis", "커뮤니티 관행"],
  ],
  [
    practices[0].items[1].scope,
    ["公共空间", "公共空間", "Öffentlicher Raum", "공공장소"],
  ],
  [
    practices[0].items[2].scope,
    ["公共交通", "公共交通", "Öffentlicher Verkehr", "대중교통"],
  ],
  [
    practices[0].items[3].scope,
    [
      "拍摄与发布",
      "撮影と公開",
      "Fotografie und Veröffentlichung",
      "촬영과 게시",
    ],
  ],
  [
    practices[1].items[0].scope,
    ["到场 · 丹麦", "来場 · デンマーク", "Anreise · Dänemark", "입장 · 덴마크"],
  ],
  [
    practices[1].items[1].scope,
    ["乘车 · 上海", "乗車 · 上海", "Mitfahrt · Shanghai", "승차 · 상하이"],
  ],
  [
    practices[1].items[2].scope,
    ["乘车 · 台北", "乗車 · 台北", "Mitfahrt · Taipeh", "승차 · 타이베이"],
  ],
  [
    practices[1].items[3].scope,
    [
      "摄影 · 纽约",
      "撮影 · ニューヨーク",
      "Fotografie · New York",
      "촬영 · 뉴욕",
    ],
  ],
  [
    practices[2].items[0].scope,
    [
      "共享空间 · 主办方与评论者",
      "共有空間 · 主催者と投稿者",
      "Gemeinsamer Raum · Veranstalter und Kommentar",
      "공유 공간 · 주최 측과 작성자",
    ],
  ],
  [
    practices[2].items[1].scope,
    [
      "隐私 · 运营方与评论者",
      "プライバシー · 事業者と投稿者",
      "Privatsphäre · Betreiber und Kommentare",
      "사생활 · 운영사와 작성자",
    ],
  ],
  [
    practices[2].items[2].scope,
    [
      "后续活动 · 主办方与评论者",
      "開催の継続 · 主催者と投稿者",
      "Künftiger Zugang · Veranstalter und Kommentare",
      "활동 지속 · 주최 측과 작성자",
    ],
  ],
  [
    practices[2].items[3].scope,
    [
      "作品声誉 · 研究与粉丝解读",
      "作品の評判 · 研究とファンの解釈",
      "Ansehen des Werks · Forschung und Fans",
      "작품 평판 · 연구와 팬의 해석",
    ],
  ],
  [
    practices[2].items[4].scope,
    [
      "分歧 · 评论原帖",
      "意見の違い · 投稿",
      "Meinungsunterschiede · Beiträge",
      "의견 차이 · 게시물",
    ],
  ],
  [
    practices[0].items[0].posts[0].label,
    [
      "认为个人也应遵守基本礼仪",
      "個人にも基本マナーが及ぶと主張",
      "Grundregeln sollen auch für Einzelne gelten",
      "개인도 기본 예절을 지켜야 한다는 주장",
    ],
  ],
  [
    practices[0].items[0].posts[1].label,
    [
      "认为入场规则仅适用于活动",
      "来場規則はイベントに限ると主張",
      "Anreiseregeln gelten nur für die Veranstaltung",
      "입장 규정은 행사 내에 한정된다는 주장",
    ],
  ],
  [
    practices[0].items[2].posts[0].label,
    [
      "讨论中引用名古屋市指引",
      "名古屋市の案内を引用",
      "Verweis auf Nagoyas städtische Hinweise",
      "나고야시 지침을 인용",
    ],
  ],
  [
    practices[0].items[3].posts[0].label,
    [
      "接受特殊穿着，但反对车内拍照",
      "服装は許容し車内撮影に反対",
      "Ungewöhnliche Kleidung akzeptiert, Aufnahmen im Zug abgelehnt",
      "특이한 복장은 수용하고 차내 촬영은 반대",
    ],
  ],
  [
    practices[0].items[3].posts[1].label,
    [
      "认为不打扰他人就可以穿角色服乘车",
      "迷惑がなければ衣装での乗車を容認",
      "Mitfahrt im Kostüm bei Rücksichtnahme akzeptiert",
      "남을 방해하지 않으면 의상 착용 승차 수용",
    ],
  ],
  [
    practices[1].items[1].posts[0].label,
    [
      "邀请来华并宽慰对方可以穿角色服搭地铁",
      "中国に招き、衣装で地下鉄に乗れると説明",
      "Einladung nach China mit Zusicherung zur Metrofahrt im Kostüm",
      "중국에 초대하며 의상 차림 지하철 승차가 가능하다고 설명",
    ],
  ],
  [
    practices[2].items[0].posts[0].label,
    [
      "解释粉丝为何避免惊扰路人",
      "通行人を驚かせないようにする理由",
      "Begründung für Rücksicht gegenüber Passanten",
      "행인을 놀라게 하지 않으려는 이유",
    ],
  ],
  [
    practices[2].items[1].posts[0].label,
    [
      "请给照片中的路人打码",
      "写り込んだ人のぼかしを求める",
      "Bitte um Verpixelung einer Person im Bild",
      "사진 속 인물의 모자이크 요구",
    ],
  ],
  [
    practices[2].items[1].posts[1].label,
    [
      "分别讨论着装与拍到路人",
      "衣装と通行人の撮影を区別",
      "Trennt Kleidung von Aufnahmen unbeteiligter Personen",
      "의상과 행인 촬영을 구분",
    ],
  ],
  [
    practices[2].items[2].posts[0].label,
    [
      "将社群规则与多年积累的信任相连",
      "慣習と長年の信頼を結び付ける",
      "Verbindet Gemeinschaftsregeln mit gewachsenem Vertrauen",
      "공동체 규칙을 오랜 신뢰와 연결",
    ],
  ],
  [
    practices[2].items[2].posts[1].label,
    [
      "担忧投诉会带来限制",
      "苦情による制限を懸念",
      "Befürchtet Einschränkungen nach Beschwerden",
      "민원에 따른 제한 우려",
    ],
  ],
  [
    practices[2].items[3].posts[0].label,
    [
      "认为穿角色服的人会被视为作品的代表",
      "着る人が作品を代表すると見られうると指摘",
      "Cosplayer könnten als Vertreter des Werks wahrgenommen werden",
      "코스플레이어가 작품을 대표한다고 보일 수 있다는 의견",
    ],
  ],
  [
    practices[2].items[3].posts[1].label,
    [
      "要求尊重作者和角色",
      "作者とキャラクターへの敬意を求める",
      "Fordert Respekt vor Urheber und Figur",
      "창작자와 캐릭터를 존중하라는 주장",
    ],
  ],
  [
    practices[2].items[3].posts[2].label,
    [
      "要求为侵权指控提供证据",
      "侵害主張の根拠を問う",
      "Fordert Belege für eine Rechtsverletzung",
      "침해 주장의 근거를 요구",
    ],
  ],
  [
    practices[2].items[4].posts[0].label,
    [
      "以进屋脱鞋作比喻",
      "靴を脱ぐ習慣にたとえる",
      "Vergleich mit dem Ausziehen der Schuhe",
      "집에서 신발을 벗는 일에 비유",
    ],
  ],
  [
    practices[2].items[4].posts[1].label,
    [
      "比较大翅膀装饰和普通服装的占地",
      "大きな翼と普段着の場所の取り方を比較",
      "Platzbedarf großer Flügel im Vergleich zu Alltagskleidung",
      "큰 날개와 일상복의 공간 점유 비교",
    ],
  ],
  [
    practices[2].items[4].posts[2].label,
    [
      "询问游客如何预知不成文的期待",
      "旅行者が暗黙の期待を予測できるかを問う",
      "Fragt, welche Erwartungen Reisende vorhersehen können",
      "여행자가 암묵적 기대를 미리 알 수 있는지 질문",
    ],
  ],
  ["In this study", ["文章目录", "目次", "Inhalt", "목차"]],
  ["Coverage", ["样本与原文", "収集範囲", "Stichprobe", "수집 범위"]],
  [
    "Arguments and hostility targets",
    [
      "论点与敌意对象",
      "主張と敵意の対象",
      "Argumente und Angriffsziele",
      "논점과 적대 대상",
    ],
  ],
  [
    "Stance by question and overall tone",
    [
      "各问题的立场与语气",
      "論点別の立場と語調",
      "Positionen und Ton",
      "질문별 입장과 어조",
    ],
  ],
  ["Evidence", ["证据核查", "証拠の検討", "Beleglage", "근거 검토"]],
  ["Hypotheses", ["研究假设", "仮説", "Hypothesen", "연구 가설"]],
  ["Methods", ["研究方法", "調査方法", "Methode", "연구 방법"]],
  [
    "What was captured",
    [
      "这次研究收录了哪些帖子？",
      "どの投稿を収録したか",
      "Welche Beiträge wurden erfasst?",
      "어떤 게시물을 수집했나?",
    ],
  ],
  [
    "Which text did we analyze?",
    [
      "分析使用的是哪个版本的文字？",
      "どの本文を分析したか",
      "Welcher Wortlaut wurde ausgewertet?",
      "어떤 텍스트를 분석했나?",
    ],
  ],
  [
    "Public mirror",
    ["公开镜像", "公開ミラー", "Öffentlicher Spiegel", "공개 미러"],
  ],
  [
    "Spanish summary",
    [
      "西班牙语梳理",
      "スペイン語のまとめ",
      "Spanische Zusammenfassung",
      "스페인어 요약",
    ],
  ],
  [
    "Korean post about street cosplay",
    [
      "讨论街头 Cosplay 的韩语帖",
      "街中のコスプレに関する韓国語投稿",
      "Koreanischer Beitrag über Straßen-Cosplay",
      "거리 코스프레를 다룬 한국어 글",
    ],
  ],
  [
    "Read the original posts",
    [
      "查阅原帖档案",
      "収録原文を読む",
      "Originalbeiträge lesen",
      "원문 찾아보기",
    ],
  ],
  [
    "The participant’s six posts",
    [
      "当事人发布的 6 条帖子",
      "当事者の6投稿",
      "Sechs Beiträge der Beteiligten",
      "당사자의 글 6건",
    ],
  ],
  [
    "Compare all 665 records by language and open the posts",
    [
      "按语言比较 665 条记录并查阅原帖",
      "665件を言語別に比較し原文を開く",
      "665 Einträge nach Sprache vergleichen und öffnen",
      "언어별로 665건 비교하고 원문 보기",
    ],
  ],
  [
    "What people argued and whom they targeted",
    [
      "人们在争论什么？批评指向谁？",
      "何が争われ、誰が批判されたか",
      "Worum wurde gestritten und gegen wen richtete sich die Kritik?",
      "무엇을 두고 다퉜고 누구를 비판했나?",
    ],
  ],
  [
    "The close reading covers all 665 third-party records, with a main argument for each readable post and a source link for every record. Hostile wording was reviewed for its target separately.",
    [
      "细读涵盖全部 665 条第三方记录。可读帖子各记一个主论点，每条记录保留来源链接，另行判断敌意措辞具体针对谁。",
      "第三者665件すべてを精読の対象とし、読める投稿ごとに主要論点を一つ付け、全件に出典リンクを残した。敵意ある表現の対象は別に確認した。",
      "Die genaue Lektüre umfasst alle 665 Einträge Dritter. Jeder lesbare Beitrag erhielt ein Hauptargument, jeder Eintrag einen Quellenlink. Das Ziel feindseliger Äußerungen wurde separat geprüft.",
      "제3자 기록 665건 전체를 검토했다. 읽을 수 있는 글마다 주된 논점 하나를 기록하고 모든 기록에 출처 링크를 남겼다. 적대 표현의 대상은 별도로 판정했다.",
    ],
  ],
  [
    "Explore the counts and captured posts",
    [
      "查看统计和对应原帖",
      "件数と投稿を確認",
      "Zahlen und Belege ansehen",
      "집계와 원문 보기",
    ],
  ],
  [
    "What positions did writers take on each question?",
    [
      "对每个问题，发言者分别持什么立场？",
      "各論点で投稿者はどんな立場を取ったか",
      "Welche Positionen nahmen die Schreibenden zu den einzelnen Fragen ein?",
      "각 질문에서 작성자들은 어떤 입장을 취했나?",
    ],
  ],
  [
    "Read the Japanese post",
    [
      "查看这条日语原帖",
      "日本語の投稿を読む",
      "Japanischen Beitrag lesen",
      "일본어 원문 보기",
    ],
  ],
  [
    "See the chart and original posts",
    [
      "打开图表和对应原帖",
      "図表と原文を見る",
      "Grafik und Originalbeiträge öffnen",
      "차트와 원문 보기",
    ],
  ],
  [
    "Original overall response and emotional tone",
    [
      "整体立场与情绪语气",
      "当初の全体的立場と語調",
      "Ursprüngliche Gesamtposition und Ton",
      "최초 전체 입장과 감정적 어조",
    ],
  ],
  [
    "Overall response",
    ["整体立场", "全体的立場", "Gesamtposition", "전체 입장"],
  ],
  [
    "Emotional tone",
    ["情绪语气", "感情・語調", "Emotionaler Ton", "감정적 어조"],
  ],
  [
    "readable posts",
    [
      "条可读帖子",
      "件の判読可能な投稿",
      "lesbare Beiträge",
      "건의 판독 가능한 글",
    ],
  ],
  [
    "What the evidence supports",
    [
      "现有证据能支持什么？",
      "資料で確かめられること",
      "Was die Quellen belegen",
      "자료가 뒷받침하는 내용",
    ],
  ],
  [
    "Research hypotheses",
    [
      "研究假设与核查结果",
      "仮説の検討結果",
      "Prüfung der Hypothesen",
      "연구 가설 검토 결과",
    ],
  ],
  [
    "Methods and limits",
    [
      "研究方法与局限",
      "方法と限界",
      "Methoden und Grenzen",
      "연구 방법과 한계",
    ],
  ],
  [
    "Official quote feed",
    ["X 官方引用列表", "Xの引用一覧", "Zitatansicht auf X", "X 공식 인용 목록"],
  ],
  [
    "X search documentation",
    ["X 搜索说明", "Xの検索ドキュメント", "X-Suchdokumentation", "X 검색 문서"],
  ],
  ["Post cutoff", ["发帖截止", "投稿締切", "Erfassungsstichtag", "게시 마감"]],
  ["View on X", ["在 X 查看", "Xで見る", "Auf X ansehen", "X에서 보기"]],
  [
    "Read the captured posts",
    [
      "展开原帖",
      "収録原文を開く",
      "Originalbeiträge aufklappen",
      "수집 원문 펼치기",
    ],
  ],
  ["posts", ["条帖子", "件", "Beiträge", "건"]],
  [
    "Open the charts",
    ["查看互动图表", "図表を開く", "Grafiken öffnen", "인터랙티브 차트 보기"],
  ],
  [
    "Source languages",
    ["原帖语言", "投稿言語", "Sprachen der Beiträge", "원문 언어"],
  ],
  [
    "Other languages",
    ["其他语言", "その他の言語", "Weitere Sprachen", "기타 언어"],
  ],
  [
    "Report language",
    ["报告语言", "レポートの言語", "Berichtssprache", "보고서 언어"],
  ],
  [
    references.machi.label,
    [
      "Kikuchi 与 Shizuka · 宫代町研究，第 25 页（日语 PDF）",
      "Kikuchi・Shizuka · 宮代町の研究、25頁（PDF）",
      "Kikuchi und Shizuka · Studie zu Miyashiro, S. 25 (PDF, JA)",
      "Kikuchi·Shizuka · 미야시로 연구 25쪽(일본어 PDF)",
    ],
  ],
  [
    references.comic.label,
    [
      "Comic Market 108 · 更衣与摄影",
      "コミックマーケット108 · 更衣と撮影",
      "Comic Market 108 · Umkleiden und Fotografie",
      "코믹마켓 108 · 환복과 촬영",
    ],
  ],
  [
    references.ike.label,
    [
      "池袋万圣节 2026 · 参与规则",
      "池袋ハロウィン2026 · 参加規則",
      "Ikebukuro Halloween 2026 · Teilnahmebedingungen",
      "이케부쿠로 할로윈 2026 · 참가 규정",
    ],
  ],
  [
    references.city.label,
    [
      "名古屋市 · 公共交通（日语）",
      "名古屋市 · 公共交通機関",
      "Stadt Nagoya · Öffentlicher Verkehr (JA)",
      "나고야시 · 대중교통(일본어)",
    ],
  ],
  [
    references.park.label,
    [
      "acosta! 鹤舞公园 · 驾车到场（日语）",
      "acosta! 鶴舞公園 · 車での来場",
      "acosta! Tsuruma-Park · Anreise per Auto (JA)",
      "acosta! 쓰루마 공원 · 자동차 입장(일본어)",
    ],
  ],
  [
    references.metro.label,
    [
      "东京 Metro · 摄影问答（日语）",
      "東京メトロ · 撮影に関するFAQ",
      "Tokyo Metro · Foto-FAQ (JA)",
      "도쿄메트로 · 촬영 FAQ(일본어)",
    ],
  ],
  [
    references.meicos.label,
    [
      "Meicos · 移动和发布规则（日语）",
      "メイコス · 移動・掲載規則",
      "Meicos · Regeln zu Anreise und Veröffentlichung (JA)",
      "메이코스 · 이동 및 게시 규정(일본어)",
    ],
  ],
  [
    references.jr.label,
    [
      "JR 东日本 · 茅崎活动，第 1(5) 节（日语 PDF）",
      "JR東日本 · 茅ケ崎の企画、第1項(5)（PDF）",
      "JR East · Veranstaltung in Chigasaki, §1(5) (PDF, JA)",
      "JR동일본 · 지가사키 행사 제1항(5)(일본어 PDF)",
    ],
  ],
  [
    references.denmark.label,
    [
      "丹麦 Comic Con · Cosplay 更衣区",
      "Comic Con Denmark · 更衣スペース",
      "Comic Con Denmark · Umkleiden",
      "덴마크 코믹콘 · 탈의 공간",
    ],
  ],
  [
    references.sh.label,
    [
      "看看新闻 · 上海地铁回应，2024 年 1 月 12 日",
      "看看新聞 · 上海地下鉄の説明、2024年1月12日（中国語）",
      "Knews · Stellungnahme der Metro Shanghai, 12. Januar 2024 (ZH)",
      "칸칸뉴스 · 상하이 지하철 답변, 2024년 1월 12일(중국어)",
    ],
  ],
  [
    references.taipei.label,
    [
      "台北捷运 · 乘客穿着指引",
      "台北メトロ · 乗客の服装案内（中国語）",
      "Metro Taipeh · Hinweise zur Kleidung (ZH)",
      "타이베이 MRT · 승객 복장 안내(중국어)",
    ],
  ],
  [
    references.ny.label,
    [
      "纽约 Comic Con · Cosplay Central",
      "ニューヨークComic Con · Cosplay Central",
      "New York Comic Con · Cosplay Central",
      "뉴욕 코믹콘 · Cosplay Central",
    ],
  ],
  [
    references.jpcc.label,
    [
      "日本 Cosplay 委员会 · 照片发布（日语）",
      "日本コスプレ委員会 · 写真の掲載",
      "Japan Cosplay Committee · Fotos veröffentlichen (JA)",
      "일본 코스프레 위원회 · 사진 게시(일본어)",
    ],
  ],
]);

export function reportTranslator(locale: ReportLocale) {
  const offset = reportLocales.indexOf(locale) - 1;
  return (source: string) => {
    if (locale === "en") return source;
    const value = editions.get(source)?.[offset];
    if (!value) throw new Error(`Missing ${locale} report copy for ${source}`);
    return value;
  };
}
