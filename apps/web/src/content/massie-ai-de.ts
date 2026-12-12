import type { MassieMessages } from "./massie-ai-message-types.ts";

export const massieDe = {
  name: "Wer soll KI kontrollieren?",
  title: "Wer soll KI kontrollieren? · Antworten auf Thomas Massies X-Beitrag",
  description:
    "Eine Analyse der Antworten auf Thomas Massies X-Video über den Zugang zu KI, den Export von Chips, die Macht von Unternehmen und die Glaubwürdigkeit der Berichterstattung.",
  articleLabel: "Übersichtsartikel",
  lead: "Im Interview mit TMZ hielt Thomas Massie die Aufregung um Nvidia-Chips, die nach China gelangt sein sollen, für übertrieben. Zugleich warnte er, Einschränkungen für leistungsfähige KI könnten Menschen von den Servern großer Unternehmen abhängig machen. In den Antworten ging es unter anderem um den Betrieb von Modellen zu Hause, die Durchsetzung von Exportregeln, KI-Risiken und die Frage, ob der Reporter einen Ingenieur fachkundig befragen konnte.",
  dashboard: {
    name: "Interaktive Diagramme",
    title: "Antworten auf Thomas Massies X-Beitrag · Interaktive Diagramme",
    description:
      "Vergleichen Sie die erfassten Antworten nach Datum, Argument, Haltung und Tonfall. Ein Klick auf einen Diagrammabschnitt zeigt die passenden Antworten und ihre Originalbeiträge auf X.",
  },
  sourceLabel: "Massies Originalbeitrag auf X ansehen",
  findings:
    "Eine bloße Zählung von Zustimmung und Widerspruch verdeckt einige der konkretesten Meinungsunterschiede. Von den {mixed} Antworten mit gemischter Haltung gingen {accountability} auf Nvidia oder die Durchsetzung der Exportregeln ein.",
  coverage:
    "Auf die ersten beiden Tage im Archiv entfallen {early} der {total} erfassten Antworten. Das Datumsdiagramm zeigt die zeitliche Abdeckung des Archivs.",
  missing:
    "Bei {partial} Antworten war der Text nur teilweise sichtbar. Für {missing} Antworten war kein auswertbarer Text verfügbar.",
  method:
    "Die öffentlichen Antworten wurden im integrierten Browser direkt aus dem X-Thread in den Sortierungen nach Relevanz und nach Aktualität gesammelt. Doppelte Beitrags-IDs, erkennbare Anzeigen, themenfremde Zitatkarten und automatische Untertitelhinweise wurden ausgeschlossen. Im Thread können Antworten aus mehreren Ebenen erscheinen. Die Stichprobe hängt davon ab, was X während der Erfassung geladen hat, und erlaubt keine Schätzung für den gesamten Thread.",
  countNote:
    "Die Haltung bezieht sich auf das Interview als Ganzes. Wer einer Aussage zustimmt und einer anderen ausdrücklich widerspricht, kann als gemischt eingeordnet werden. Beim Tonfall zählt der vorherrschende Ausdruck. Antworten ohne auswertbaren Text erscheinen im Datumsdiagramm und im Archiv.",
  excerptNote:
    "Das Archiv enthält kurze Auszüge in der Originalsprache oder gekennzeichnete Zusammenfassungen und verlinkt auf die vollständigen Beiträge auf X. Bei eingeklappten Texten wurde der sichtbare Teil ausgewertet. Die Untersuchung dokumentiert Aussagen der Beteiligten, ohne ihren Wahrheitsgehalt zu prüfen.",
  overview: {
    access: {
      title: "Was bedeutet es konkret, Zugang zu KI zu haben?",
      paragraphs: [
        "Einige Antworten forderten die Möglichkeit, Modelle selbst zu betreiben und zu verändern. @MassSkeptic beschrieb eine eigene Rechenumgebung, in der Experimente ohne gehosteten Dienst möglich sind. @mosesbbc1 sprach sich für den Zugang der Allgemeinheit aus und äußerte zugleich ausdrücklich Ablehnung gegenüber der Kommunistischen Partei Chinas. Beide Beiträge beschäftigen sich damit, wer die Technik nutzen kann, und beziehen sich aus unterschiedlichen Gründen auf China.",
        "Andere fragten, wer von den Regeln profitiert. Eric Burlison sprach von regulatorischer Vereinnahmung: Regulierung kann die Stellung der Unternehmen festigen, die sie beaufsichtigen soll. @Chimpnouts nannte einen engeren wirtschaftlichen Grund: Offene Modelle verringern die Abhängigkeit von kostenpflichtigen Plattformen. Damit geht es sowohl darum, wer die Regeln setzt, als auch darum, ob Nutzerinnen und Nutzer den Anbieter wechseln können.",
      ],
      sourceLabels: [
        "KI lokal betreiben",
        "Öffentlicher Zugang und China",
        "Regulatorische Vereinnahmung",
        "Anreize für geschlossene Plattformen",
      ],
    },
    accountability: {
      title:
        "Können Exportkontrollen Zeit verschaffen? Wie sollen geltende Regeln durchgesetzt werden?",
      paragraphs: [
        "@ProjectBurpees erwartete, dass China bei der Chipfertigung aufholt. Auch @jungle788 hielt es für wahrscheinlich, dass China letztlich Zugang zu fortgeschrittener KI erhält. Trotzdem seien ein zeitweiliger US-Vorsprung und die Untersuchung möglicher Exportverstöße wichtig. Der Unterschied liegt im Wert eines Aufschubs und in der Frage, wie geltende Regeln durchgesetzt werden sollen.",
        "@PatrickOScheen hielt den Unterschied zwischen exportbeschränkten Chips und Einzelhandelsprodukten für wichtig und stellte den Vergleich infrage. @MahoganyIntel teilte Massies Sorge über die Machtkonzentration, widersprach aber seiner Verharmlosung der Vorwürfe rund um die Nvidia-Führung. Eine einzige Kategorie zur Haltung gegenüber dem Interview kann diese Unterschiede kaum abbilden.",
      ],
      sourceLabels: [
        "Chinas Fertigungskapazität",
        "Warum ein zeitweiliger Vorsprung zählt",
        "Der Unterschied bei exportbeschränkten Chips",
        "Zustimmung zur Machtfrage und Widerspruch bei der Verantwortung",
      ],
    },
    safety: {
      title: "Welche Schäden befürchten die Beteiligten?",
      paragraphs: [
        "Im Interview kam die Möglichkeit des Aussterbens der Menschheit zur Sprache. Die Antworten nannten weitere Risiken. @DTrower314 schrieb, das Interview habe die eigene Sicht verändert, äußerte aber weiterhin Sorge über Missbrauch. @jchodagam verwies auf Lieferroboter in San José und fragte nach den Arbeitsplätzen junger Menschen.",
        "@EnergiEngine sah in öffentlicher Aufsicht und bedingter Transparenz einen Beitrag zur nationalen Sicherheit. Auch Forderungen nach lokaler KI handeln davon, wer Kontrolle über die Technik hat. Der eine Ansatz fragt nach der Aufsicht öffentlicher Einrichtungen, der andere danach, was Einzelne selbst betreiben können.",
      ],
      sourceLabels: [
        "Sorge über Missbrauch",
        "Sorge um Arbeitsplätze",
        "Aufsicht und Transparenz",
      ],
    },
    media: {
      title: "Wie aus dem Interview eine Debatte über Glaubwürdigkeit wurde",
      paragraphs: [
        "@JamieDuffDevOPs stellte Massies Erfahrung als Ingenieur der Arbeit des Reporters in der Prominentenberichterstattung gegenüber. Andere machten sich über die Fragen lustig oder forderten Massie zur Kandidatur auf. In diesen Antworten kamen das Vertrauen in bestimmte Personen und politische Bewunderung oft deutlicher zum Ausdruck als Standpunkte zur Chippolitik.",
        "@shaunmmaguire erklärte, er sei häufig anderer Meinung als Massie, habe ihm in diesem Interview aber zugestimmt. Diese Zustimmung zu einem einzelnen Thema lässt keine Rückschlüsse auf eine breitere politische Zugehörigkeit zu. Sie zeigt, warum der Clip zugleich als Beitrag zur KI-Debatte und als Ausdruck des Vertrauens in einen Politiker geteilt werden konnte.",
      ],
      sourceLabels: [
        "Technische Qualifikation",
        "Ein Aufruf zur Kandidatur",
        "Zustimmung in dieser Frage",
      ],
    },
  },
  filters: {
    topic: {
      title: "Argumente",
      labels: {
        access: "Offener Zugang und lokale KI",
        power: "Regulierung und Marktmacht",
        china: "China und der Nutzen von Chipkontrollen",
        accountability: "Nvidia und die Einhaltung von Exportregeln",
        safety: "KI-Risiken und Aufsicht",
        media: "Medien und fachliche Glaubwürdigkeit",
        politics: "Politische Unterstützung und Identität",
        reaction: "Sonstige oder allgemeine Reaktion",
      },
    },
    stance: {
      title: "Haltung zum Interview",
      labels: {
        support: "Zustimmend",
        mixed: "Gemischt oder mit Vorbehalt",
        oppose: "Ablehnend",
        unclear: "Keine klare Haltung",
      },
    },
    tone: {
      title: "Tonfall",
      labels: {
        approving: "Positiv",
        reasoned: "Erklärend",
        concerned: "Besorgt",
        mocking: "Spöttisch",
        hostile: "Feindselig",
        "matter-of-fact": "Sachlich",
      },
    },
  },
  ui: {
    views: "Ansichten der Untersuchung",
    methodTitle: "Erfassung und Auswertung",
    sample: "Die Stichprobe",
    unique: "Eindeutige Antworten",
    available: "Mit auswertbarem Text",
    dateRange: "Zeitraum der Antworten · Berliner Zeit",
    browse: "Erfasste Antworten ansehen",
    viewRelated: "Passende Antworten im Diagramm ansehen",
    dashboardHeading: "Worüber wurde diskutiert?",
    byDate: "Antworten nach Datum",
    berlinTime: "Berliner Zeit",
    noUsableText: "Kein auswertbarer Text",
    dateCount: "{date} · {count}, davon {usable} mit auswertbarem Text",
    dateNote:
      "Die Balken zeigen erfasste Antworten. Wählen Sie einen Tag, um die Antworten dieses Tages zu sehen.",
    byArgument: "Reaktionen nach Argument",
    argumentNote:
      "Eine Antwort kann in mehreren Zeilen erscheinen. Wählen Sie einen Abschnitt, um dessen Antworten zu sehen.",
    compareBy: "Argumente vergleichen nach",
    stanceMetric: "Haltung",
    toneMetric: "Tonfall",
    legend: "Diagrammlegende",
    distributionCount: "{count} mit auswertbarem Text",
    oneReply: "{count} Antwort",
    manyReplies: "{count} Antworten",
    viewOne: "{count} passende Antwort ansehen",
    viewMany: "{count} passende Antworten ansehen",
    clear: "Filter zurücksetzen",
    matching: "Passende Antworten",
    active: "Aktive Filter",
    remove: "Filter entfernen: {label}",
    empty: "Keine Antworten entsprechen den Filtern.",
    showingOne: "{count} Antwort wird angezeigt. Uhrzeiten in Berliner Zeit.",
    showingMany:
      "{visible} von {total} Antworten werden angezeigt. Uhrzeiten in Berliner Zeit.",
    more: "Weitere Antworten anzeigen",
    partial: "Teilweise sichtbar",
    noText: "Kein auswertbarer Text erfasst.",
    summary: "Zusammenfassung",
    readSource: "Öffnen Sie den Originalbeitrag für den Wortlaut.",
    codes: "Kategorien der Antwort",
    original: "Original auf X ansehen",
    originalBy: "Original auf X ansehen · @{handle}",
  },
  summaries: {
    "2128295549514432847":
      "Lobt Massies Unabhängigkeit und erwartet Gegenwind für seine Bemerkungen über China.",
    "2128679194372759825":
      "Geht von der Verbreitung mathematischen Wissens aus und wirft eine separate Frage zur behördlichen Aufsicht auf.",
    "2128595315477688601":
      "Bezeichnet die Kontroverse als Ablenkung und stellt eine unbelegte Behauptung über die Empfänger der Chips auf.",
    "2128266952900808923":
      "Teilt die Sorge über die Machtkonzentration bei großen Technologiekonzernen und lehnt es ab, die Vorwürfe gegen Huang herunterzuspielen.",
    "2128623433562911015":
      "Lobt das Interview, hinterfragt Huangs Wiedereinsetzung und vermutet, dass KI-Führungskräfte mit Regulierung ihren Einfluss bewahren wollen.",
    "2130027069211877863":
      "Behauptet, die Lobbyarbeit zu Chipexporten solle Einnahmen aus geschlossenen Produkten sichern.",
    "2129766695455666486":
      "Kritisiert Massies Wahl des Mediums und erhebt einen weiteren Vorwurf gegen dieses Medium.",
    "2129682402276474908":
      "Deutet die Kontrolle des KI-Zugangs als koordiniertes Vorgehen wohlhabender Akteure.",
    "2128864745591627836":
      "Stimmt Massie zu und fordert den Kongress auf, mögliche unrechtmäßige Gewinne von Amtsträgern und Unternehmen zu untersuchen.",
    "2128972740346712109":
      "Fragt, ob Sicherheitsängste genutzt werden könnten, um strengere Aufsicht durchzusetzen.",
    "2128265718814875968":
      "Stimmt Massies Aussagen zu und nennt eine unbestätigte Behauptung über Verbindungen des Unternehmens.",
  },
} satisfies MassieMessages;
