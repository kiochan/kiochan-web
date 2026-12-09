import type { AuditLabels } from "./tokyo-cosplay-audit";
import coding from "./tokyo-cosplay-positions.json" with { type: "json" };

export const topicNames: Record<string, AuditLabels> = {
  attire: [
    "Wearing cosplay in public",
    "公共场所穿 Cosplay 服装",
    "公共の場でのコスプレ",
    "Cosplay in der Öffentlichkeit",
    "공공장소에서의 코스프레",
  ],
  photo: [
    "Photography on trains",
    "车厢内拍照",
    "車内撮影",
    "Fotografieren im Zug",
    "열차 안 촬영",
  ],
  passenger: [
    "Passenger privacy and image sharing",
    "乘客入镜与照片公开",
    "乗客の写り込みと写真の公開",
    "Privatsphäre und Bildveröffentlichung",
    "승객 노출과 사진 공개",
  ],
  disruption: [
    "Space and inconvenience to passengers",
    "占用空间与乘客通行",
    "スペースと乗客の通行",
    "Platzbedarf und Behinderung von Fahrgästen",
    "공간 점유와 승객 통행",
  ],
  safety: [
    "Safety in public spaces",
    "公共场所的安全风险",
    "公共の場での安全",
    "Sicherheit im öffentlichen Raum",
    "공공장소 안전",
  ],
  venues: [
    "Event boundaries and changing rooms",
    "活动场地与更衣规定",
    "イベント会場と着替えのルール",
    "Veranstaltungsorte und Umkleideregeln",
    "행사 장소와 환복 규칙",
  ],
  norms: [
    "Local customs and cosplay etiquette",
    "当地习惯与 Cosplay 圈内礼仪",
    "地域の慣習とコスプレマナー",
    "Lokale Gepflogenheiten und Cosplay-Etikette",
    "지역 관습과 코스프레 예절",
  ],
  guidance: [
    "How visitors learn the rules",
    "访客如何得知规则",
    "訪問者へのルールの周知",
    "Informationen über Regeln für Gäste",
    "방문객이 규칙을 알 수 있는 방법",
  ],
  permission: [
    "Formal rules and venue permission",
    "明文规定与场地方许可",
    "明文化された規則と施設の許可",
    "Schriftliche Regeln und Genehmigungen vor Ort",
    "명문화된 규정과 장소 허가",
  ],
  copyrightLaw: [
    "Copyright and licensing",
    "版权与权利人授权",
    "著作権と権利者の許諾",
    "Urheberrecht und Lizenzen",
    "저작권과 이용 허락",
  ],
  creatorRespect: [
    "Treatment of the work and its creators",
    "对原作、角色与创作者的尊重",
    "作品・キャラクター・作者への敬意",
    "Umgang mit Werk, Figuren und Urhebern",
    "원작·캐릭터·창작자 존중",
  ],
  reputation: [
    "Reputation of fans and the community",
    "爱好者与社群的公众形象",
    "ファンやコミュニティの評判",
    "Ansehen der Fans und der Community",
    "팬과 커뮤니티의 평판",
  ],
  restrictions: [
    "Future bans and loss of venues",
    "未来禁令与活动场地减少",
    "規制強化と会場の減少",
    "Künftige Verbote und Verlust von Veranstaltungsorten",
    "규제 강화와 행사 장소 감소",
  ],
  backlash: [
    "Online criticism of the cosplayer",
    "对当事人的网评与围攻",
    "本人への批判や集中攻撃",
    "Onlinekritik an der Cosplayerin",
    "당사자에 대한 온라인 비판과 집단 공격",
  ],
  regional: [
    "Practices across cities and countries",
    "不同地区的 Cosplay 做法",
    "地域や国ごとのコスプレ事情",
    "Cosplay-Praxis in verschiedenen Regionen",
    "지역별 코스프레 관행",
  ],
  visitors: [
    "Invitations and demands to leave",
    "邀请来访与要求离开",
    "訪問の誘いと退去要求",
    "Einladungen und Aufforderungen zu gehen",
    "방문 초대와 퇴거 요구",
  ],
  identity: [
    "Nationality and group stereotypes",
    "国籍与群体刻板印象",
    "国籍と集団への決めつけ",
    "Nationalität und Stereotype",
    "국적과 집단 고정관념",
  ],
  exchange: [
    "Disputes between commenters",
    "评论者之间的争执",
    "投稿者同士の応酬",
    "Streit unter Kommentierenden",
    "댓글 작성자 간의 논쟁",
  ],
  appearance: [
    "Costume and character portrayal",
    "服装造型与角色演绎",
    "衣装とキャラクターの表現",
    "Kostüm und Figurendarstellung",
    "의상과 캐릭터 표현",
  ],
  person: [
    "The cosplayer and her motives",
    "对当事人及其动机的评价",
    "本人と動機への評価",
    "Die Cosplayerin und ihre Motive",
    "당사자와 그 동기",
  ],
  rail: [
    "Train and operator identification",
    "列车与运营方辨认",
    "列車と運行会社の特定",
    "Zug und Betreiber",
    "열차 및 운영사 확인",
  ],
  otherFocus: [
    "Side discussions or unclear topic",
    "旁支讨论或主题不明",
    "周辺の話題・主題不明",
    "Nebenthemen oder unklarer Bezug",
    "곁가지 논의 또는 주제 불명",
  ],
};
export const subjectNames = {
  wear: [
    "Wearing cosplay in public",
    "在公共场所穿 Cosplay 服装",
    "公共の場でのコスプレ",
    "Cosplay in der Öffentlichkeit",
    "공공장소 코스프레",
  ],
  shoot: [
    "Taking photos on the train",
    "在车厢内拍照",
    "車内での撮影",
    "Fotos im Zug",
    "열차 안 사진 촬영",
  ],
  attacks: [
    "Online criticism of the cosplayer",
    "网友对当事人的批评与围攻",
    "本人への批判や集中攻撃",
    "Onlinekritik an der Cosplayerin",
    "당사자에 대한 온라인 비판",
  ],
  privacy: [
    "Passengers appearing in photos",
    "乘客入镜与隐私风险",
    "乗客の写り込みとプライバシー",
    "Fahrgäste im Bild und Privatsphäre",
    "승객 노출과 사생활",
  ],
  rights: [
    "Copyright restrictions on cosplay",
    "Cosplay 是否涉及侵权",
    "コスプレと著作権侵害",
    "Cosplay und Urheberrechtsverletzungen",
    "코스프레의 저작권 침해 여부",
  ],
  respect: [
    "Harm or disrespect to the original work",
    "是否损害或不尊重原作与作者",
    "作品や作者への悪影響や敬意",
    "Schaden oder Respektlosigkeit gegenüber dem Werk",
    "원작과 창작자에 대한 피해나 무례",
  ],
} as const satisfies Record<string, AuditLabels>;
export const positionNames: Record<string, AuditLabels> = {
  wear_favor: [
    "Accepts wearing cosplay in public",
    "认可在公共场所穿装",
    "公共の場での着用を容認",
    "Akzeptiert Cosplay in der Öffentlichkeit",
    "공공장소 착용을 수용",
  ],
  wear_against: [
    "Objects to wearing cosplay in public",
    "反对在公共场所穿装",
    "公共の場での着用に反対",
    "Lehnt Cosplay in der Öffentlichkeit ab",
    "공공장소 착용에 반대",
  ],
  wear_limited: [
    "Accepts it only under certain conditions",
    "仅在不妨碍他人等条件下接受穿装",
    "周囲への配慮などを条件に容認",
    "Akzeptiert es unter Bedingungen",
    "다른 사람을 방해하지 않는 등 조건부 수용",
  ],
  shoot_favor: [
    "Defends taking the photo",
    "为这次拍照辩护",
    "今回の撮影を擁護",
    "Verteidigt die Aufnahme",
    "이번 촬영을 옹호",
  ],
  shoot_against: [
    "Objects to taking photos in the carriage",
    "反对在车厢内拍照",
    "車内撮影に反対",
    "Lehnt Fotos im Zug ab",
    "차내 촬영에 반대",
  ],
  shoot_limited: [
    "Depends on permission or disruption",
    "取决于许可、拍摄方式或是否妨碍他人",
    "許可・撮影方法・迷惑の有無による",
    "Abhängig von Erlaubnis oder Behinderung",
    "허가·촬영 방식·방해 여부에 따라 다름",
  ],
  attacks_favor: [
    "Approves of the pile-on",
    "赞同网友围攻当事人",
    "集中攻撃を支持",
    "Befürwortet die Angriffswelle",
    "집단 공격을 지지",
  ],
  attacks_against: [
    "Objects to how commenters treated her",
    "反对网友批评或围攻她的方式",
    "本人への批判の仕方に反対",
    "Lehnt den Umgang mit ihr ab",
    "당사자를 비난하는 방식에 반대",
  ],
  attacks_limited: [
    "Accepts criticism in certain circumstances",
    "认为在特定情况下可以批评她",
    "特定の状況では批判を容認",
    "Hält Kritik unter bestimmten Umständen für angemessen",
    "특정 상황에서 비판을 수용",
  ],
  privacy_favor: [
    "Doubts that a passenger is identifiable",
    "认为乘客没入镜或难以辨认",
    "乗客は写っていないか識別困難と考える",
    "Hält Fahrgäste für nicht erkennbar",
    "승객이 없거나 식별이 어렵다고 봄",
  ],
  privacy_against: [
    "Raises privacy or consent concerns",
    "担心乘客隐私或质疑是否获同意",
    "プライバシーや同意を懸念",
    "Äußert Bedenken zu Privatsphäre oder Einwilligung",
    "사생활이나 동의 여부를 우려",
  ],
  rights_favor: [
    "Questions a blanket copyright prohibition",
    "质疑一概认定侵权的依据",
    "一律の著作権侵害という見方に疑問",
    "Hinterfragt ein pauschales urheberrechtliches Verbot",
    "일괄적인 저작권 침해 주장에 의문",
  ],
  rights_against: [
    "Claims public cosplay infringes copyright",
    "主张公开 Cosplay 构成侵权",
    "公共の場でのコスプレは権利侵害と主張",
    "Sieht öffentliches Cosplay als Rechtsverletzung",
    "공공장소 코스프레가 저작권 침해라고 주장",
  ],
  rights_limited: [
    "Raises licensing conditions or legal uncertainty",
    "提到授权条件或法律上的不确定性",
    "許諾条件や法的な曖昧さを指摘",
    "Nennt Lizenzbedingungen oder rechtliche Unsicherheit",
    "허가 조건이나 법적 불확실성을 언급",
  ],
  respect_favor: [
    "Questions the alleged harm or lack of respect",
    "质疑损害原作或不尊重作者的说法",
    "悪影響や敬意を欠くという主張に疑問",
    "Hinterfragt den Vorwurf des Schadens oder mangelnden Respekts",
    "피해 또는 무례하다는 주장에 의문",
  ],
  respect_against: [
    "Sees harm or disrespect to the work or creator",
    "认为会损害原作或对创作者不敬",
    "作品への悪影響や作者への無礼を指摘",
    "Sieht Schaden oder mangelnden Respekt",
    "원작에 해가 되거나 창작자에게 무례하다고 봄",
  ],
  unrated: [
    "No clear position on this question",
    "未就此问题明确表态",
    "この点への立場は不明",
    "Keine klare Position zu dieser Frage",
    "이 문제에 분명한 입장 없음",
  ],
};
export const positionCopy = {
  none: [
    "No clear position on any of the six questions",
    "对这六个问题均未明确表态",
    "6つの問いのいずれにも明確な立場は示されていません",
    "Keine klare Position zu einer der sechs Fragen",
    "여섯 가지 질문 모두에 뚜렷한 입장을 밝히지 않음",
  ],
  subject: [
    "Stance on",
    "立场针对什么",
    "立場の対象",
    "Position zu",
    "입장의 대상",
  ],
  stated: [
    "Only posts taking a position",
    "仅看明确表态的帖子",
    "立場が明確な投稿のみ",
    "Nur Beiträge mit klarer Position",
    "입장을 밝힌 게시물만",
  ],
  explanation: [
    "A topic marks what the writer discusses. A stance applies only to the selected question. Praise for the outfit or criticism of the backlash alone gives no verdict on the photo.",
    "话题标记帖子谈了什么。立场只看发帖者对所选问题的判断。仅称赞服装或反对围攻，不能据此认定赞成车厢内拍照。",
    "話題は投稿の内容、立場は選んだ問いへの判断です。衣装の称賛や集中攻撃への反対だけでは撮影への賛否は決めません。",
    "Das Thema zeigt, worüber geschrieben wird. Die Position bezieht sich nur auf die gewählte Frage. Lob für das Kostüm oder Kritik an den Angriffen bedeutet keine Zustimmung zum Foto.",
    "주제는 글의 내용이고 입장은 선택한 문제에 대한 판단입니다. 의상을 칭찬하거나 집단 공격에 반대했다고 해서 촬영에 찬성한 것으로 보지 않습니다.",
  ],
} as const;
export type Subject = keyof typeof subjectNames;
export const subjects = Object.keys(subjectNames) as Subject[];
export const subjectByTopic: Record<string, Subject> = {
  attire: "wear",
  photo: "shoot",
  backlash: "attacks",
  passenger: "privacy",
  copyrightLaw: "rights",
  creatorRespect: "respect",
};
export function positionsFor(subject: Subject) {
  return [
    ...["favor", "against", "limited"]
      .filter((key) => Object.hasOwn(coding.subjects[subject], key))
      .map((key) => `${subject}_${key}`),
    "unrated",
  ];
}

export type Reading = {
  topic: string[];
  positions: Partial<Record<Subject, string>>;
};
const readings = new Map<string, Reading>();
for (const [topic, ids] of Object.entries(coding.topics)) {
  for (const id of ids) {
    const row: Reading = readings.get(id) ?? { topic: [], positions: {} };
    row.topic.push(topic);
    readings.set(id, row);
  }
}
for (const subject of subjects) {
  for (const [stance, ids] of Object.entries(coding.subjects[subject])) {
    for (const id of ids) {
      const row = readings.get(id);
      if (!row || row.positions[subject])
        throw new Error(`Missing topic or conflicting position for ${id}`);
      row.positions[subject] = `${subject}_${stance}`;
    }
  }
}
const missing: Reading = { topic: [], positions: {} };
export function readingFor(id: string): Reading {
  return readings.get(id) ?? missing;
}
export function positionFor(row: Reading, subject: Subject) {
  return row.positions[subject] ?? "unrated";
}

// The overview compares only posts that discuss the selected subject.
export type OverviewMetric = "stance" | "tone";
export type OverviewRow = Reading & { language: string; tone: number };
export type OverviewSlice = {
  subject: Subject;
  metric: OverviewMetric;
  language: string;
  key: string;
};
const topicFor = new Map(
  Object.entries(subjectByTopic).map(([topic, subject]) => [subject, topic]),
);
export function overviewValue(
  row: OverviewRow,
  subject: Subject,
  metric: OverviewMetric,
) {
  return metric === "tone" ? String(row.tone) : positionFor(row, subject);
}
export function addresses(row: Reading, subject: Subject) {
  const topic = topicFor.get(subject);
  return topic !== undefined && row.topic.includes(topic);
}
export function matchesSlice(row: OverviewRow, slice: OverviewSlice) {
  return (
    addresses(row, slice.subject) &&
    (!slice.language || row.language === slice.language) &&
    overviewValue(row, slice.subject, slice.metric) === slice.key
  );
}
export function overviewGroups(
  rows: readonly OverviewRow[],
  subject: Subject,
  metric: OverviewMetric,
) {
  const all = { language: "", total: 0, counts: new Map<string, number>() };
  const byLanguage = new Map<string, typeof all>();
  for (const row of rows) {
    if (!addresses(row, subject)) continue;
    const value = overviewValue(row, subject, metric);
    const group = byLanguage.get(row.language) ?? {
      language: row.language,
      total: 0,
      counts: new Map<string, number>(),
    };
    byLanguage.set(row.language, group);
    for (const bucket of [all, group]) {
      bucket.total++;
      bucket.counts.set(value, (bucket.counts.get(value) ?? 0) + 1);
    }
  }
  return {
    all,
    languages: [...byLanguage.values()].sort(
      (a, b) => b.total - a.total || a.language.localeCompare(b.language),
    ),
  };
}

export function reportQuestions(
  posts: readonly {
    id: string;
    text: string;
    language: string;
    tone: number;
  }[],
) {
  const rows = posts
    .filter((post) => post.text.trim())
    .map((post) => ({
      ...readingFor(post.id),
      language: post.language,
      tone: post.tone,
    }));
  return subjects.map((subject) => {
    const { all } = overviewGroups(rows, subject, "stance");
    const results = positionsFor(subject).map((key) => {
      const count = all.counts.get(key) ?? 0;
      return {
        key,
        label: positionNames[key][0],
        count,
        percent: all.total ? ((100 * count) / all.total).toFixed(1) : "0.0",
      };
    });
    return { subject, total: all.total, results };
  });
}
