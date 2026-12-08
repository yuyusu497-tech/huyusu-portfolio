// Collection names, merchandising copy and illustrative trade terms. Base prices are in USD cents.
const skincareLines = [
  {
    id: "oat-milk",
    name: {
      en: "Oat Milk",
      "zh-CN": "燕麦乳",
      es: "Leche de avena",
      fr: "Lait d’avoine",
    },
    palette: {
      en: "Warm sand and oat tones.",
      "zh-CN": "燕麦米色与暖沙色包装。",
      es: "Tonos cálidos de arena y avena.",
      fr: "Des tons chauds de sable et d’avoine.",
    },
    extraCents: 0,
  },
  {
    id: "green-tea",
    name: {
      en: "Green Tea",
      "zh-CN": "绿茶",
      es: "Té verde",
      fr: "Thé vert",
    },
    palette: {
      en: "Soft sage-green packaging.",
      "zh-CN": "柔和的鼠尾草绿色包装。",
      es: "Envases en verde salvia.",
      fr: "Un habillage vert sauge.",
    },
    extraCents: 20,
  },
  {
    id: "rosewater",
    name: {
      en: "Rosewater",
      "zh-CN": "玫瑰露",
      es: "Agua de rosas",
      fr: "Eau de rose",
    },
    palette: {
      en: "A muted rose palette.",
      "zh-CN": "以柔和的玫瑰粉为主色。",
      es: "Una paleta rosa empolvado.",
      fr: "Une palette rose poudré.",
    },
    extraCents: 35,
  },
  {
    id: "rice-milk",
    name: {
      en: "Rice Milk",
      "zh-CN": "米乳",
      es: "Leche de arroz",
      fr: "Lait de riz",
    },
    palette: {
      en: "Pearl and pale blue-grey tones.",
      "zh-CN": "珍珠白搭配浅蓝灰色。",
      es: "Tonos perlados y gris azulado claro.",
      fr: "Des tons nacrés et gris bleu clair.",
    },
    extraCents: 10,
  },
  {
    id: "sea-kelp",
    name: {
      en: "Sea Kelp",
      "zh-CN": "海藻",
      es: "Algas marinas",
      fr: "Algues marines",
    },
    palette: {
      en: "A sea-glass and jade colourway.",
      "zh-CN": "海玻璃绿与玉石绿配色。",
      es: "Tonos de vidrio marino y jade.",
      fr: "Un camaïeu de vert d’eau et de jade.",
    },
    extraCents: 45,
  },
  {
    id: "cloudberry",
    name: {
      en: "Cloudberry",
      "zh-CN": "云莓",
      es: "Mora ártica",
      fr: "Plaquebière",
    },
    palette: {
      en: "A soft apricot palette.",
      "zh-CN": "柔和的杏橘色包装。",
      es: "Una paleta albaricoque suave.",
      fr: "Une palette abricot tendre.",
    },
    extraCents: 60,
  },
  {
    id: "white-fig",
    name: {
      en: "White Fig",
      "zh-CN": "白无花果",
      es: "Higo blanco",
      fr: "Figue blanche",
    },
    palette: {
      en: "Pistachio and muted taupe accents.",
      "zh-CN": "淡开心果绿搭配灰褐色。",
      es: "Acentos pistacho y topo.",
      fr: "Des accents pistache et taupe.",
    },
    extraCents: 25,
  },
  {
    id: "camellia",
    name: {
      en: "Camellia",
      "zh-CN": "山茶",
      es: "Camelia",
      fr: "Camélia",
    },
    palette: {
      en: "A warm coral colourway.",
      "zh-CN": "以暖珊瑚色为主色。",
      es: "Una paleta coral cálida.",
      fr: "Un camaïeu de corail doux.",
    },
    extraCents: 55,
  },
  {
    id: "blue-lotus",
    name: {
      en: "Blue Lotus",
      "zh-CN": "蓝莲",
      es: "Loto azul",
      fr: "Lotus bleu",
    },
    palette: {
      en: "Cornflower and lavender tones.",
      "zh-CN": "矢车菊蓝与浅薰衣草紫配色。",
      es: "Tonos azul aciano y lavanda.",
      fr: "Des tons bleuet et lavande.",
    },
    extraCents: 70,
  },
];

const skincareFormats = {
  serum: [
    {
      id: "water-serum",
      name: {
        en: "Water Serum",
        "zh-CN": "水感精华",
        es: "Sérum acuoso",
        fr: "Sérum aqueux",
      },
      packaging: {
        en: "Glass dropper bottle",
        "zh-CN": "玻璃滴管瓶",
        es: "Frasco de vidrio con cuentagotas",
        fr: "Flacon compte-gouttes en verre",
      },
      description: {
        en: "A fluid serum in a pipette format for a daily skincare assortment.",
        "zh-CN": "水感精华采用滴管包装，适合搭配日常护理系列。",
        es: "Sérum fluido con cuentagotas para un surtido de uso diario.",
        fr: "Un sérum fluide en flacon pipette pour une sélection de soins quotidiens.",
      },
      sizes: [30, 40, 50],
      quantities: [120, 480, 960],
      pricesInCents: [370, 335, 305],
    },
    {
      id: "moisture-concentrate",
      name: {
        en: "Moisture Concentrate",
        "zh-CN": "保湿浓缩精华",
        es: "Concentrado hidratante",
        fr: "Concentré hydratant",
      },
      packaging: {
        en: "Capped airless pump",
        "zh-CN": "带盖真空泵瓶",
        es: "Frasco dosificador sin aire",
        fr: "Flacon pompe airless",
      },
      description: {
        en: "A concentrate concept in an opaque pump, suited to a coordinated serum and cream display.",
        "zh-CN": "浓缩精华采用不透明泵瓶，可与面霜配套陈列。",
        es: "Concentrado en dosificador opaco para presentar junto con una crema.",
        fr: "Un concentré en flacon pompe opaque à présenter avec une crème.",
      },
      sizes: [30, 50],
      quantities: [96, 480, 960],
      pricesInCents: [465, 420, 385],
    },
    {
      id: "facial-oil",
      name: {
        en: "Facial Oil Serum",
        "zh-CN": "面部精华油",
        es: "Aceite facial",
        fr: "Huile-sérum visage",
      },
      packaging: {
        en: "Amber glass dropper",
        "zh-CN": "琥珀玻璃滴管瓶",
        es: "Cuentagotas de vidrio ámbar",
        fr: "Compte-gouttes en verre ambré",
      },
      description: {
        en: "An oil-serum format with an amber bottle, designed for facial oil assortments.",
        "zh-CN": "油状精华搭配琥珀色瓶身，适合面部精华油品类。",
        es: "Formato de aceite facial en vidrio ámbar para una selección de aceites.",
        fr: "Un soin huile-sérum en verre ambré pour un assortiment d’huiles visage.",
      },
      sizes: [20, 30],
      quantities: [72, 360, 720],
      pricesInCents: [495, 450, 405],
    },
    {
      id: "night-elixir",
      name: {
        en: "Night Elixir",
        "zh-CN": "夜间精华",
        es: "Elixir de noche",
        fr: "Élixir de nuit",
      },
      packaging: {
        en: "Tinted pipette bottle",
        "zh-CN": "有色玻璃滴管瓶",
        es: "Frasco tintado con pipeta",
        fr: "Flacon pipette teinté",
      },
      description: {
        en: "An evening serum concept in tinted glass, paired visually with the night balm.",
        "zh-CN": "有色玻璃包装的晚间精华，可与夜间面霜组合陈列。",
        es: "Sérum de noche en vidrio tintado a juego con el bálsamo nocturno.",
        fr: "Un sérum du soir en verre teinté assorti au baume de nuit.",
      },
      sizes: [30, 35],
      quantities: [96, 384, 768],
      pricesInCents: [520, 470, 425],
    },
  ],
  moisturizer: [
    {
      id: "gel-cream",
      name: {
        en: "Gel Cream",
        "zh-CN": "凝露面霜",
        es: "Gel crema",
        fr: "Gel-crème",
      },
      packaging: {
        en: "Translucent low jar",
        "zh-CN": "半透明矮罐",
        es: "Tarro bajo translúcido",
        fr: "Pot bas translucide",
      },
      description: {
        en: "A gel-cream concept in a low, wide jar for a lightweight face care selection.",
        "zh-CN": "矮宽罐包装的凝露面霜，适合轻盈质地护理系列。",
        es: "Gel crema en tarro bajo y ancho para una selección de cuidados ligeros.",
        fr: "Un gel-crème en pot bas et large pour une gamme de soins légers.",
      },
      sizes: [45, 50, 60],
      quantities: [96, 384, 960],
      pricesInCents: [430, 390, 350],
    },
    {
      id: "day-lotion",
      name: {
        en: "Day Lotion",
        "zh-CN": "日间保湿乳",
        es: "Loción de día",
        fr: "Émulsion de jour",
      },
      packaging: {
        en: "Capped lotion pump",
        "zh-CN": "带盖乳液泵瓶",
        es: "Dosificador con tapa",
        fr: "Flacon pompe à capuchon",
      },
      description: {
        en: "A daytime face lotion in a capped pump, offered as the lotion step in the collection.",
        "zh-CN": "带盖泵瓶日间面部乳液，适合日常护肤组合。",
        es: "Loción facial de día en dosificador con tapa para la rutina diaria.",
        fr: "Une émulsion de jour en flacon pompe à capuchon pour la routine quotidienne.",
      },
      sizes: [50, 75, 100],
      quantities: [120, 480, 1200],
      pricesInCents: [415, 375, 335],
    },
    {
      id: "night-balm",
      name: {
        en: "Night Balm",
        "zh-CN": "夜间面霜膏",
        es: "Bálsamo de noche",
        fr: "Baume de nuit",
      },
      packaging: {
        en: "Satin-finish balm jar",
        "zh-CN": "缎面膏霜罐",
        es: "Tarro de acabado satinado",
        fr: "Pot au fini satiné",
      },
      description: {
        en: "A balm-format evening moisturiser in a low jar, designed to pair with the night elixir.",
        "zh-CN": "晚间膏霜采用矮罐包装，可与夜间精华配套。",
        es: "Hidratante de noche en tarro bajo para combinar con el elixir de noche.",
        fr: "Un soin du soir en pot bas à associer à l’élixir de nuit.",
      },
      sizes: [40, 50],
      quantities: [72, 360, 720],
      pricesInCents: [510, 465, 420],
    },
    {
      id: "whipped-cream",
      name: {
        en: "Whipped Face Cream",
        "zh-CN": "绵柔面霜",
        es: "Crema facial batida",
        fr: "Crème fouettée visage",
      },
      packaging: {
        en: "Rounded cream jar",
        "zh-CN": "圆润面霜罐",
        es: "Tarro redondeado",
        fr: "Pot de crème arrondi",
      },
      description: {
        en: "A whipped-texture cream concept in a rounded jar with a domed lid.",
        "zh-CN": "绵柔质地面霜概念款，采用圆润罐身和弧形上盖。",
        es: "Crema de textura batida en tarro redondeado con tapa abombada.",
        fr: "Une crème à la texture fouettée en pot arrondi avec couvercle bombé.",
      },
      sizes: [50, 60],
      quantities: [96, 480, 960],
      pricesInCents: [480, 435, 395],
    },
  ],
  cleanser: [
    {
      id: "cleansing-milk",
      name: {
        en: "Cleansing Milk",
        "zh-CN": "柔润洁面乳",
        es: "Leche limpiadora",
        fr: "Lait démaquillant",
      },
      packaging: {
        en: "Lotion pump bottle",
        "zh-CN": "乳液泵瓶",
        es: "Frasco dosificador",
        fr: "Flacon pompe",
      },
      description: {
        en: "A milk cleanser in a pump bottle for the first step of a facial care assortment.",
        "zh-CN": "泵瓶乳状洁面，适合用作日常护理的第一步。",
        es: "Leche limpiadora en dosificador para el primer paso de la rutina.",
        fr: "Un lait nettoyant en flacon pompe pour le premier geste de soin.",
      },
      sizes: [120, 150, 180],
      quantities: [120, 480, 960],
      pricesInCents: [325, 295, 265],
    },
    {
      id: "foam-wash",
      name: {
        en: "Foam Wash",
        "zh-CN": "泡沫洁面",
        es: "Espuma limpiadora",
        fr: "Mousse nettoyante",
      },
      packaging: {
        en: "Foaming pump bottle",
        "zh-CN": "泡沫泵瓶",
        es: "Frasco con bomba espumadora",
        fr: "Flacon pompe moussant",
      },
      description: {
        en: "A foaming cleanser concept with a wide pump for countertop presentation.",
        "zh-CN": "配有宽口泡沫泵的洁面产品，适合台面陈列。",
        es: "Limpiador en espuma con bomba ancha para presentar en el mostrador.",
        fr: "Une mousse nettoyante à pompe large pour une présentation sur comptoir.",
      },
      sizes: [100, 150],
      quantities: [96, 480, 960],
      pricesInCents: [360, 325, 290],
    },
    {
      id: "cleansing-balm",
      name: {
        en: "Cleansing Balm",
        "zh-CN": "卸妆清洁膏",
        es: "Bálsamo limpiador",
        fr: "Baume nettoyant",
      },
      packaging: {
        en: "Wide-mouth balm jar",
        "zh-CN": "广口膏罐",
        es: "Tarro de boca ancha",
        fr: "Pot à large ouverture",
      },
      description: {
        en: "A cleansing balm in a wide-mouth jar to place alongside liquid cleansers.",
        "zh-CN": "广口罐装清洁膏，可与液体洁面产品组合陈列。",
        es: "Bálsamo en tarro de boca ancha para exponer junto a los limpiadores líquidos.",
        fr: "Un baume en pot à large ouverture à exposer près des nettoyants liquides.",
      },
      sizes: [50, 75, 90],
      quantities: [72, 360, 720],
      pricesInCents: [425, 385, 345],
    },
    {
      id: "cleansing-gel",
      name: {
        en: "Cleansing Gel",
        "zh-CN": "洁面凝胶",
        es: "Gel limpiador",
        fr: "Gel nettoyant",
      },
      packaging: {
        en: "Flip-cap squeeze tube",
        "zh-CN": "翻盖软管",
        es: "Tubo con tapón abatible",
        fr: "Tube à capsule service",
      },
      description: {
        en: "A gel cleanser in a squeeze tube that stands on its flip cap.",
        "zh-CN": "软管洁面凝胶，可借助翻盖直立陈列。",
        es: "Gel limpiador en tubo flexible que se sostiene sobre su tapón.",
        fr: "Un gel nettoyant en tube souple qui tient sur son bouchon.",
      },
      sizes: [80, 100, 125],
      quantities: [144, 576, 1152],
      pricesInCents: [305, 275, 245],
    },
  ],
  toner: [
    {
      id: "face-mist",
      name: {
        en: "Face Mist",
        "zh-CN": "面部喷雾",
        es: "Bruma facial",
        fr: "Brume visage",
      },
      packaging: {
        en: "Fine-mist spray bottle",
        "zh-CN": "细雾喷瓶",
        es: "Frasco con pulverizador fino",
        fr: "Flacon brumisateur",
      },
      description: {
        en: "A facial mist with a fine spray head for a compact mist assortment.",
        "zh-CN": "搭配细雾喷头的面部喷雾，适合独立或组合陈列。",
        es: "Bruma de rostro con pulverizador fino para un surtido de brumas.",
        fr: "Une brume visage à diffusion fine pour une sélection de brumisateurs.",
      },
      sizes: [75, 100, 120],
      quantities: [96, 480, 960],
      pricesInCents: [295, 265, 235],
    },
    {
      id: "essence-lotion",
      name: {
        en: "Essence Lotion",
        "zh-CN": "精华水",
        es: "Loción de esencia",
        fr: "Lotion essence",
      },
      packaging: {
        en: "Slim screw-cap bottle",
        "zh-CN": "细长旋盖瓶",
        es: "Frasco fino con tapón de rosca",
        fr: "Flacon fin à bouchon vissé",
      },
      description: {
        en: "A fluid essence in a slender bottle to display between cleansing and serum products.",
        "zh-CN": "细长瓶装流动精华水，可陈列于洁面和精华之间。",
        es: "Esencia fluida en frasco fino para exponer entre limpiadores y sérums.",
        fr: "Une essence fluide en flacon élancé à placer entre les nettoyants et les sérums.",
      },
      sizes: [100, 150, 180],
      quantities: [120, 480, 960],
      pricesInCents: [340, 305, 275],
    },
    {
      id: "facial-tonic",
      name: {
        en: "Facial Toner",
        "zh-CN": "澄透爽肤水",
        es: "Tónico facial",
        fr: "Lotion tonique",
      },
      packaging: {
        en: "Clear toner bottle",
        "zh-CN": "透明爽肤水瓶",
        es: "Frasco transparente",
        fr: "Flacon transparent",
      },
      description: {
        en: "An everyday facial toner in a clear, straight-sided bottle.",
        "zh-CN": "透明直筒瓶包装的日常爽肤水。",
        es: "Tónico facial diario en frasco transparente de líneas rectas.",
        fr: "Une lotion tonique quotidienne en flacon transparent aux lignes droites.",
      },
      sizes: [120, 150, 200],
      quantities: [120, 600, 1200],
      pricesInCents: [285, 255, 230],
    },
    {
      id: "milky-tonic",
      name: {
        en: "Milky Tonic",
        "zh-CN": "柔润乳感水",
        es: "Tónico lechoso",
        fr: "Tonique lacté",
      },
      packaging: {
        en: "Opaque cylindrical bottle",
        "zh-CN": "不透明圆筒瓶",
        es: "Frasco cilíndrico opaco",
        fr: "Flacon cylindrique opaque",
      },
      description: {
        en: "A milky toner concept in an opaque bottle with a collection-colour cap.",
        "zh-CN": "乳感爽肤水采用不透明瓶身，瓶盖配合同系列主色。",
        es: "Tónico lechoso en frasco opaco con tapón a juego con la colección.",
        fr: "Un tonique lacté en flacon opaque au bouchon assorti à la collection.",
      },
      sizes: [100, 150],
      quantities: [96, 384, 768],
      pricesInCents: [355, 320, 285],
    },
  ],
  sets: [
    {
      id: "hydration-duo",
      name: {
        en: "Hydration Duo",
        "zh-CN": "保湿两件套",
        es: "Dúo de hidratación",
        fr: "Duo hydratation",
      },
      packaging: {
        en: "Two-product set",
        "zh-CN": "双品组合",
        es: "Estuche de dos productos",
        fr: "Duo de soins",
      },
      description: {
        en: "Includes one water serum and one gel cream in matching packaging.",
        "zh-CN": "含一瓶水感精华和一罐凝露面霜，包装配套。",
        es: "Incluye un sérum acuoso y un gel crema con envases a juego.",
        fr: "Comprend un sérum aqueux et un gel-crème aux emballages assortis.",
      },
      sizes: [2],
      quantities: [36, 180, 360],
      pricesInCents: [880, 800, 725],
    },
    {
      id: "daily-trio",
      name: {
        en: "Daily Trio",
        "zh-CN": "日常护理三件套",
        es: "Trío diario",
        fr: "Trio quotidien",
      },
      packaging: {
        en: "Three-product set",
        "zh-CN": "三品组合",
        es: "Estuche de tres productos",
        fr: "Trio de soins",
      },
      description: {
        en: "Includes cleansing milk, facial toner and a face cream in the same collection colourway.",
        "zh-CN": "含洁面乳、爽肤水和面霜，采用同系列配色。",
        es: "Incluye leche limpiadora, tónico y crema en los colores de la colección.",
        fr: "Comprend un lait nettoyant, une lotion tonique et une crème assortis.",
      },
      sizes: [3],
      quantities: [24, 120, 480],
      pricesInCents: [1290, 1170, 1050],
    },
    {
      id: "evening-pair",
      name: {
        en: "Evening Pair",
        "zh-CN": "晚间护理两件套",
        es: "Dúo de noche",
        fr: "Duo du soir",
      },
      packaging: {
        en: "Evening duo",
        "zh-CN": "晚护双品组合",
        es: "Dúo de noche",
        fr: "Duo de soins du soir",
      },
      description: {
        en: "Pairs one night balm jar with one glass dropper of night elixir.",
        "zh-CN": "含一罐夜间面霜膏和一瓶滴管夜间精华。",
        es: "Combina un tarro de bálsamo nocturno con un elixir de noche en cuentagotas.",
        fr: "Associe un pot de baume de nuit à un élixir du soir en flacon pipette.",
      },
      sizes: [2],
      quantities: [36, 144, 360],
      pricesInCents: [1090, 985, 890],
    },
    {
      id: "four-step-set",
      name: {
        en: "Four-Step Ritual",
        "zh-CN": "四步护肤礼盒",
        es: "Ritual de cuatro pasos",
        fr: "Rituel en quatre étapes",
      },
      packaging: {
        en: "Coordinated gift carton",
        "zh-CN": "配套礼盒",
        es: "Caja de regalo a juego",
        fr: "Coffret cadeau assorti",
      },
      description: {
        en: "Four coordinated products in a gift carton: cleanser, toner, serum and cream.",
        "zh-CN": "礼盒含洁面、爽肤水、精华和面霜共四款商品。",
        es: "Cuatro productos en caja de regalo: limpiador, tónico, sérum y crema.",
        fr: "Quatre soins en coffret : nettoyant, lotion, sérum et crème.",
      },
      sizes: [4],
      quantities: [24, 120, 480],
      pricesInCents: [1730, 1570, 1420],
    },
  ],
};

// The six original designs occupy these assortment slots.
const originalSlots = new Set([
  "oat-milk-water-serum",
  "oat-milk-gel-cream",
  "oat-milk-cleansing-milk",
  "oat-milk-facial-tonic",
  "oat-milk-hydration-duo",
  "rice-milk-four-step-set",
]);

function makeCollectionProducts() {
  const products = [];
  // Rotate formats between collections so adjacent products vary in both colour and silhouette.
  for (let round = 0; round < 4; round++) {
    skincareLines.forEach((line, index) => {
      for (const [category, formats] of Object.entries(skincareFormats)) {
        const format = formats[(round + index) % formats.length];
        const id = line.id + "-" + format.id;
        if (originalSlots.has(id)) continue;
        const isSet = category === "sets";
        const size = format.sizes[index % format.sizes.length];
        const copy = {};
        for (const lang of Object.keys(line.name)) {
          const lineName = line.name[lang];
          const formatName = format.name[lang];
          const names = {
            en: lineName + " " + formatName,
            "zh-CN": lineName + formatName,
            es: formatName + " · " + lineName,
            fr: formatName + " · " + lineName,
          };
          const setSizes = {
            en: size + "-piece set",
            "zh-CN": size + " 件套",
            es: size + " piezas",
            fr: size + " produits",
          };
          copy[lang] = {
            name: names[lang],
            packaging: format.packaging[lang],
            size: isSet
              ? setSizes[lang]
              : size + (lang === "zh-CN" ? " 毫升" : " ml"),
            description: format.description[lang] + " " + line.palette[lang],
            tag: lineName,
          };
        }
        products.push({
          id,
          category,
          copy,
          image: "range/" + id + ".webp",
          unit: isSet ? "set" : "piece",
          keywords: id.split("-").join(" "),
          moq: format.quantities[0],
          tiers: format.quantities.map((quantity, tier) => ({
            quantity,
            price: (format.pricesInCents[tier] + line.extraCents) / 100,
          })),
        });
      }
    });
  }
  return products;
}
