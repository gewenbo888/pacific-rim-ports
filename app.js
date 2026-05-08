// Pacific Rim Port Civilization · 太平洋港口文明
// Plain JS · no build step · template literals throughout for CJK safety

(function () {
  "use strict";

  const root = document.documentElement;
  const LANG_KEY = "prp-lang";
  const THEME_KEY = "prp-theme";

  // ─── Lang / theme ────────────────────────────────────────────────
  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.langSet === lang);
    });
    document.querySelectorAll("[data-en-placeholder]").forEach(el => {
      const v = el.getAttribute(`data-${lang}-placeholder`);
      if (v) el.placeholder = v;
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.addEventListener("click", () => applyLang(b.dataset.langSet));
  });
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.addEventListener("click", () => applyTheme(b.dataset.themeSet));
  });
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang) applyLang(savedLang);
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) applyTheme(savedTheme);
  } catch (_) {}

  // ─── Module 02 · Pair grid ───────────────────────────────────────
  const pairs = [
    {
      capEn: "Khabarovsk", capZh: "哈巴罗夫斯克",
      portEn: "Vladivostok", portZh: "符拉迪沃斯托克",
      regionEn: "Russian Far East", regionZh: "俄罗斯远东",
      bodyEn: `A regional administrative center on the Amur, paired with Russia's only major Pacific deep-water port. The pairing is functionally real but thin: a long rail spine (the BAM and Trans-Sib branches), modest container throughput, and an economy structured around timber, fish, and energy transit rather than manufacturing.`,
      bodyZh: `黑龙江畔的地区行政中心,与俄罗斯唯一一座主要的太平洋深水港相配。配对在功能上真实存在,但厚度不足:依赖一条漫长的铁路脊柱(贝阿铁路与西伯利亚干线分支),集装箱吞吐有限,经济围绕木材、渔业与能源过境构建,而非制造业。`,
      stats: [["Pop. pair", "≈1.2M", "人口"], ["TEU/yr", "~0.8M", "TEU"], ["Rail spine", "BAM/Trans-Sib", "铁路"]]
    },
    {
      capEn: "Shenyang", capZh: "沈阳",
      portEn: "Dalian", portZh: "大连",
      regionEn: "Northeast China", regionZh: "中国东北",
      bodyEn: `The historic capital of the Manchurian industrial heartland paired with the deep-water gateway carved out by Russian and then Japanese colonial engineering. Heavy industry, petrochemicals, and shipbuilding sit behind one of the most over-engineered ports on the coast — built for empires, repurposed for containers.`,
      bodyZh: `满洲工业腹地的历史首府,与俄日殖民工程开凿出的深水门户相配。重工业、石化与造船业坐落于沿岸最"过度工程化"的港口之一身后——为帝国所建,后被改造以服务集装箱。`,
      stats: [["Pop. pair", "≈14M", "人口"], ["TEU/yr", "~10M", "TEU"], ["Industry", "Heavy + petrochem", "重工"]]
    },
    {
      capEn: "Beijing", capZh: "北京",
      portEn: "Tianjin", portZh: "天津",
      regionEn: "Bohai Bay", regionZh: "环渤海",
      bodyEn: `The clearest political-port pair in the system: a 120-km link from the imperial capital to its salt-flat seaport. Tianjin handles state-grain, finished steel, and bulk-import flows, while Beijing exports policy. The Bohai Rim binds in Tangshan, Qinhuangdao, and the Caofeidian deep-water complex.`,
      bodyZh: `系统中最清晰的政治-港口配对:从皇都到其盐滩海港,仅 120 公里之距。天津承担粮储、成品钢与大宗进口的流转,北京则输出政策。环渤海湾还串联起唐山、秦皇岛与曹妃甸深水港群。`,
      stats: [["Pop. pair", "≈35M", "人口"], ["TEU/yr", "~22M", "TEU"], ["Distance", "120 km", "距离"]]
    },
    {
      capEn: "Jinan", capZh: "济南",
      portEn: "Qingdao", portZh: "青岛",
      regionEn: "Shandong Peninsula", regionZh: "山东半岛",
      bodyEn: `Jinan, the inland Yellow-River-side provincial capital, paired with Qingdao — a former German concession turned automated mega-port. The pairing layers Confucian-province administration over a coastal economy that includes Haier, Tsingtao Brewing, and one of the world's most automated container terminals.`,
      bodyZh: `济南——黄河之畔的内陆省会——与青岛配对。后者是前德租界,如今已成为自动化巨型港口。该配对将儒家省份的行政体系叠加在一个包含海尔、青岛啤酒与全球最自动化集装箱码头之一的沿海经济之上。`,
      stats: [["Pop. pair", "≈18M", "人口"], ["TEU/yr", "~26M", "TEU"], ["Auto. terminal", "Yes · QQCTN", "自动化"]]
    },
    {
      capEn: "Nanjing", capZh: "南京",
      portEn: "Shanghai", portZh: "上海",
      regionEn: "Yangtze Delta", regionZh: "长江三角洲",
      bodyEn: `A historical capital of dynasties past, paired with the largest container port on Earth. The Yangtze itself is the link: Nanjing sits at the head of ocean-going navigation, Shanghai at the mouth. The Delta — Suzhou, Wuxi, Hangzhou, Ningbo, Hefei — is the densest manufacturing geography ever built.`,
      bodyZh: `往昔王朝的历史都城,与地球上最大的集装箱港相配。长江本身是其纽带:南京位于远洋航行的上限点,上海位于江口。长三角——苏州、无锡、杭州、宁波、合肥——是有史以来最密集的制造地理。`,
      stats: [["Pop. pair", "≈35M", "人口"], ["TEU/yr", "~49M", "TEU"], ["Delta GDP", "~$4T", "三角洲 GDP"]]
    },
    {
      capEn: "Hangzhou", capZh: "杭州",
      portEn: "Ningbo–Zhoushan", portZh: "宁波—舟山",
      regionEn: "South Yangtze Delta", regionZh: "长三角南翼",
      bodyEn: `A digital-economy provincial capital (Alibaba's home) paired with the largest port on Earth by tonnage. Ningbo–Zhoushan moves ore, oil, and chemicals at a scale Shanghai's container-heavy port does not. The pairing combines digital commerce upstream with bulk maritime logistics downstream.`,
      bodyZh: `一个数字经济省会(阿里巴巴的发源地)与全球吞吐量第一的港口配对。宁波—舟山以上海集装箱港所不及的规模运输矿石、原油与化工品。该配对将上游的数字商业与下游的大宗海运物流结合在一起。`,
      stats: [["Pop. pair", "≈22M", "人口"], ["Tonnage", "#1 global", "全球第一"], ["Tech HQ", "Alibaba, NetEase", "科技总部"]]
    },
    {
      capEn: "Fuzhou", capZh: "福州",
      portEn: "Xiamen", portZh: "厦门",
      regionEn: "Fujian Strait", regionZh: "闽台海峡",
      bodyEn: `A coastal-but-administrative provincial capital paired with one of China's earliest treaty ports and continuing free-trade pilot. The Fujianese diaspora — Taiwan, Singapore, Malaysia, the Philippines — gives this pairing a cross-strait commercial geography that no inland-coastal pair can match.`,
      bodyZh: `一座沿海但偏行政性的省会,与中国最早的通商口岸之一、并持续作为自由贸易试点的厦门相配。闽南侨民网络——台湾、新加坡、马来西亚、菲律宾——赋予这一配对以跨海峡商业地理,这是任何内陆-沿海配对都难以匹敌的。`,
      stats: [["Pop. pair", "≈13M", "人口"], ["TEU/yr", "~12M", "TEU"], ["Diaspora", "SE Asia + TW", "侨民网络"]]
    },
    {
      capEn: "Guangzhou", capZh: "广州",
      portEn: "Hong Kong + Shenzhen", portZh: "香港 + 深圳",
      regionEn: "Pearl River Delta", regionZh: "珠江三角洲",
      bodyEn: `The oldest functioning port-political pair in continuous Chinese history is also the strangest: a millennia-old commercial capital up the Pearl, plus a dual maritime gateway combining a colonial-financial city-state and a 1980 special economic zone that grew faster than any city in human history. Manufacturing, finance, electronics, logistics — all stacked in one delta.`,
      bodyZh: `中国历史上持续运作时间最长的政港配对,也是最特殊的一对:珠江上游一座有千年历史的商业首府,加上一座融合了殖民金融城邦与 1980 年经济特区的双重海洋门户——后者的扩张速度超过人类历史上任何城市。制造、金融、电子、物流——全部叠加于一片三角洲。`,
      stats: [["Pop. pair", "≈70M", "人口"], ["TEU/yr", "~65M", "TEU"], ["Combined", "PRD megaregion", "大湾区"]]
    }
  ];

  function renderPairs() {
    const host = document.getElementById("pairGrid");
    if (!host) return;
    host.innerHTML = pairs.map(p => `
      <div class="pair">
        <div class="pair-header">
          <span lang="en">${p.capEn}</span><span lang="zh">${p.capZh}</span>
          <span class="arrow">↔</span>
          <span class="port"><span lang="en">${p.portEn}</span><span lang="zh">${p.portZh}</span></span>
        </div>
        <div class="pair-sub"><span lang="en">${p.regionEn}</span><span lang="zh">${p.regionZh}</span></div>
        <div class="pair-body">
          <span lang="en">${p.bodyEn}</span>
          <span lang="zh">${p.bodyZh}</span>
        </div>
        <div class="pair-stats">
          ${p.stats.map(s => `
            <div><span lang="en">${s[0]}</span><span lang="zh">${s[2]}</span><span>${s[1]}</span></div>
          `).join("")}
        </div>
      </div>
    `).join("");
  }
  renderPairs();

  // ─── Module 03 · River cards ─────────────────────────────────────
  const rivers = [
    {
      kicker: ["Yellow River", "黄河"],
      titleEn: "Imperial spine, now industrial drain",
      titleZh: "昔日帝国脊柱,今为工业脉络",
      bodyEn: `Cradle of inland Chinese civilization for three millennia. Today: heavily silted, partially diverted for industry and agriculture, with the Bohai mouth at Dongying handling petroleum more than grain. The pairing it serves — Jinan ↔ Qingdao — bypasses the river itself, drawing instead on Shandong's peninsular geometry.`,
      bodyZh: `三千年间为中华内陆文明的摇篮。如今:严重淤积,部分被工业与农业分流,东营河口承担的更多是石油而非粮食。它所服务的配对——济南 ↔ 青岛——实际上绕过了河流本身,转而依托山东半岛的几何形态。`,
      stats: [["Length", "5,464 km", "长度"], ["Mouth", "Bohai Bay", "河口"]]
    },
    {
      kicker: ["Yangtze", "长江"],
      titleEn: "World's busiest navigable river",
      titleZh: "世界上最繁忙的可通航河流",
      bodyEn: `From Chongqing through Wuhan, Nanjing, and out at Shanghai, the Yangtze carries more freight than any other river on the planet. It is the inland half of the Shanghai port system: ocean-going ships at the mouth, river barges feeding inland industrial hubs 1,500 km upstream.`,
      bodyZh: `自重庆经武汉、南京至上海入海,长江运量为全球河流之冠。它是上海港体系的内陆一半:江口为远洋船舶,内河驳船向上游一千五百公里的工业枢纽供给。`,
      stats: [["Length", "6,300 km", "长度"], ["Cargo", "#1 globally", "货运量"]]
    },
    {
      kicker: ["Pearl River", "珠江"],
      titleEn: "Three-pronged delta, one megaregion",
      titleZh: "三股入海口,一个大湾区",
      bodyEn: `The Pearl is geographically smaller than the Yangtze but its delta is, by GDP density, perhaps the densest economic geography ever assembled. The triple-mouth structure (West, North, East) anchors Hong Kong, Shenzhen, Guangzhou, Macau, Zhuhai, Dongguan, Foshan in a single integrated industrial-financial mesh.`,
      bodyZh: `珠江在地理上较长江为小,但其三角洲——以 GDP 密度而论——可能是有史以来最密集的经济地理。三股入海口(西、北、东)将香港、深圳、广州、澳门、珠海、东莞、佛山串联为一张统一的产业-金融网。`,
      stats: [["Length", "2,200 km", "长度"], ["Delta GDP/km²", "Highest in CN", "GDP 密度"]]
    },
    {
      kicker: ["Amur · Heilongjiang", "黑龙江"],
      titleEn: "Border river, sparse hinterland",
      titleZh: "边境之河,腹地稀薄"
,
      bodyEn: `The Amur is the structural inverse of the Pearl: a vast watershed shared between Russia and China with thin population on both banks, weak port linkage, and freezing cycles that close navigation for months. The river drains north-east into the Sea of Okhotsk, far from the Pacific arc — the Far East's geographic disadvantage made hydrological.`,
      bodyZh: `黑龙江(阿穆尔河)在结构上恰与珠江相反:中俄共有的广阔流域,两岸人烟稀少,港口联系薄弱,冰封周期使通航中断数月。河流向东北汇入鄂霍次克海,远离太平洋主弧——远东地理劣势的水文版本。`,
      stats: [["Length", "2,824 km", "长度"], ["Frozen", "~5 months/yr", "冰封"]]
    }
  ];
  function renderRivers() {
    const host = document.getElementById("riverCards");
    if (!host) return;
    host.innerHTML = rivers.map(r => `
      <div class="card">
        <div class="kicker">
          <span lang="en">${r.kicker[0]}</span><span lang="zh">${r.kicker[1]}</span>
        </div>
        <h3><span lang="en">${r.titleEn}</span><span lang="zh">${r.titleZh}</span></h3>
        <p><span lang="en">${r.bodyEn}</span><span lang="zh">${r.bodyZh}</span></p>
        <div class="stat-row">
          ${r.stats.map(s => `<div><span lang="en">${s[0]}</span><span lang="zh">${s[2]}</span><span>${s[1]}</span></div>`).join("")}
        </div>
      </div>
    `).join("");
  }
  renderRivers();

  // ─── Module 06 · Russia cards ────────────────────────────────────
  const russiaCards = [
    {
      titleEn: "Distance, not malice",
      titleZh: "距离,而非恶意",
      bodyEn: `Vladivostok is closer to Tokyo, Seoul, and Shanghai than to Moscow. Yet its supply chain runs to Moscow. The Trans-Siberian is the longest commercial rail in the world; even at modern speeds it is structurally slower than a coastal feeder ship. This is a logistics fact, not a political one.`,
      bodyZh: `符拉迪沃斯托克离东京、首尔、上海都比离莫斯科近。然而其供应链通向莫斯科。西伯利亚大铁路是全球最长的商运铁路;即使按现代速度,它在结构上仍慢于沿海支线船。此为物流事实,而非政治问题。`
    },
    {
      titleEn: "Population, not policy",
      titleZh: "人口,而非政策",
      bodyEn: `The Russian Far East holds about 6 million people across a territory the size of India. The three coastal Chinese provinces directly across the border — Liaoning, Jilin, Heilongjiang — hold roughly 100 million. Even with perfect institutions, port-cluster economics cannot run on this density gradient.`,
      bodyZh: `俄罗斯远东在相当于印度面积的领土上仅有约六百万人口。隔江相望的中国三省——辽宁、吉林、黑龙江——人口约一亿。即便制度完美,港口集群经济也无法在如此悬殊的密度梯度上运转。`
    },
    {
      titleEn: "Ice, not ideology",
      titleZh: "冰封,而非意识形态",
      bodyEn: `Vladivostok's harbor is kept partially ice-free by icebreakers; ports further north (Magadan, Petropavlovsk) close for half the year. Compare with the western Pacific arc south of Vladivostok: ice-free year-round. Climate is the silent factor in why the Russian coast does not anchor a megaregion.`,
      bodyZh: `符拉迪沃斯托克港靠破冰船维持部分通航;更北的港口(马加丹、彼得罗巴甫洛夫斯克)每年封冻半年。与符拉迪沃斯托克以南的西太平洋弧相比:全年不冻。气候是俄罗斯沿海未能形成巨型区域的沉默因素。`
    },
    {
      titleEn: "Resources, not assembly",
      titleZh: "资源,而非装配",
      bodyEn: `The Russian Far East exports timber, fish, oil, gas, and coal — and imports finished goods. This is a classical extractive coast. East Asia&apos;s ports are the inverse: import raw materials, export assembled products. The structural difference is the location of the manufacturing hinterland, not the quality of the harbor.`,
      bodyZh: `俄罗斯远东出口木材、渔获、油气与煤炭,进口成品。这是典型的资源输出型海岸。东亚港口与之相反:进口原料,出口装配品。结构性差异在于制造业腹地的位置,而非港口本身的品质。`
    }
  ];
  function renderRussia() {
    const host = document.getElementById("russiaCards");
    if (!host) return;
    host.innerHTML = russiaCards.map(c => `
      <div class="card">
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderRussia();

  // ─── Module 08 · Maritime transition history ─────────────────────
  const histCards = [
    {
      kicker: ["1842 · Treaty Era", "1842 · 通商口岸时代"],
      titleEn: "Coast forced open",
      titleZh: "海岸被迫开放",
      bodyEn: `The Treaty of Nanjing opens five ports — Guangzhou, Xiamen, Fuzhou, Ningbo, Shanghai — to British trade. Over the next sixty years the list grows to dozens. Foreign concessions, customs offices, missionary universities, and modern banks coalesce in coastal cities. The institutional groundwork of every modern Chinese port traces partly here.`,
      bodyZh: `《南京条约》开放五口通商——广州、厦门、福州、宁波、上海。其后六十年间增至数十口。外国租界、海关、教会大学与现代银行在沿海城市汇聚。每座当代中国港口的制度基础,部分可溯及此处。`
    },
    {
      kicker: ["1949 → 1978 · Inversion", "1949 → 1978 · 倒置"],
      titleEn: "Coast turned away",
      titleZh: "海岸被掉头"
,
      bodyEn: `Under the Third Front policy, industry was relocated inland for strategic reasons — Sichuan, Guizhou, Shaanxi. Coastal cities, especially Shanghai, kept producing but their international integration was severed. Hong Kong became the only fully open Chinese-language port; Singapore, Taiwan, and South Korea moved into the gap.`,
      bodyZh: `在三线建设政策下,工业出于战略原因被内迁——四川、贵州、陕西。沿海城市(尤以上海为甚)仍在生产,但其国际化被切断。香港成为唯一完全开放的华语港口;新加坡、台湾、韩国趁势填补。`
    },
    {
      kicker: ["1956 · Container", "1956 · 集装箱"],
      titleEn: "The cost barrier collapses",
      titleZh: "成本壁垒坍塌",
      bodyEn: `Malcolm McLean ships fifty-eight containers from Newark to Houston aboard the Ideal-X. Within twenty years, ocean freight cost per ton falls by an order of magnitude. Once a port is containerized, the unit-economics of coastal industry change permanently — distance becomes nearly free.`,
      bodyZh: `马尔科姆·麦克莱恩用 Ideal-X 号将五十八个集装箱从纽瓦克运至休斯顿。二十年内,远洋货运单吨成本下降一个数量级。一旦港口集装箱化,沿海工业的单位经济便永久改变——距离几近免费。`
    },
    {
      kicker: ["1980 → 2000 · Re-opening", "1980 → 2000 · 再开放"],
      titleEn: "Coast turned outward again",
      titleZh: "海岸再次外向"
,
      bodyEn: `Special Economic Zones at Shenzhen, Zhuhai, Shantou, Xiamen reopen the coast. By 2000, Shanghai, Shenzhen, and Ningbo are climbing global port rankings; by 2010 they hold three of the top five slots. Manufacturing migrates back to the coast it was driven from.`,
      bodyZh: `深圳、珠海、汕头、厦门经济特区重新打开海岸。至 2000 年,上海、深圳、宁波已跻身全球港口排名前列;至 2010 年,它们占据全球前五的三席。制造业回迁至当年被迫离开的海岸。`
    }
  ];
  function renderHistory() {
    const host = document.getElementById("historyCards");
    if (!host) return;
    host.innerHTML = histCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderHistory();

  // ─── Module 09 · Geopolitical layer ──────────────────────────────
  const geoCards = [
    {
      kicker: ["Chokepoint", "咽喉"],
      titleEn: "Malacca",
      titleZh: "马六甲",
      bodyEn: `Eighty percent of China&apos;s crude oil imports pass through the Strait of Malacca. The strait is 2.8 km wide at its narrowest. Any analysis of Pacific port economics that ignores this single 800 km chokepoint is incomplete.`,
      bodyZh: `中国 80% 的原油进口经马六甲海峡。海峡最窄处仅 2.8 公里。任何忽略这一单条 800 公里咽喉的太平洋港口经济分析都是不完整的。`
    },
    {
      kicker: ["Cluster", "集群"],
      titleEn: "Semiconductors · Taiwan + Korea",
      titleZh: "半导体 · 台韩",
      bodyEn: `Roughly 90% of advanced-node logic fabrication occurs within 200 km of three Pacific ports: Kaohsiung, Hsinchu (Taipei), and Busan. The geography is so concentrated that disruption at any one node ripples through global electronics.`,
      bodyZh: `约 90% 的先进制程逻辑芯片制造发生在三座太平洋港口的 200 公里半径内:高雄、新竹(台北)、釜山。地理如此集中,以致任一节点中断都会波及全球电子供应链。`
    },
    {
      kicker: ["Cluster", "集群"],
      titleEn: "Shipbuilding · Korea + Japan + China",
      titleZh: "造船 · 韩日中",
      bodyEn: `Over 95% of the world&apos;s ocean-going commercial vessels are built in three countries, all with Pacific coasts: South Korea, Japan, China. The cluster is inseparable from cheap steel, deep harbors, and a century of accumulated naval-architecture institutions.`,
      bodyZh: `全球远洋商船超过 95% 在三个国家建造,皆为太平洋沿岸国家:韩国、日本、中国。该集群与廉价钢材、深水港湾以及一个世纪积累的船舶设计制度密不可分。`
    },
    {
      kicker: ["Corridor", "走廊"],
      titleEn: "Trans-Pacific container arc",
      titleZh: "跨太平洋集装箱弧"
,
      bodyEn: `The Shanghai → Los Angeles / Long Beach lane is the highest-value single shipping route on Earth. Disruption — whether from labor disputes, congestion, or geopolitical shock — propagates into US retail prices within weeks.`,
      bodyZh: `上海 → 洛杉矶/长滩航线是地球上单一价值最高的航运通道。任何中断——劳资纠纷、拥堵或地缘冲击——都会在数周内传导至美国零售价格。`
    }
  ];
  function renderGeo() {
    const host = document.getElementById("geoCards");
    if (!host) return;
    host.innerHTML = geoCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderGeo();

  // ─── Module 10 · Simulator ───────────────────────────────────────
  const profiles = {
    megaPort:    { en: "Mega container port (Shanghai-type)", zh: "巨型集装箱港(上海型)",   throughput: 90, finance: 80, industry: 75, resilience: 60, climate: 45, equity: 50 },
    bulkPort:    { en: "Bulk-tonnage port (Ningbo-Zhoushan)", zh: "大宗吞吐港(宁波—舟山)", throughput: 95, finance: 60, industry: 85, resilience: 65, climate: 50, equity: 55 },
    finPort:     { en: "Financial city-port (Hong Kong)",      zh: "金融城邦港(香港)",     throughput: 70, finance: 95, industry: 40, resilience: 55, climate: 70, equity: 45 },
    autoPort:    { en: "Automated terminal (Qingdao-type)",    zh: "自动化码头(青岛型)",   throughput: 80, finance: 65, industry: 70, resilience: 75, climate: 80, equity: 35 },
    extractPort: { en: "Resource-export port (Vladivostok)",   zh: "资源出口港(符拉迪沃斯托克)", throughput: 35, finance: 30, industry: 40, resilience: 40, climate: 30, equity: 50 }
  };
  const scenarios = {
    baseline:   { en: "2050 baseline · current trends",   zh: "2050 基准 · 当前趋势延续",      mod: { resilience: 0,  climate: 0,  finance: 0  } },
    climate:    { en: "Climate-stressed coastal world",   zh: "气候压力下的沿海世界",          mod: { resilience: -15, climate: -20, equity: -10 } },
    automated:  { en: "Hyper-automated logistics",        zh: "超级自动化物流",               mod: { throughput: 15, equity: -15, climate: 10 } },
    fragmented: { en: "Trade fragmentation / blocs",      zh: "贸易碎片化 / 阵营化",          mod: { finance: -15, throughput: -10, resilience: -10 } },
    pacificCentury: { en: "Pacific-centered globalization", zh: "以太平洋为中心的全球化", mod: { throughput: 10, finance: 10, industry: 10, climate: -5 } }
  };
  const dimLabels = [
    ["throughput", "Throughput", "吞吐能力"],
    ["finance",    "Financial depth", "金融深度"],
    ["industry",   "Industrial integration", "工业整合"],
    ["resilience", "Resilience", "抗风险"],
    ["climate",    "Climate posture", "气候立场"],
    ["equity",     "Distributional equity", "分配公平"]
  ];

  function fillSimSelects() {
    const profSel = document.getElementById("simProfile");
    const scenSel = document.getElementById("simScenario");
    profSel.innerHTML = Object.keys(profiles).map(k =>
      `<option value="${k}"><span lang="en">${profiles[k].en}</span> · ${profiles[k].zh}</option>`
    ).join("");
    scenSel.innerHTML = Object.keys(scenarios).map(k =>
      `<option value="${k}">${scenarios[k].en} · ${scenarios[k].zh}</option>`
    ).join("");
  }
  fillSimSelects();

  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }

  function runSim() {
    const profKey = document.getElementById("simProfile").value;
    const scenKey = document.getElementById("simScenario").value;
    const auto = +document.getElementById("simAuto").value;
    const green = +document.getElementById("simGreen").value;
    const p = profiles[profKey];
    const s = scenarios[scenKey];

    const scores = {};
    dimLabels.forEach(d => {
      let v = p[d[0]];
      if (s.mod[d[0]] !== undefined) v += s.mod[d[0]];
      if (d[0] === "throughput") v += (auto - 50) * 0.2;
      if (d[0] === "climate")    v += (green - 50) * 0.4;
      if (d[0] === "equity")     v -= (auto - 50) * 0.15;
      if (d[0] === "resilience") v += (green - 50) * 0.10;
      scores[d[0]] = clamp(v);
    });

    const bars = dimLabels.map(d => `
      <div class="bar">
        <span><span lang="en">${d[1]}</span><span lang="zh">${d[2]}</span></span>
        <span class="meter"><i style="width:${scores[d[0]]}%"></i></span>
        <span class="v">${scores[d[0]]}</span>
      </div>
    `).join("");
    document.getElementById("simBars").innerHTML = bars;

    const en = `Profile <strong>${p.en}</strong> under <strong>${s.en}</strong>. Throughput ${scores.throughput}, finance ${scores.finance}, industry ${scores.industry}, resilience ${scores.resilience}, climate ${scores.climate}, equity ${scores.equity}. The trade-off you see between automation and equity is structural, not a bug — automation lifts throughput while compressing dockworker employment.`;
    const zh = `档案 <strong>${p.zh}</strong> 在 <strong>${s.zh}</strong> 情景下。吞吐 ${scores.throughput},金融 ${scores.finance},工业 ${scores.industry},抗风险 ${scores.resilience},气候 ${scores.climate},公平 ${scores.equity}。自动化与公平之间的反向关系是结构性的——自动化提升吞吐,同时压缩码头工人就业。`;
    document.getElementById("simReadout").innerHTML = `<span lang="en">${en}</span><span lang="zh">${zh}</span>`;
  }
  ["simProfile", "simScenario", "simAuto", "simGreen"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", runSim);
    el.addEventListener("change", runSim);
  });
  runSim();

  // ─── AI Strategist ───────────────────────────────────────────────
  const aiCanned = [
    {
      qEn: "Why are political capitals usually inland?",
      qZh: "为何政治首府通常位于内陆?",
      aEn: `<p><em>Strategist · structural answer</em></p>
        <p>An inland capital is <strong>defensible</strong>: harder to attack from sea, easier to control rural tax base, less exposed to foreign concessions or rebellions originating in port communities.</p>
        <p>A port is <strong>cosmopolitan</strong>: it concentrates merchants, foreign goods, foreign ideas. That makes it economically essential and politically risky for traditional states. The pairing — inland legitimacy plus coastal access — solves both problems by separating the functions geographically.</p>
        <p>This is why Beijing-Tianjin works the same way as Edo-Yokohama did, or Madrid-Barcelona, or Cairo-Alexandria. The pattern is older than industrial capitalism.</p>`,
      aZh: `<p><em>战略分析师 · 结构性答复</em></p>
        <p>内陆首府便于<strong>防守</strong>:海上攻击难度大,易于控制农业税基,较少暴露于外国租界或源自港口社群的暴动。</p>
        <p>港口具有<strong>国际化</strong>属性:商人、外货、外思在此汇聚。这使港口在经济上不可或缺,但对传统国家而言在政治上具有风险。"配对"——内陆合法性 + 沿海通道——通过地理分割同时解决两个问题。</p>
        <p>这正是北京-天津与江户-横滨、马德里-巴塞罗那、开罗-亚历山大同构的原因。该模式早于工业资本主义。</p>`
    },
    {
      qEn: "Why does the Russian Far East not have a megaregion?",
      qZh: "俄罗斯远东为何没有形成巨型区域?",
      aEn: `<p><em>Strategist · geography first, politics second</em></p>
        <p>Three structural reasons, in order of weight:</p>
        <p><strong>1. Population density.</strong> About 1 person per km² in the Far East versus 600+ along coastal China. Port-cluster economics requires labor density that simply isn&apos;t there.</p>
        <p><strong>2. Distance to demand.</strong> The nearest large consumption markets are in northeast China and Japan — politically sensitive partners. The captive Russian market is 9,000 km away.</p>
        <p><strong>3. Climate.</strong> Vladivostok is ice-restricted; ports further north close in winter. Coastal industry needs year-round throughput.</p>
        <p>None of this is permanent — but none of it can be policy-fixed in a decade.</p>`,
      aZh: `<p><em>战略分析师 · 先地理后政治</em></p>
        <p>三个结构性原因,按权重排序:</p>
        <p><strong>1. 人口密度。</strong>远东约每平方公里 1 人,中国沿海则在 600 以上。港口集群经济所需的劳动密度根本不存在。</p>
        <p><strong>2. 至需求侧距离。</strong>最近的大型消费市场位于中国东北与日本——政治敏感伙伴。俄罗斯本国市场远在九千公里之外。</p>
        <p><strong>3. 气候。</strong>符拉迪沃斯托克受冰期限制;更北的港口冬季封冻。沿海工业需要全年吞吐。</p>
        <p>这些都非永恒——但也都不是政策能在十年内改变的。</p>`
    },
    {
      qEn: "Will the Pacific become the central economic zone of the 21st century?",
      qZh: "太平洋会成为 21 世纪的经济中心吗?",
      aEn: `<p><em>Strategist · qualified yes</em></p>
        <p>The western Pacific already accounts for roughly a third of global GDP and over a third of container traffic. Population, industrial capacity, and capital are all stacked here.</p>
        <p>But "central" is comparative. Three things could shift the balance: <strong>(a)</strong> a sustained East Asian demographic decline reducing consumption, <strong>(b)</strong> trade fragmentation that re-routes flows toward regional blocs, and <strong>(c)</strong> climate stress that hits delta cities harder than expected.</p>
        <p>The most likely outcome over 25 years: not a single center but a tri-polar maritime economy — Western Pacific, North Atlantic, and an Indo-Arabian arc — with the Pacific the largest of the three.</p>`,
      aZh: `<p><em>战略分析师 · 有条件的"是"</em></p>
        <p>西太平洋已占全球 GDP 约三分之一、集装箱吞吐三分之一以上。人口、工业产能与资本皆在此叠加。</p>
        <p>但"中心"是相对的。三件事可能改变平衡:<strong>(a)</strong> 东亚人口长期下行压低消费;<strong>(b)</strong> 贸易碎片化将流量重新路由至区域阵营;<strong>(c)</strong> 气候压力对三角洲城市的冲击超出预期。</p>
        <p>未来 25 年最可能的结果:并非单一中心,而是三极海洋经济——西太平洋、北大西洋、印度-阿拉伯弧——而太平洋是其中最大者。</p>`
    },
    {
      qEn: "How does container shipping change everything?",
      qZh: "集装箱运输如何改变了一切?",
      aEn: `<p><em>Strategist · cost barrier collapse</em></p>
        <p>The container removes loading and unloading as cost factors. Once goods sit in a 20-foot box from Shenzhen warehouse to Long Beach truck, the marginal cost of crossing an ocean approaches the marginal cost of crossing a mountain pass on a railway.</p>
        <p>This rewrites where industry locates. Pre-1956: factories near markets, because shipping was expensive. Post-1990: factories near labor and ports, because shipping is nearly free. The entire coastal-industrial geography of east Asia is downstream of this single technical change.</p>
        <p>It also rewrites where finance locates. Container traffic is denominated in dollars, insured in London, financed in Hong Kong, settled through Singapore. The institutional stack reorganizes around the ports that handle the boxes.</p>`,
      aZh: `<p><em>战略分析师 · 成本壁垒坍塌</em></p>
        <p>集装箱将装卸作为成本因素清除掉了。一旦货物自深圳仓库装入 20 英尺箱体直至长滩卡车,跨越大洋的边际成本便接近铁路翻山的边际成本。</p>
        <p>这重写了产业的选址。1956 年前:工厂靠近市场,因为运输昂贵。1990 年后:工厂靠近劳动力与港口,因为运输几乎免费。整个东亚沿海工业地理皆下游于此一项技术变革。</p>
        <p>它也重写了金融的选址。集装箱流量以美元计价、于伦敦投保、于香港融资、经新加坡清算。制度堆栈围绕处理箱体的港口重新组织。</p>`
    },
    {
      qEn: "What kills a great port?",
      qZh: "什么会摧毁一座伟大的港口?",
      aEn: `<p><em>Strategist · five failure modes</em></p>
        <p><strong>Silting.</strong> Rivers deposit faster than dredging can clear. Old ports become river towns within a century if depth is not maintained — see Quanzhou, Yangzhou.</p>
        <p><strong>Vessel scale.</strong> Ports built for 5,000-TEU ships cannot handle 24,000-TEU ships. If channel depth and crane reach do not keep up, traffic migrates to a deeper harbor 100 km away.</p>
        <p><strong>Hinterland decay.</strong> A port without a productive interior becomes a transhipment hub at best — see Aden, parts of West Africa.</p>
        <p><strong>Political severance.</strong> When a port is cut off from its natural hinterland by border (Trieste, Hong Kong&apos;s 1949 isolation), volumes collapse fast.</p>
        <p><strong>Climate.</strong> Sea-level rise and storm intensification can render delta ports uneconomic to defend within decades.</p>`,
      aZh: `<p><em>战略分析师 · 五种失败模式</em></p>
        <p><strong>淤积。</strong>河流沉积快于疏浚。若不维持水深,老港在百年内即沦为河滨小镇——参泉州、扬州。</p>
        <p><strong>船舶规模。</strong>为 5,000 TEU 船舶设计的港口无法应对 24,000 TEU 船舶。航道水深与起重机臂展若跟不上,流量将迁至 100 公里外更深的港湾。</p>
        <p><strong>腹地衰退。</strong>无生产腹地的港口至多沦为转运枢纽——参亚丁、西非部分港口。</p>
        <p><strong>政治切割。</strong>当港口被边境与其自然腹地切断(的里雅斯特、1949 年的香港),吞吐量迅速崩溃。</p>
        <p><strong>气候。</strong>海平面上升与风暴强化,可能在数十年内使三角洲港口的防御变得不经济。</p>`
    }
  ];

  function renderPrompts() {
    const host = document.getElementById("aiPrompts");
    if (!host) return;
    host.innerHTML = aiCanned.map((c, i) => `
      <button class="ai-prompt" data-idx="${i}">
        <span lang="en">${c.qEn}</span><span lang="zh">${c.qZh}</span>
      </button>
    `).join("");
    host.querySelectorAll(".ai-prompt").forEach(b => {
      b.addEventListener("click", () => {
        const idx = +b.dataset.idx;
        const c = aiCanned[idx];
        document.getElementById("aiOutput").innerHTML =
          `<span lang="en">${c.aEn}</span><span lang="zh">${c.aZh}</span>`;
      });
    });
  }
  renderPrompts();

  // Heuristic free-text fallback
  function freeTextAnswer(qRaw) {
    const q = qRaw.toLowerCase();
    const lang = root.getAttribute("data-lang") || "en";

    const matches = [];
    aiCanned.forEach(c => {
      const en = c.qEn.toLowerCase();
      const zh = c.qZh;
      let score = 0;
      en.split(/\s+/).forEach(w => { if (w.length > 3 && q.includes(w)) score++; });
      [...zh].forEach(ch => { if (q.includes(ch)) score++; });
      if (score) matches.push({ c, score });
    });
    matches.sort((a, b) => b.score - a.score);

    if (matches.length && matches[0].score >= 2) {
      return lang === "zh" ? matches[0].c.aZh : matches[0].c.aEn;
    }

    const topics = [
      { kw: ["shanghai", "上海"], en: `Shanghai sits at the Yangtze mouth and handles ~49M TEU/yr — the largest container port on Earth. Its scale is downstream of three things: (1) the Yangtze hinterland, the densest manufacturing geography ever built; (2) deep-water dredging and Yangshan offshore island; (3) a financial-institutional stack rebuilt after 1990.`, zh: `上海位于长江口,年吞吐约 4900 万 TEU——全球最大集装箱港。其规模下游于三点:(1) 长江腹地——有史以来最密集的制造地理;(2) 深水疏浚与洋山外岛;(3) 1990 年后重建的金融-制度堆栈。` },
      { kw: ["hong kong", "香港"], en: `Hong Kong&apos;s strange role: a colonial-era city-state that became one node of the Pearl River Delta megaregion, doing finance and legal arbitration while Shenzhen across the boundary does manufacturing. Its container port is no longer top-five globally but its financial depth still anchors the delta.`, zh: `香港的特殊角色:一座殖民时代的城邦,如今是珠三角大湾区的一个节点,承担金融与法律仲裁,而对岸的深圳承担制造。其集装箱港已不再位居全球前五,但其金融深度仍是三角洲的锚。` },
      { kw: ["climate", "气候", "sea level", "海平面"], en: `Climate is the silent variable in Pacific port economics. Most western Pacific port-cities are delta cities, with much of their footprint within 5 m of sea level. The simulator models climate as a posture variable — green-shipping share and coastal protection — but the underlying exposure is structural and shared across the entire arc.`, zh: `气候是太平洋港口经济的隐性变量。多数西太平洋港城为三角洲城市,大量地表海拔在 5 米以内。模拟器将气候建模为立场变量——绿色航运份额与海岸防护——但其底层暴露是结构性的,贯穿整条沿海弧。` },
      { kw: ["semiconductor", "chip", "半导体", "芯片"], en: `Semiconductor fabrication is hyper-clustered: ~90% of advanced-node logic happens within 200 km of three Pacific ports — Kaohsiung, Hsinchu, Busan. The geography is so tight that the maritime layer matters: any disruption to those ports ripples globally within weeks.`, zh: `半导体制造高度集群化:约 90% 的先进制程逻辑芯片发生在三座太平洋港口的 200 公里半径内——高雄、新竹、釜山。地理之紧密使海运层次至关重要:这些港口的任何中断都会在数周内波及全球。` }
    ];
    for (const t of topics) {
      if (t.kw.some(k => q.includes(k.toLowerCase()))) {
        return lang === "zh" ? `<p><em>战略分析师 · 主题答复</em></p><p>${t.zh}</p>` : `<p><em>Strategist · topic answer</em></p><p>${t.en}</p>`;
      }
    }

    return lang === "zh"
      ? `<p><em>战略分析师 · 一般答复</em></p>
         <p>这一问题没有直接对应的预设回答。我可以从地理、人口、基础设施三个维度来推理,但不会做带情绪色彩的论断。</p>
         <p>试着将问题落在具体的港口、河流系统或时段上,我能给出更结构化的回答。例如:为何上海超过香港?气候压力对珠三角意味着什么?</p>`
      : `<p><em>Strategist · general answer</em></p>
         <p>I do not have a directly matching canned answer for that. I will reason from geography, demography, and infrastructure — but I will not produce a flag-waving claim.</p>
         <p>Try grounding the question in a specific port, river system, or period — I can give a more structured answer that way. For example: why did Shanghai overtake Hong Kong? What does climate stress mean for the Pearl Delta?</p>`;
  }

  document.getElementById("aiSend").addEventListener("click", () => {
    const v = document.getElementById("aiInput").value.trim();
    if (!v) return;
    document.getElementById("aiOutput").innerHTML = freeTextAnswer(v);
  });
  document.getElementById("aiInput").addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("aiSend").click();
  });

})();
