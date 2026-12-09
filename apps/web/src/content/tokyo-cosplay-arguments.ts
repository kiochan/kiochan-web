type Labels = readonly [string, string, string, string, string];

type Finding = {
  label: Labels;
  posts: readonly string[];
};

export const argumentCopy = {
  title: [
    "What commenters argued",
    "评论者具体在争论什么",
    "投稿者は何を主張したか",
    "Was die Kommentierenden vorbrachten",
    "댓글 작성자들은 무엇을 두고 논쟁했나요?",
  ],
  intro: [
    "Compare the claims writers made, then check whom hostile wording targeted. Select a count to read the captured posts and see their X links.",
    "先看评论者具体主张什么，再看敌意语气指向谁。点击数字可查看采集到的正文和 X 原帖链接。",
    "投稿者の主張と、敵意の向け先を確認できます。件数を選ぶと、収集した本文と X のリンクが表示されます。",
    "Vergleiche die Aussagen der Verfassenden und prüfe, gegen wen sich feindselige Formulierungen richten. Wähle eine Zahl, um die erfassten Texte und X-Links zu sehen.",
    "작성자의 구체적인 주장과 적대적 표현의 대상을 비교할 수 있습니다. 숫자를 누르면 수집한 본문과 X 원문 링크가 표시됩니다.",
  ],
  scope: [
    "The argument review covers 19 posts previously tagged for copyright, creator respect, public order, or privacy. One post can support several findings. Silence on an issue gives no basis for assigning a view.",
    "这里复核了此前标为版权、创作者尊重、公共秩序或隐私的 19 条帖子。一帖可以涉及多项主张。帖子没提到某个问题，就没有依据判断发帖者对此的看法。",
    "著作権、制作者への敬意、公共の秩序、プライバシーに分類された19件を再確認しました。一つの投稿が複数の項目に該当します。言及のない論点については立場を判定していません。",
    "Die Analyse umfasst 19 Beiträge, die zuvor Urheberrecht, Respekt vor Kreativen, öffentlicher Ordnung oder Privatsphäre zugeordnet wurden. Ein Beitrag kann mehrere Aussagen enthalten. Ohne Erwähnung wurde keine Position zugeordnet.",
    "앞서 저작권, 창작자 존중, 공공질서 또는 사생활로 분류한 게시물 19건을 다시 검토했습니다. 한 게시물에 여러 주장이 담길 수 있습니다. 언급하지 않은 문제에 대해서는 작성자의 입장을 추정할 수 없습니다.",
  ],
  posts: ["Posts", "帖子数", "投稿数", "Beiträge", "게시물 수"],
  hostileTarget: [
    "Target of hostile wording",
    "敌意语气指向",
    "敵意の向け先",
    "Ziel der feindseligen Wortwahl",
    "적대적 표현의 대상",
  ],
  claim: [
    "Claim in the post",
    "帖子提出的主张",
    "投稿者の主張",
    "Aussage im Beitrag",
    "게시물의 주장",
  ],
  overview: [
    "Compare the full sample",
    "查看整体对比图",
    "全体の比較グラフへ",
    "Gesamtstichprobe vergleichen",
    "전체 표본 비교",
  ],
} as const;

export const argumentGroups = [
  {
    title: [
      "Copyright and respect for the work",
      "版权与对作品的尊重",
      "著作権と作品への敬意",
      "Urheberrecht und Respekt vor dem Werk",
      "저작권과 원작에 대한 존중",
    ],
    note: [
      "None of these six writers explicitly said copyright was irrelevant to the incident.",
      "这 6 条帖子中，没有作者明确表示版权与此事无关。",
      "この6件に、著作権は今回の件と無関係だと明言した投稿はありませんでした。",
      "In diesen sechs Beiträgen erklärte niemand ausdrücklich, dass das Urheberrecht für den Vorfall unerheblich sei.",
      "이 게시물 6건 중 저작권이 이번 사건과 무관하다고 명시한 글은 없었습니다.",
    ],
    findings: [
      {
        label: [
          "The writer claims public cosplay infringes copyright",
          "发帖者主张公开 Cosplay 涉及侵权",
          "投稿者は公共の場でのコスプレが著作権侵害だと主張",
          "Verfassende behaupten, Cosplay im öffentlichen Raum verletze Urheberrechte",
          "작성자는 공공장소에서의 코스프레가 저작권을 침해한다고 주장함",
        ],
        posts: ["2128434484592927229"],
      },
      {
        label: [
          "The writer says the cosplayer disrespects the character",
          "发帖者认为这位 Cosplayer 不尊重所扮演的角色",
          "投稿者はコスプレイヤーがキャラクターに敬意を欠くと指摘",
          "Verfassende sehen im Verhalten der Cosplayerin mangelnden Respekt vor der Figur",
          "작성자는 코스플레이어가 해당 캐릭터를 존중하지 않았다고 주장함",
        ],
        posts: ["2128486011256881425", "2128310039819784221"],
      },
      {
        label: [
          "The writer explicitly says the cosplayer disrespects the creator",
          "发帖者明确认为这位 Cosplayer 不尊重创作者",
          "投稿者はコスプレイヤーが制作者に敬意を欠くと明言",
          "Verfassende werfen der Cosplayerin ausdrücklich mangelnden Respekt vor den Kreativen vor",
          "작성자는 코스플레이어가 창작자를 존중하지 않았다고 명시함",
        ],
        posts: ["2128310039819784221"],
      },
      {
        label: [
          "The writer fears harm to the work’s reputation or consequences for its creators",
          "发帖者担心拍摄会损害原作的形象，或给创作者添麻烦",
          "投稿者は原作の評判や制作者への悪影響を懸念",
          "Verfassende befürchten Schaden für den Ruf des Werks oder Nachteile für die Kreativen",
          "작성자는 촬영이 원작의 평판을 해치거나 창작자에게 피해를 줄까 우려함",
        ],
        posts: [
          "2128479554436313089",
          "2128420811552039300",
          "2128309159292739770",
        ],
      },
    ],
  },
  {
    title: [
      "Passenger privacy and posting photos",
      "乘客隐私与公开照片",
      "乗客のプライバシーと写真の公開",
      "Privatsphäre der Fahrgäste und Veröffentlichung von Fotos",
      "승객의 사생활과 사진 공개",
    ],
    findings: [
      {
        label: [
          "The writer objects to a passenger appearing in the photo or asks for the face to be blurred",
          "发帖者指出乘客入镜的问题，或要求给乘客的脸打码",
          "投稿者は乗客の写り込みを問題視するか、顔をぼかすよう求める",
          "Verfassende beanstanden sichtbare Fahrgäste oder fordern, ihre Gesichter unkenntlich zu machen",
          "작성자는 승객이 사진에 나온 점을 문제 삼거나 얼굴을 가려 달라고 요구함",
        ],
        posts: [
          "2128790768622178593",
          "2128412369789628805",
          "2128163093192884447",
          "2128157304726159602",
          "2128154496622825952",
        ],
      },
      {
        label: [
          "The writer asks people to avoid filming in the train and posting the footage online",
          "发帖者要求避免在车厢内拍摄，也不要把拍到的内容发到网上",
          "投稿者は車内撮影や撮った画像のネット投稿を控えるよう求める",
          "Verfassende bitten darum, Aufnahmen im Zug und deren Veröffentlichung im Netz zu unterlassen",
          "작성자는 전철 내 촬영과 촬영물의 온라인 게시를 자제해 달라고 요청함",
        ],
        posts: ["2128434243512770728"],
      },
    ],
  },
  {
    title: [
      "Disruption, safety and rules",
      "是否扰民、安全顾虑与规则",
      "迷惑、安全上の懸念、ルール",
      "Störung, Sicherheit und Regeln",
      "타인에 대한 피해, 안전 문제와 규칙",
    ],
    findings: [
      {
        label: [
          "The writer says filming in the train or in that location bothers other people",
          "发帖者认为在车厢或该场所拍摄会打扰他人",
          "投稿者は車内やその場所での撮影が迷惑になると主張",
          "Verfassende sehen Aufnahmen im Zug oder an diesem Ort als Belästigung",
          "작성자는 전철 안이나 해당 장소에서의 촬영이 타인에게 불편을 준다고 주장함",
        ],
        posts: ["2128508487114309830", "2128271040954638522"],
      },
      {
        label: [
          "The writer raises a safety concern about cosplay in public",
          "发帖者认为公共场所 Cosplay 可能带来治安或安全问题",
          "投稿者は公共の場でのコスプレに安全上の懸念を示す",
          "Verfassende äußern Sicherheitsbedenken zu Cosplay im öffentlichen Raum",
          "작성자는 공공장소에서의 코스프레와 관련된 안전 문제를 제기함",
        ],
        posts: ["2128520389529866742", "2128492869946417197"],
      },
      {
        label: [
          "The writer says wearing cosplay on transit is fine when it does not disturb others",
          "发帖者认为，只要不打扰别人，穿 Cosplay 服装乘车可以接受",
          "投稿者は他人に迷惑をかけなければ衣装のまま乗車してよいと考える",
          "Verfassende halten Kostüme im Nahverkehr für akzeptabel, solange niemand gestört wird",
          "작성자는 타인에게 피해를 주지 않으면 코스프레 의상을 입고 승차해도 된다고 봄",
        ],
        posts: ["2128403041846170104", "2128164741403361431"],
      },
      {
        label: [
          "The writer claims public photography of cosplay requires permission or is unlawful",
          "发帖者声称在公共场所拍摄 Cosplay 需要许可，否则违法",
          "投稿者は公共の場でのコスプレ撮影は許可が必要、または違法だと主張",
          "Verfassende behaupten, Cosplay-Aufnahmen im öffentlichen Raum seien genehmigungspflichtig oder rechtswidrig",
          "작성자는 공공장소에서 코스프레를 촬영하려면 허가가 필요하거나 촬영 자체가 위법이라고 주장함",
        ],
        posts: ["2128434484592927229"],
      },
      {
        label: [
          "The writer disputes that cosplay is banned by the metro or prohibited by law",
          "发帖者反驳地铁运营方或法律禁止 Cosplay 的说法",
          "投稿者は地下鉄の規則や法律でコスプレが禁じられているという見方に反論",
          "Verfassende bestreiten, dass die Metro oder das Gesetz Cosplay verbietet",
          "작성자는 지하철 운영사나 법률이 코스프레를 금지한다는 주장에 반박함",
        ],
        posts: ["2129917652000968855", "2128403041846170104"],
      },
    ],
  },
] as const satisfies readonly {
  title: Labels;
  note?: Labels;
  findings: readonly Finding[];
}[];
