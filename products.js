/*
 * Catálogo da loja Zoiudinho (https://jinxxy.com/Zoiudinho)
 *
 * Para adicionar um produto novo, copie um bloco e preencha:
 *  - slug: final da URL do produto no Jinxxy (jinxxy.com/Zoiudinho/<slug>)
 *  - image: caminho da imagem no CDN do Jinxxy (depois de .../87b2f709-.../) ou uma imagem local (img/...)
 *  - category: "accessories" | "props" | "effects" | "systems"
 *  - priceMin / priceMax em USD (0 = grátis). Se não houver variação, use o mesmo valor.
 *  - featured: true para aparecer em "Destaques" na página inicial
 */
const JINXXY_STORE_URL = "https://jinxxy.com/Zoiudinho";
const JINXXY_CDN = "https://jinxxy-c.jinxxy-cdn.com/cdn-cgi/image/height=400,format=auto,onerror=redirect/87b2f709-8ff3-539a-af39-7f9ac004d04c/";

const products = [
    {
        slug: "Battery_Pin_Collection",
        name: "Battery Pin Collection",
        image: "4043509231037450121/1048614982297850880.gif",
        category: "accessories",
        priceMin: 3.99, priceMax: 9.99,
        tags: ["VRCFury", "Bundle"],
        featured: true,
        desc: {
            pt: "Pacote completo 3 em 1 com os pins de humor sociais para avatar.",
            en: "Complete 3-in-1 bundle of social mood indicator pins for your avatar."
        }
    },
    {
        slug: "Christmas_Battery_Pin",
        name: "Christmas Battery Pin",
        image: "4043437136597223107/1048302896311784448.gif",
        category: "accessories",
        priceMin: 3.99, priceMax: 3.99,
        tags: ["VRCFury", "7 Levels"],
        desc: {
            pt: "Indicador de espírito natalino com 7 níveis para mostrar seu clima de Natal.",
            en: "Christmas spirit indicator with 7 levels to show your holiday mood."
        }
    },
    {
        slug: "Love_Particles",
        name: "Love Particles",
        image: "4039739611180697012/1047570345978176512.gif",
        category: "effects",
        priceMin: 5.99, priceMax: 5.99,
        tags: ["VRCFury", "Aura"],
        desc: {
            pt: "Aura de corações flutuantes com \"Eu te amo\" em 6 idiomas.",
            en: "Floating hearts aura with \"I Love You\" in 6 languages."
        }
    },
    {
        slug: "Horny_Battery_Pin",
        name: "Horny Social Battery Pin",
        image: "4007330717716448793/1030248826322081792.gif",
        category: "accessories",
        priceMin: 3.99, priceMax: 3.99,
        tags: ["VRCFury", "7 Levels"],
        desc: {
            pt: "Variação divertida do pin de humor com 7 níveis.",
            en: "A cheeky take on the mood indicator pin, with 7 levels."
        }
    },
    {
        slug: "Social_Battery_Pin",
        name: "Social Battery Pin",
        image: "4006601930099918583/1029884006631064576.gif",
        category: "accessories",
        priceMin: 3.99, priceMax: 3.99,
        tags: ["VRCFury", "7 Levels"],
        desc: {
            pt: "Mostre quanta bateria social você ainda tem, com 7 níveis de humor.",
            en: "Show how much social battery you have left, with 7 mood levels."
        }
    },
    {
        slug: "Anime_Soccer_Outfit",
        name: "Blue & White Anime Soccer Outfit",
        image: "3999257728995297189/1026213003521182720.gif",
        category: "accessories",
        priceMin: 12.99, priceMax: 19.99,
        tags: ["Outfit"],
        featured: true,
        desc: {
            pt: "Uniforme de futebol azul e branco inspirado em Blue Lock.",
            en: "Blue and white soccer outfit inspired by Blue Lock."
        }
    },
    {
        slug: "Bed_With_Curtain",
        name: "Bed With Curtain",
        image: "3991985745693771075/1022576188501068800.gif",
        category: "props",
        priceMin: 5.49, priceMax: 5.49,
        tags: ["VRCFury", "World Drop", "Sky Shader"],
        desc: {
            pt: "Cama com cortina e shader de céu para soltar no mundo.",
            en: "Curtained bed with a sky shader that you drop into the world."
        }
    },
    {
        slug: "Fire_Torch",
        name: "Fire Torch",
        image: "3973968193294173703/1013569374135685120.gif",
        category: "props",
        priceMin: 3.99, priceMax: 3.99,
        tags: ["VRCFury", "Hand Prop"],
        desc: {
            pt: "Tocha de fogo para segurar na mão do avatar.",
            en: "A burning torch hand prop for your avatar."
        }
    },
    {
        slug: "Gurren_Lagann_Glasses",
        name: "Gurren Lagann Glasses",
        image: "3973253188512908622/1013210830249337856.gif",
        category: "accessories",
        priceMin: 2.99, priceMax: 8.99,
        tags: ["Accessory Pack"],
        desc: {
            pt: "Pacote de óculos inspirados em Gurren Lagann para o seu avatar.",
            en: "Gurren Lagann inspired glasses pack for your avatar."
        }
    },
    {
        slug: "Zeppeli_Top_Hat",
        name: "Zeppeli Tophat",
        image: "3968708622724105624/1010943416140513280.gif",
        category: "accessories",
        priceMin: 2.99, priceMax: 4.99,
        tags: ["Drop-On", "PC + Quest"],
        desc: {
            pt: "Cartola drop-on compatível com PC e Quest.",
            en: "Drop-on top hat, compatible with PC and Quest."
        }
    },
    {
        slug: "RGB_Camp_Tent",
        name: "RGB Camp Tent",
        image: "3965350381168362497/1009258108185711616.gif",
        category: "props",
        priceMin: 7.99, priceMax: 7.99,
        tags: ["VRCFury", "AudioLink", "LED"],
        featured: true,
        desc: {
            pt: "Barraca para posicionar no mundo, com LED pulsante, chroma e AudioLink.",
            en: "World-placeable tent with LED pulse, chroma and AudioLink."
        }
    },
    {
        slug: "Simons_Star_Glasses",
        name: "Simon's Star Glasses",
        image: "3964607294976558278/1008893722135835648.png",
        category: "accessories",
        priceMin: 0, priceMax: 0,
        tags: ["Free"],
        desc: {
            pt: "Óculos de estrela gratuitos para o seu avatar.",
            en: "Free star glasses accessory for your avatar."
        }
    },
    {
        slug: "Electric_Greatsword",
        name: "Electric Greatsword",
        image: "3963740547943761088/1008453473740000256.gif",
        category: "props",
        priceMin: 6.99, priceMax: 6.99,
        tags: ["VRCFury", "VFX"],
        featured: true,
        desc: {
            pt: "Espadão elétrico para avatar: embainhar, sacar e efeitos visuais.",
            en: "Electric greatsword avatar prefab with sheathe, draw and VFX."
        }
    },
    {
        slug: "Tent_For_Avatar",
        name: "Camp Tent",
        image: "3959482020970628460/1006324719378427904.gif",
        category: "props",
        priceMin: 4.99, priceMax: 4.99,
        tags: ["VRCFury", "World Prop"],
        desc: {
            pt: "Barraca de acampamento para posicionar no mundo.",
            en: "World-placeable camping tent."
        }
    },
    {
        slug: "Undertale_Heart",
        name: "Undertale-Style Soul Heart",
        image: "3952163962375636657/1002665085772809216.gif",
        category: "props",
        priceMin: 6.99, priceMax: 6.99,
        tags: ["Avatar Prop"],
        desc: {
            pt: "Coração de alma no estilo Undertale.",
            en: "An Undertale-style soul heart."
        }
    },
    {
        slug: "Easy_Flashlight",
        name: "Easy Flashlight",
        image: "3941128892340766409/997147894299565056.gif",
        category: "props",
        priceMin: 4.49, priceMax: 4.49,
        tags: ["Hand Prop"],
        desc: {
            pt: "Lanterna fácil de configurar no seu avatar.",
            en: "A flashlight that is easy to set up on your avatar."
        }
    },
    {
        slug: "Sorting_Game",
        name: "Sorting Game",
        image: "3935530581525267956/994365312023651328.gif",
        category: "systems",
        priceMin: 14.99, priceMax: 14.99,
        tags: ["UdonSharp", "World"],
        desc: {
            pt: "Minigame de classificação feito em UdonSharp para mundos.",
            en: "Sorting minigame for worlds, built with UdonSharp."
        }
    },
    {
        slug: "Red_Fire_Cape",
        name: "Red Fire Cape",
        image: "3923111228548843011/988139709510560768.gif",
        category: "accessories",
        priceMin: 7.99, priceMax: 7.99,
        tags: ["PC", "Cape & Scarf"],
        desc: {
            pt: "Capa e cachecol de fogo vermelho (PC).",
            en: "Red fire cape and scarf accessory (PC)."
        }
    },
    {
        slug: "Collectible_System",
        name: "Collectible System",
        image: "3921575198951737120/987370760693019648.png",
        category: "systems",
        priceMin: 4.99, priceMax: 4.99,
        tags: ["World"],
        desc: {
            pt: "Sistema de colecionáveis para mundos do VRChat.",
            en: "Collectible system for VRChat worlds."
        }
    },
    {
        slug: "Quiz_Dice_Ver_2",
        name: "Quiz Dice (Ver.2)",
        image: "3920787814760843107/992808701803902976.gif",
        category: "systems",
        priceMin: 4.99, priceMax: 4.99,
        tags: ["Party Game"],
        desc: {
            pt: "Dado de perguntas para jogos de festa no VRChat.",
            en: "Party game quiz dice for VRChat."
        }
    },
    {
        slug: "Skybox_Surface_Shader",
        name: "Skybox Surface Shader",
        image: "3919501608907441278/986335870459309056.png",
        category: "effects",
        priceMin: 4.99, priceMax: 4.99,
        tags: ["Shader"],
        desc: {
            pt: "Shader que mostra um skybox na superfície dos objetos.",
            en: "Shader that renders a skybox on an object's surface."
        }
    }
];
