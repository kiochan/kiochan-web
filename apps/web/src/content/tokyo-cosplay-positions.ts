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
    "The writer accepts wearing cosplay in public",
    "发帖者认可在公共场所穿角色服",
    "投稿者は公共の場でのコスプレを容認している",
    "Die Person befürwortet Cosplay in der Öffentlichkeit",
    "작성자는 공공장소에서 코스프레 의상을 입어도 된다고 본다",
  ],
  wear_against: [
    "The writer objects to wearing cosplay in public",
    "发帖者反对在公共场所穿角色服",
    "投稿者は公共の場でのコスプレに反対している",
    "Die Person lehnt Cosplay in der Öffentlichkeit ab",
    "작성자는 공공장소에서 코스프레 의상을 입는 데 반대한다",
  ],
  wear_limited: [
    "The writer accepts public cosplay under conditions such as avoiding disruption",
    "发帖者接受在公共场所穿角色服，但提出不得妨碍他人等条件",
    "投稿者は周囲に迷惑をかけないことなどを条件に公共の場での着用を認めている",
    "Die Person akzeptiert öffentliches Cosplay unter Bedingungen, etwa wenn niemand behindert wird",
    "작성자는 다른 사람을 방해하지 않는 등의 조건으로 공공장소 착용을 받아들인다",
  ],
  shoot_favor: [
    "The writer defends taking this photo on the train",
    "发帖者为当事人在车厢内拍这张照片辩护",
    "投稿者は今回の車内撮影を擁護している",
    "Die Person verteidigt die Aufnahme im Zug",
    "작성자는 당사자가 열차 안에서 이 사진을 찍은 일을 옹호한다",
  ],
  shoot_against: [
    "The writer objects to taking photos in the carriage",
    "发帖者反对在车厢内拍照",
    "投稿者は車内での撮影に反対している",
    "Die Person lehnt Fotos im Zugabteil ab",
    "작성자는 객차 안에서 사진을 찍는 데 반대한다",
  ],
  shoot_limited: [
    "The writer accepts train photography depending on permission or its effect on others",
    "发帖者能否接受车内拍照，取决于许可、拍摄方式或是否妨碍他人",
    "投稿者は許可の有無や撮り方、周囲への影響で車内撮影の可否を判断している",
    "Die Person macht ihre Zustimmung zu Fotos im Zug von der Erlaubnis oder den Folgen für andere abhängig",
    "작성자는 허가 여부나 촬영 방식, 다른 승객에게 미치는 영향에 따라 차내 촬영을 받아들인다",
  ],
  attacks_favor: [
    "The writer endorses the pile-on against the cosplayer",
    "发帖者赞同网友围攻这位 Cosplayer",
    "投稿者はコスプレイヤー本人への集中攻撃を支持している",
    "Die Person befürwortet die Online-Angriffe auf die Cosplayerin",
    "작성자는 코스플레이어에 대한 집단 비난을 지지한다",
  ],
  attacks_against: [
    "The writer objects to how commenters treated the cosplayer",
    "发帖者反对网友批评或围攻这位 Cosplayer 的方式",
    "投稿者はコスプレイヤー本人に対する批判の仕方に反対している",
    "Die Person kritisiert den Umgang der Kommentierenden mit der Cosplayerin",
    "작성자는 댓글 작성자들이 코스플레이어를 비난한 방식에 반대한다",
  ],
  attacks_limited: [
    "The writer considers criticism of the cosplayer justified in certain circumstances",
    "发帖者认为在特定情况下可以批评这位 Cosplayer",
    "投稿者は状況によってはコスプレイヤー本人への批判を認めている",
    "Die Person hält Kritik an der Cosplayerin unter bestimmten Umständen für gerechtfertigt",
    "작성자는 특정 상황에서는 코스플레이어를 비판할 수 있다고 본다",
  ],
  privacy_favor: [
    "The writer doubts any passenger can be identified in the photo",
    "发帖者认为照片中没有乘客入镜，或乘客难以辨认",
    "投稿者は写真に乗客が写っていないか、識別は難しいとみている",
    "Die Person bezweifelt, dass auf dem Foto Fahrgäste zu erkennen sind",
    "작성자는 사진에 승객이 나오지 않거나 누구인지 알아보기 어렵다고 본다",
  ],
  privacy_against: [
    "The writer questions passenger consent or raises concerns about passenger privacy",
    "发帖者担心照片涉及乘客隐私，或质疑拍摄是否取得乘客同意",
    "投稿者は乗客のプライバシーや撮影への同意を問題にしている",
    "Die Person äußert Bedenken zur Privatsphäre oder Einwilligung der Fahrgäste",
    "작성자는 승객의 사생활이나 촬영 동의 여부를 우려한다",
  ],
  rights_favor: [
    "The writer challenges the claim that public cosplay always infringes copyright",
    "发帖者质疑把公开 Cosplay 一概认定为侵权的依据",
    "投稿者は公共の場でのコスプレを一律に著作権侵害とみなす考えに疑問を示している",
    "Die Person bezweifelt, dass öffentliches Cosplay grundsätzlich das Urheberrecht verletzt",
    "작성자는 공공장소 코스프레를 일률적으로 저작권 침해로 보는 주장에 의문을 제기한다",
  ],
  rights_against: [
    "The writer claims public cosplay infringes copyright",
    "发帖者主张公开 Cosplay 构成侵权",
    "投稿者は公共の場でのコスプレが著作権を侵害すると主張している",
    "Die Person sieht im öffentlichen Cosplay eine Urheberrechtsverletzung",
    "작성자는 공공장소 코스프레가 저작권을 침해한다고 주장한다",
  ],
  rights_limited: [
    "The writer raises licensing conditions or legal uncertainty about cosplay",
    "发帖者提到 Cosplay 的授权条件或法律上的不确定性",
    "投稿者はコスプレの許諾条件や法的な不確実性を指摘している",
    "Die Person verweist bei Cosplay auf Lizenzbedingungen oder rechtliche Unsicherheit",
    "작성자는 코스프레의 허가 조건이나 법적 불확실성을 언급한다",
  ],
  respect_favor: [
    "The writer questions whether public cosplay harms the work or disrespects its creator",
    "发帖者质疑公开 Cosplay 会损害原作或不尊重创作者的说法",
    "投稿者は公共の場でのコスプレが作品を傷つける、あるいは作者に失礼だという見方に疑問を示している",
    "Die Person bezweifelt, dass öffentliches Cosplay dem Werk schadet oder dessen Urheber respektlos behandelt",
    "작성자는 공공장소 코스프레가 원작에 해를 끼치거나 창작자에게 무례하다는 주장에 의문을 제기한다",
  ],
  respect_against: [
    "The writer sees public cosplay as harmful to the work or disrespectful to its creator",
    "发帖者认为公开 Cosplay 会损害原作或对创作者不敬",
    "投稿者は公共の場でのコスプレが作品を傷つける、あるいは作者に失礼だと考えている",
    "Die Person sieht im öffentlichen Cosplay einen Schaden für das Werk oder mangelnden Respekt gegenüber dessen Urheber",
    "작성자는 공공장소 코스프레가 원작에 해를 끼치거나 창작자에게 무례하다고 본다",
  ],
  unrated: [
    "The post gives no clear position on this question",
    "这条帖子未就此问题明确表态",
    "この投稿ではこの点についての立場は明示されていない",
    "Der Beitrag lässt die Position zu dieser Frage offen",
    "이 게시물에는 이 문제에 대한 분명한 입장이 드러나지 않는다",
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
