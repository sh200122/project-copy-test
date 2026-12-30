export const NAV_LABELS: Record<string, string> = {
  Team: "团队",
  Customizer: "定制",
  About: "关于",
};

export const COPY = {
  heroHeading: "冲出复制街区",
  heroBody: "不只是一块板，是你的板。设计一块和你滑过的地方一样真实的滑板。",
  buildBoard: "定制你的滑板",
  latestDrop: "最新发售",
  latestDropBody: "最新设计，售完即止。",
  customize: "定制",
  shopBoards: "选购滑板",
  team: "团队",
  buildTheirBoard: "定制同款",
  videoReel: "滑板影像",
  cart: "购物车",
  cartEmpty: "购物车是空的",
  remove: "删除",
  total: "合计",
  addToCart: "加入购物车",
  priceUnavailable: "暂无价格",
  loading: "加载中...",
  deck: "板面",
  wheels: "轮子",
  trucks: "桥",
  bolts: "钉",
  customBoardSuffix: "定制",
} as const;

export const PRODUCT_NAMES: Record<string, string> = {
  "Oni Mask": "鬼面",
  "Pink Drop": "粉色限定",
  "Yellow & Black": "黄与黑",
  "Thank You": "谢谢",
};

export const ABOUT_COPY: Record<string, { heading: string; body: string }> = {
  "Crafted for the Kickflip": {
    heading: "为翻板而生",
    body: "为大动作和硬着陆打造，翻板、磨杆、摔倒都能扛住。每一次都保持平衡。",
  },
  "Not Just a Deck, It’s Your Canvas": {
    heading: "不只是板面，更是你的画布",
    body: "每块板都是表达自我的画布，写给把街头当成自己画廊的人。",
  },
  "Built for Hard Landings": {
    heading: "为硬着陆而生",
    body: "滑板并不总是平稳。我们的板足够结实，扛得住真实滑行里的刮擦和重摔。",
  },
  "Fueling the Next Generation": {
    heading: "助力下一代",
    body: "我们支持年轻滑手和自己动手的项目，回馈让滑板持续生长的社区。",
  },
};

export const SKATER_NAMES: Record<
  string,
  { firstName: string; lastName: string }
> = {
  "jordan-lee": { firstName: "李", lastName: "泽宇" },
  "dylan-foster": { firstName: "陈", lastName: "一诺" },
  "sophie-castillo": { firstName: "王", lastName: "予安" },
  "carter-bell": { firstName: "赵", lastName: "宇航" },
};

const PART_NAMES: Record<string, string> = {
  cream: "奶油",
  black: "黑色",
  yellow: "黄色",
  red: "红色",
  purple: "紫色",
  pink: "粉色",
  navy: "藏青",
  green: "绿色",
  blue: "蓝色",
  silver: "银色",
  steel: "钢色",
  asphalt: "沥青灰",
  gold: "金色",
  lime: "柠绿",
  raspberry: "树莓红",
  "oni-mask": "鬼面",
  "grid-streaks": "网格条纹",
  "yellow-and-black": "黄与黑",
  "thank-you": "谢谢",
  "red-and-white": "红与白",
  "red-and-black": "红与黑",
  "green-and-navy": "绿与藏青",
  "gray-and-black": "灰与黑",
  "black-and-yellow": "黑与黄",
  "against-the-tide": "逆流",
  "against-and-tide": "逆流",
  "pink-swirl": "粉色漩涡",
};

export function translateNavLabel(label: string | null | undefined): string {
  if (!label) {
    return "";
  }

  return NAV_LABELS[label] ?? label;
}

export function translateProductName(name: string | null | undefined): string {
  if (!name) {
    return "";
  }

  return PRODUCT_NAMES[name] ?? name;
}

export function translatePartName(uid: string | null | undefined): string {
  if (!uid) {
    return "";
  }

  return PART_NAMES[uid] ?? uid.replace(/-/g, " ");
}

export function customBoardName(deck: string): string {
  return `${translatePartName(deck)} ${COPY.customBoardSuffix}`;
}

export function cartAriaLabel(count: number): string {
  return `${COPY.cart} (${count})`;
}

export function richTextFromPlain(text: string) {
  return [
    {
      type: "paragraph" as const,
      text,
      spans: [],
    },
  ];
}

export function headingFromPlain(text: string) {
  return [
    {
      type: "heading1" as const,
      text,
      spans: [],
    },
  ];
}
