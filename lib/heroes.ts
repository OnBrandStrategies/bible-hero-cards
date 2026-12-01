import type { HeroId, StoryStats } from "@/lib/types";

export type Verse = {
  ref: string;
  /** Exact KJV wording that is printed. Public domain. */
  text: string;
  /**
   * When set, `text` is a continuous exact excerpt and must appear inside `full`.
   * The card cites `ref` and never presents the excerpt as a different verse.
   */
  full?: string;
  /** A theme for the original blessing. This is not scripture and is not printed as a verse. */
  theme: string;
  gentle: boolean;
};

export type Hero = {
  id: HeroId;
  name: string;
  title: string;
  epithet: string;
  summary: string;
  scenePrompt: string;
  baseStats: StoryStats;
  youngIndex: number;
  olderIndex: number;
  audioUrl: string;
  audioLabel: string;
  audioTitle: string;
  comic: [string, string, string, string];
  verses: Verse[];
};

const ESTHER_4_14 =
  "For if thou altogether holdest thy peace at this time, then shall there enlargement and deliverance arise to the Jews from another place; but thou and thy father's house shall be destroyed: and who knoweth whether thou art come to the kingdom for such a time as this?";

export const HEROES: Record<HeroId, Hero> = {
  david: {
    id: "david",
    name: "David",
    title: "The Courageous Shepherd",
    epithet: "Courageous shepherd",
    summary: "David trusted the LORD when he faced Goliath.",
    scenePrompt:
      "A peaceful Judean hillside at sunrise, three sheep, a young shepherd's staff planted in the grass, a smooth river stone in the foreground, warm storybook gouache, no giant, no battle, no text",
    baseStats: { faith: 4, courage: 4, kindness: 3 },
    youngIndex: 0,
    olderIndex: 6,
    audioUrl: "https://live.bible.is/bible/ENGKJV/1SA/17",
    audioLabel: "1 Samuel 17",
    audioTitle: "David and Goliath",
    comic: [
      "David kept watch over his father's sheep.",
      "He heard a giant dare the armies of Israel.",
      "David went out with a sling, trusting the LORD.",
      "The battle belonged to the LORD, and God gave the victory.",
    ],
    verses: [
      {
        ref: "Psalm 23:1",
        text: "A Psalm of David. The LORD is my shepherd; I shall not want.",
        theme: "being cared for",
        gentle: true,
      },
      {
        ref: "Psalm 56:3",
        text: "What time I am afraid, I will trust in thee.",
        theme: "trust when afraid",
        gentle: true,
      },
      {
        ref: "Psalm 27:14",
        text: "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.",
        theme: "courage while waiting",
        gentle: true,
      },
      {
        ref: "Psalm 34:4",
        text: "I sought the LORD, and he heard me, and delivered me from all my fears.",
        theme: "being heard",
        gentle: true,
      },
      {
        ref: "Psalm 139:14",
        text: "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.",
        theme: "being wonderfully made",
        gentle: true,
      },
      {
        ref: "Psalm 27:1",
        text: "A Psalm of David. The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
        theme: "light instead of fear",
        gentle: true,
      },
      {
        ref: "1 Samuel 17:47",
        text: "And all this assembly shall know that the LORD saveth not with sword and spear: for the battle is the LORD'S, and he will give you into our hands.",
        theme: "a battle that belongs to God",
        gentle: false,
      },
      {
        ref: "1 Samuel 17:37",
        text: "David said moreover, The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine. And Saul said unto David, Go, and the LORD be with thee.",
        theme: "remembering past help",
        gentle: false,
      },
    ],
  },
  esther: {
    id: "esther",
    name: "Esther",
    title: "Queen of Courage",
    epithet: "Queen of courage",
    summary: "Esther spoke up for her people at the right time.",
    scenePrompt:
      "A palace courtyard, a golden crown resting on a cushion, purple and cream drapery, olive branches, morning light, no soldiers, no text",
    baseStats: { faith: 4, courage: 4, kindness: 3 },
    youngIndex: 0,
    olderIndex: 1,
    audioUrl: "https://live.bible.is/bible/ENGKJV/EST/4",
    audioLabel: "Esther 4",
    audioTitle: "Esther's courage",
    comic: [
      "Esther was raised by her cousin Mordecai.",
      "The king set the royal crown upon her head.",
      "When her people were in danger, she chose to speak.",
      "She had come to the kingdom for such a time as this.",
    ],
    verses: [
      {
        ref: "Esther 8:16",
        text: "The Jews had light, and gladness, and joy, and honour.",
        theme: "joy after a hard time",
        gentle: true,
      },
      {
        ref: "Esther 4:14",
        text: "and who knoweth whether thou art come to the kingdom for such a time as this?",
        full: ESTHER_4_14,
        theme: "courage at the right time",
        gentle: true,
      },
      {
        ref: "Esther 2:17",
        text: "And the king loved Esther above all the women, and she obtained grace and favour in his sight more than all the virgins; so that he set the royal crown upon her head, and made her queen instead of Vashti.",
        theme: "grace and a crown",
        gentle: true,
      },
      {
        ref: "Esther 5:2",
        text: "And it was so, when the king saw Esther the queen standing in the court, that she obtained favour in his sight: and the king held out to Esther the golden sceptre that was in his hand. So Esther drew near, and touched the top of the sceptre.",
        theme: "favour when she drew near",
        gentle: true,
      },
      {
        ref: "Esther 9:22",
        text: "As the days wherein the Jews rested from their enemies, and the month which was turned unto them from sorrow to joy, and from mourning into a good day: that they should make them days of feasting and joy, and of sending portions one to another, and gifts to the poor.",
        theme: "joy and gifts for the poor",
        gentle: true,
      },
      {
        ref: "Esther 9:30",
        text: "And he sent the letters unto all the Jews, to the hundred twenty and seven provinces of the kingdom of Ahasuerus, with words of peace and truth,",
        theme: "words of peace and truth",
        gentle: true,
      },
      {
        ref: "Esther 10:3",
        text: "For Mordecai the Jew was next unto king Ahasuerus, and great among the Jews, and accepted of the multitude of his brethren, seeking the wealth of his people, and speaking peace to all his seed.",
        theme: "speaking peace",
        gentle: true,
      },
      {
        ref: "Esther 5:1",
        text: "Now it came to pass on the third day, that Esther put on her royal apparel, and stood in the inner court of the king's house, over against the king's house: and the king sat upon his royal throne in the royal house, over against the gate of the house.",
        theme: "standing when it was hard",
        gentle: false,
      },
    ],
  },
  daniel: {
    id: "daniel",
    name: "Daniel",
    title: "Faithful Among Lions",
    epithet: "Faithful among lions",
    summary: "Daniel kept praying, and God shut the lions' mouths.",
    scenePrompt:
      "A quiet upper room with an open window and stars, a kneeling figure in simple robes praying, two lions lying calmly, lamplight, no violence, no text",
    baseStats: { faith: 5, courage: 4, kindness: 3 },
    youngIndex: 0,
    olderIndex: 1,
    audioUrl: "https://live.bible.is/bible/ENGKJV/DAN/6",
    audioLabel: "Daniel 6",
    audioTitle: "Daniel and the lions",
    comic: [
      "Daniel was taken to a new land, and he stayed faithful.",
      "He prayed to God, just as he always had.",
      "He spent a night in a den of lions.",
      "God shut the lions' mouths, and Daniel was safe.",
    ],
    verses: [
      {
        ref: "Daniel 6:22",
        text: "My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt.",
        theme: "God keeping someone safe",
        gentle: true,
      },
      {
        ref: "Daniel 6:10",
        text: "Now when Daniel knew that the writing was signed, he went into his house; and his windows being open in his chamber toward Jerusalem, he kneeled upon his knees three times a day, and prayed, and gave thanks before his God, as he did aforetime.",
        theme: "praying as he always had",
        gentle: true,
      },
      {
        ref: "Daniel 2:23",
        text: "I thank thee, and praise thee, O thou God of my fathers, who hast given me wisdom and might, and hast made known unto me now what we desired of thee: for thou hast now made known unto us the king's matter.",
        theme: "thanking God for wisdom",
        gentle: true,
      },
      {
        ref: "Daniel 6:23",
        text: "Then was the king exceeding glad for him, and commanded that they should take Daniel up out of the den. So Daniel was taken up out of the den, and no manner of hurt was found upon him, because he believed in his God.",
        theme: "no hurt, because he believed",
        gentle: true,
      },
      {
        ref: "Daniel 6:26",
        text: "I make a decree, That in every dominion of my kingdom men tremble and fear before the God of Daniel: for he is the living God, and stedfast for ever, and his kingdom that which shall not be destroyed, and his dominion shall be even unto the end.",
        theme: "the living God",
        gentle: false,
      },
      {
        ref: "Daniel 1:8",
        text: "But Daniel purposed in his heart that he would not defile himself with the portion of the king's meat, nor with the wine which he drank: therefore he requested of the prince of the eunuchs that he might not defile himself.",
        theme: "a quiet, firm choice",
        gentle: true,
      },
      {
        ref: "Daniel 9:9",
        text: "To the Lord our God belong mercies and forgivenesses, though we have rebelled against him;",
        theme: "mercy and forgiveness",
        gentle: true,
      },
      {
        ref: "Daniel 2:20",
        text: "Daniel answered and said, Blessed be the name of God for ever and ever: for wisdom and might are his:",
        theme: "wisdom and might belonging to God",
        gentle: true,
      },
    ],
  },
  moses: {
    id: "moses",
    name: "Moses",
    title: "Leader Through the Sea",
    epithet: "Led through the sea",
    summary: "Moses led the people out, and God opened a way through the sea.",
    scenePrompt:
      "The Red Sea parted into two tall soft walls of water with a dry path between them, a wooden staff, dawn light, distant small figures walking safely, no army, no text",
    baseStats: { faith: 4, courage: 4, kindness: 3 },
    youngIndex: 0,
    olderIndex: 1,
    audioUrl: "https://live.bible.is/bible/ENGKJV/EXO/14",
    audioLabel: "Exodus 14",
    audioTitle: "Crossing the sea",
    comic: [
      "God called Moses and promised to be with him.",
      "Moses led the people to the Red Sea.",
      "He told them not to be afraid, and to watch what the LORD would do.",
      "God opened a dry path through the sea.",
    ],
    verses: [
      {
        ref: "Numbers 6:24-26",
        text: "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.",
        theme: "a blessing of peace",
        gentle: true,
      },
      {
        ref: "Exodus 14:14",
        text: "The LORD shall fight for you, and ye shall hold your peace.",
        theme: "peace while God acts",
        gentle: true,
      },
      {
        ref: "Exodus 14:13",
        text: "And Moses said unto the people, Fear ye not, stand still, and see the salvation of the LORD, which he will shew to you to day: for the Egyptians whom ye have seen to day, ye shall see them again no more for ever.",
        theme: "standing still to see God's help",
        gentle: false,
      },
      {
        ref: "Exodus 15:2",
        text: "The LORD is my strength and song, and he is become my salvation: he is my God, and I will prepare him an habitation; my father's God, and I will exalt him.",
        theme: "strength and a song",
        gentle: true,
      },
      {
        ref: "Deuteronomy 31:6",
        text: "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
        theme: "God going with you",
        gentle: true,
      },
      {
        ref: "Deuteronomy 31:8",
        text: "And the LORD, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.",
        theme: "God going before you",
        gentle: true,
      },
      {
        ref: "Psalm 77:20",
        text: "Thou leddest thy people like a flock by the hand of Moses and Aaron.",
        theme: "being led like a flock",
        gentle: true,
      },
      {
        ref: "Exodus 3:12",
        text: "And he said, Certainly I will be with thee; and this shall be a token unto thee, that I have sent thee: When thou hast brought forth the people out of Egypt, ye shall serve God upon this mountain.",
        theme: "the promise to be with Moses",
        gentle: true,
      },
    ],
  },
  ruth: {
    id: "ruth",
    name: "Ruth",
    title: "Faithful Friend",
    epithet: "Loyal and kind",
    summary: "Ruth stayed with Naomi and was shown kindness.",
    scenePrompt:
      "A golden barley field, a path, a sheaf of wheat tied with cloth, warm evening sun, no text",
    baseStats: { faith: 4, courage: 3, kindness: 5 },
    youngIndex: 0,
    olderIndex: 0,
    audioUrl: "https://live.bible.is/bible/ENGKJV/RUT/1",
    audioLabel: "Ruth 1",
    audioTitle: "Ruth and Naomi",
    comic: [
      "Ruth would not leave Naomi.",
      "She gleaned grain in the field.",
      "Boaz showed her kindness.",
      "God cared for Ruth and for Naomi's family.",
    ],
    verses: [
      {
        ref: "Ruth 1:16",
        text: "And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God:",
        theme: "staying with someone you love",
        gentle: true,
      },
      {
        ref: "Ruth 2:12",
        text: "The LORD recompense thy work, and a full reward be given thee of the LORD God of Israel, under whose wings thou art come to trust.",
        theme: "trust under God's care",
        gentle: true,
      },
      {
        ref: "Ruth 2:2",
        text: "And Ruth the Moabitess said unto Naomi, Let me now go to the field, and glean ears of corn after him in whose sight I shall find grace. And she said unto her, Go, my daughter.",
        theme: "willing, humble work",
        gentle: true,
      },
      {
        ref: "Ruth 2:10",
        text: "Then she fell on her face, and bowed herself to the ground, and said unto him, Why have I found grace in thine eyes, that thou shouldest take knowledge of me, seeing I am a stranger?",
        theme: "finding grace as a stranger",
        gentle: true,
      },
      {
        ref: "Ruth 3:11",
        text: "And now, my daughter, fear not; I will do to thee all that thou requirest: for all the city of my people doth know that thou art a virtuous woman.",
        theme: "being known for goodness",
        gentle: true,
      },
      {
        ref: "Ruth 4:14",
        text: "And the women said unto Naomi, Blessed be the LORD, which hath not left thee this day without a kinsman, that his name may be famous in Israel.",
        theme: "not being left alone",
        gentle: true,
      },
      {
        ref: "Ruth 4:15",
        text: "And he shall be unto thee a restorer of thy life, and a nourisher of thine old age: for thy daughter in law, which loveth thee, which is better to thee than seven sons, hath born him.",
        theme: "a love that restores",
        gentle: true,
      },
      {
        ref: "Ruth 1:14",
        text: "And they lifted up their voice, and wept again: and Orpah kissed her mother in law; but Ruth clave unto her.",
        theme: "holding on with love",
        gentle: true,
      },
    ],
  },
  joseph: {
    id: "joseph",
    name: "Joseph",
    title: "Keeper of Dreams",
    epithet: "God was with him",
    summary: "Joseph was sent far from home, and God stayed with him.",
    scenePrompt:
      "A colorful striped coat draped over a stone, stars above a quiet grain storehouse, warm light, no text",
    baseStats: { faith: 4, courage: 3, kindness: 4 },
    youngIndex: 0,
    olderIndex: 6,
    audioUrl: "https://live.bible.is/bible/ENGKJV/GEN/45",
    audioLabel: "Genesis 45",
    audioTitle: "Joseph and his brothers",
    comic: [
      "Joseph's brothers sent him away to Egypt.",
      "Even there, the LORD was with Joseph.",
      "Joseph said the meaning of a dream comes from God.",
      "He forgave his brothers. God had used it for good.",
    ],
    verses: [
      {
        ref: "Genesis 39:2",
        text: "And the LORD was with Joseph, and he was a prosperous man; and he was in the house of his master the Egyptian.",
        theme: "God being with Joseph",
        gentle: true,
      },
      {
        ref: "Genesis 50:21",
        text: "Now therefore fear ye not: I will nourish you, and your little ones. And he comforted them, and spake kindly unto them.",
        theme: "kind words and care",
        gentle: true,
      },
      {
        ref: "Genesis 39:21",
        text: "But the LORD was with Joseph, and shewed him mercy, and gave him favour in the sight of the keeper of the prison.",
        theme: "mercy in a hard place",
        gentle: true,
      },
      {
        ref: "Genesis 39:23",
        text: "The keeper of the prison looked not to any thing that was under his hand; because the LORD was with him, and that which he did, the LORD made it to prosper.",
        theme: "God making the work prosper",
        gentle: true,
      },
      {
        ref: "Genesis 41:16",
        text: "And Joseph answered Pharaoh, saying, It is not in me: God shall give Pharaoh an answer of peace.",
        theme: "an answer of peace from God",
        gentle: true,
      },
      {
        ref: "Genesis 45:5",
        text: "Now therefore be not grieved, nor angry with yourselves, that ye sold me hither: for God did send me before you to preserve life.",
        theme: "God preserving life",
        gentle: false,
      },
      {
        ref: "Genesis 50:20",
        text: "But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive.",
        theme: "God bringing good from harm",
        gentle: false,
      },
      {
        ref: "Genesis 45:7",
        text: "And God sent me before you to preserve you a posterity in the earth, and to save your lives by a great deliverance.",
        theme: "being sent ahead to help",
        gentle: true,
      },
    ],
  },
  deborah: {
    id: "deborah",
    name: "Deborah",
    title: "Judge and Singer",
    epithet: "Judge and singer",
    summary: "Deborah judged Israel and sang praise to the LORD.",
    scenePrompt:
      "A palm tree on a green hill, a seat beneath the tree, sun, distant peaceful hills, no battle, no text",
    baseStats: { faith: 4, courage: 5, kindness: 3 },
    youngIndex: 0,
    olderIndex: 3,
    audioUrl: "https://live.bible.is/bible/ENGKJV/JDG/4",
    audioLabel: "Judges 4",
    audioTitle: "Deborah and Barak",
    comic: [
      "Deborah was a prophetess who judged Israel.",
      "She sat under a palm tree, and the people came to her.",
      "She told Barak that the LORD had gone out before him.",
      "Deborah sang praise to the LORD.",
    ],
    verses: [
      {
        ref: "Judges 5:3",
        text: "Hear, O ye kings; give ear, O ye princes; I, even I, will sing unto the LORD; I will sing praise to the LORD God of Israel.",
        theme: "singing praise",
        gentle: true,
      },
      {
        ref: "Judges 4:4",
        text: "And Deborah, a prophetess, the wife of Lapidoth, she judged Israel at that time.",
        theme: "a faithful judge",
        gentle: true,
      },
      {
        ref: "Judges 4:5",
        text: "And she dwelt under the palm tree of Deborah between Ramah and Bethel in mount Ephraim: and the children of Israel came up to her for judgment.",
        theme: "people coming for help",
        gentle: true,
      },
      {
        ref: "Judges 5:7",
        text: "The inhabitants of the villages ceased, they ceased in Israel, until that I Deborah arose, that I arose a mother in Israel.",
        theme: "rising to care for others",
        gentle: true,
      },
      {
        ref: "Judges 5:1",
        text: "Then sang Deborah and Barak the son of Abinoam on that day, saying,",
        theme: "a song on the day of help",
        gentle: true,
      },
      {
        ref: "Judges 5:12",
        text: "Awake, awake, Deborah: awake, awake, utter a song: arise, Barak, and lead thy captivity captive, thou son of Abinoam.",
        theme: "waking up to sing",
        gentle: false,
      },
      {
        ref: "Judges 4:14",
        text: "And Deborah said unto Barak, Up; for this is the day in which the LORD hath delivered Sisera into thine hand: is not the LORD gone out before thee? So Barak went down from mount Tabor, and ten thousand men after him.",
        theme: "the LORD going out ahead",
        gentle: false,
      },
      {
        ref: "Judges 5:2",
        text: "Praise ye the LORD for the avenging of Israel, when the people willingly offered themselves.",
        theme: "willingly offering yourself",
        gentle: false,
      },
    ],
  },
  paul: {
    id: "paul",
    name: "Paul",
    title: "Messenger of Good News",
    epithet: "Bold messenger",
    summary: "Paul met the risen Jesus and spent his life telling the good news.",
    scenePrompt:
      "A dusty road at night turning toward a gentle bright dawn, a scroll sealed with a simple cord, no weapons, no text",
    baseStats: { faith: 5, courage: 4, kindness: 3 },
    youngIndex: 0,
    olderIndex: 1,
    audioUrl: "https://live.bible.is/bible/ENGKJV/ACT/9",
    audioLabel: "Acts 9",
    audioTitle: "Paul on the road",
    comic: [
      "On the road, Paul met the risen Jesus.",
      "He became a messenger of the good news.",
      "He wrote letters that still teach the church.",
      "He said God gives power, love, and a sound mind.",
    ],
    verses: [
      {
        ref: "Philippians 4:4",
        text: "Rejoice in the Lord alway: and again I say, Rejoice.",
        theme: "rejoicing",
        gentle: true,
      },
      {
        ref: "2 Timothy 1:7",
        text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
        theme: "power, love, and a sound mind",
        gentle: true,
      },
      {
        ref: "Philippians 4:13",
        text: "I can do all things through Christ which strengtheneth me.",
        theme: "strength from Christ",
        gentle: true,
      },
      {
        ref: "1 Corinthians 16:14",
        text: "Let all your things be done with charity.",
        theme: "doing everything with love",
        gentle: true,
      },
      {
        ref: "Romans 15:13",
        text: "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
        theme: "hope, joy, and peace",
        gentle: true,
      },
      {
        ref: "Ephesians 6:10",
        text: "Finally, my brethren, be strong in the Lord, and in the power of his might.",
        theme: "strength in the Lord",
        gentle: true,
      },
      {
        ref: "Galatians 5:22-23",
        text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law.",
        theme: "the fruit of the Spirit",
        gentle: true,
      },
      {
        ref: "1 Thessalonians 5:11",
        text: "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
        theme: "comforting one another",
        gentle: true,
      },
    ],
  },
};

export function getHero(id: HeroId): Hero {
  return HEROES[id];
}

export function listHeroes(): Hero[] {
  return Object.values(HEROES);
}

export function orderedVerses(hero: Hero, age: "3-5" | "6-8" | "9-12" | "13+"): Verse[] {
  const index = age === "3-5" || age === "6-8" ? hero.youngIndex : hero.olderIndex;
  const primary = hero.verses[index];
  return [primary, ...hero.verses.filter((_, i) => i !== index)];
}
