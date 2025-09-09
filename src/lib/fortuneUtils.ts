/**
 * 五行八卦命理推算工具
 * 基于传统命理学说，根据姓名和生日计算五行属性和八卦命盘
 */

export interface FortuneResult {
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  gender: 'male' | 'female';
  eightCharacters: string; // 生辰八字
  dayMaster: {
    stem: string;
    strength: 'strong' | 'weak' | 'balanced';
    description: string;
  };
  tenGods: {
    zhengGuan?: number;
    qiSha?: number;
    zhengYin?: number;
    pianYin?: number;
    zhengCai?: number;
    pianCai?: number;
    shiShen?: number;
    shangGuan?: number;
    biJian?: number;
    jieCai?: number;
    analysis: string;
  };
  deities: {
    name: string;
    effect: string;
  }[];
  fiveElements: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
  };
  bagua: {
    trigram: string;
    meaning: string;
    characteristics: string[];
  };
  analysis: string;
  luckyElements: string[];
  unluckyElements: string[];
  personalityTraits: string[]; // 性格特征
  careerAdvice: string; // 职业建议
  healthTips: string; // 健康提示
  familyRelationships: string; // 六亲关系
}

/**
 * 计算命理结果
 * @param name 姓名
 * @param birthDate 生日 (YYYY-MM-DD)
 * @param gender 性别
 * @returns 命理分析结果
 */
export function calculateFortune(
  name: string, 
  birthDate: string, 
  birthTime: string,
  birthLocation: string,
  gender: 'male' | 'female'
): FortuneResult {
  const date = new Date(birthDate);
  
  // 计算生辰八字
  const eightCharacters = calculateEightCharacters(date, birthTime);
  
  // 基于生辰八字计算五行
  const fiveElements = calculateFiveElements(eightCharacters);
  
  // 计算八卦命盘
  const bagua = calculateBagua(eightCharacters, gender);
  
  // 分析命理结果
  const { analysis, luckyElements, unluckyElements } = analyzeFortune(fiveElements);
  
  // 分析日主强弱
  const dayMaster = analyzeDayMasterStrength(eightCharacters);
  
  // 分析十神格局
  const tenGods = analyzeTenGods(eightCharacters, dayMaster.stem);
  
  // 分析神煞
  const deities = analyzeDeities(eightCharacters);
  
  // 分析性格特征
  const personalityTraits = analyzePersonality(fiveElements, bagua, tenGods);
  
  // 生成职业建议
  const careerAdvice = generateCareerAdvice(fiveElements, bagua, tenGods);
  
  // 生成健康提示
  const healthTips = generateHealthTips(fiveElements);
  
  // 分析六亲关系
  const familyRelationships = analyzeFamilyRelationships(tenGods, gender);
  
  return {
    name,
    birthDate,
    birthTime,
    birthLocation,
    gender,
    eightCharacters,
    dayMaster,
    tenGods,
    deities,
    fiveElements,
    bagua,
    analysis,
    luckyElements,
    unluckyElements,
    personalityTraits,
    careerAdvice,
    healthTips,
    familyRelationships
  };
}

/**
 * 计算生辰八字
 */
function calculateEightCharacters(birthDate: Date, birthTime: string): string {
  // 天干地支数据
  const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  
  // 简化的生辰八字计算 (实际算法更为复杂)
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();
  const hour = parseInt(birthTime) || 0;
  
  // 基于年份计算年柱
  const yearStemIndex = (year - 4) % 10;
  const yearBranchIndex = (year - 4) % 12;
  
  // 基于月份计算月柱
  const monthStemIndex = (yearStemIndex * 2 + month) % 10;
  const monthBranchIndex = (month + 2) % 12;
  
  // 基于日期计算日柱 (简化版)
  const dayStemIndex = (year + Math.floor(year/4) + day + (month === 1 || month === 2 ? 6 : 0)) % 10;
  const dayBranchIndex = (year + Math.floor(year/4) + day + (month === 1 || month === 2 ? 6 : 0)) % 12;
  
  // 基于时辰计算时柱
  const hourBranchIndex = Math.floor(hour / 2);
  const hourStemIndex = (dayStemIndex * 2 + hourBranchIndex + 1) % 10;
  
  return `${heavenlyStems[yearStemIndex]}${earthlyBranches[yearBranchIndex]} ` +
         `${heavenlyStems[monthStemIndex]}${earthlyBranches[monthBranchIndex]} ` +
         `${heavenlyStems[dayStemIndex]}${earthlyBranches[dayBranchIndex]} ` +
         `${heavenlyStems[hourStemIndex]}${earthlyBranches[hourBranchIndex]}`;
}

/**
 * 计算五行属性
 */
function calculateFiveElements(eightCharacters: string): FortuneResult['fiveElements'] {
  // 天干地支对应的五行
  const stemElements = {
    '甲': 'wood', '乙': 'wood', '丙': 'fire', '丁': 'fire', '戊': 'earth',
    '己': 'earth', '庚': 'metal', '辛': 'metal', '壬': 'water', '癸': 'water'
  };
  
  const branchElements = {
    '子': 'water', '丑': 'earth', '寅': 'wood', '卯': 'wood', '辰': 'earth',
    '巳': 'fire', '午': 'fire', '未': 'earth', '申': 'metal', '酉': 'metal',
    '戌': 'earth', '亥': 'water'
  };
  
  // 提取八字中的所有天干地支
  const characters = eightCharacters.replace(/\s/g, '');
  const elementsCount = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  
  // 计算每个天干地支的五行属性
  for (let i = 0; i < characters.length; i++) {
    const char = characters[i];
    if (stemElements[char as keyof typeof stemElements]) {
      const element = stemElements[char as keyof typeof stemElements];
      elementsCount[element as keyof typeof elementsCount]++;
    }
    if (branchElements[char as keyof typeof branchElements]) {
      const element = branchElements[char as keyof typeof branchElements];
      elementsCount[element as keyof typeof elementsCount]++;
    }
  }
  
  // 归一化到百分比
  const total = Object.values(elementsCount).reduce((sum, count) => sum + count, 0);
  const fiveElements = {
    wood: Math.round((elementsCount.wood / total) * 100),
    fire: Math.round((elementsCount.fire / total) * 100),
    earth: Math.round((elementsCount.earth / total) * 100),
    metal: Math.round((elementsCount.metal / total) * 100),
    water: Math.round((elementsCount.water / total) * 100)
  };
  
  // 确保总和为100
  const sum = fiveElements.wood + fiveElements.fire + fiveElements.earth + fiveElements.metal + fiveElements.water;
  if (sum !== 100) {
    const diff = 100 - sum;
    fiveElements.water += diff; // 调整水元素使总和为100
  }
  
  return fiveElements;
}

/**
 * 计算八卦命盘
 */
function calculateBagua(eightCharacters: string, gender: 'male' | 'female'): FortuneResult['bagua'] {
  // 八卦信息
  const trigrams = [
    { name: '乾', meaning: '刚健中正', characteristics: ['领导力强', '果断', '有创造力', '目标明确'] },
    { name: '坤', meaning: '柔顺包容', characteristics: ['温和', '有耐心', '包容性强', '善于合作'] },
    { name: '震', meaning: '雷动惊醒', characteristics: ['行动力强', '反应快', '善于应变', '充满活力'] },
    { name: '巽', meaning: '随风而顺', characteristics: ['灵活', '善解人意', '适应性强', '有外交手腕'] },
    { name: '坎', meaning: '险陷通达', characteristics: ['意志坚定', '洞察力强', '不畏艰难', '深藏不露'] },
    { name: '离', meaning: '光明附着', characteristics: ['热情', '开朗', '有魅力', '创造力丰富'] },
    { name: '艮', meaning: '山止稳重', characteristics: ['稳重', '谨慎', '有耐心', '坚守原则'] },
    { name: '兑', meaning: '泽悦和柔', characteristics: ['乐观', '善交际', '有说服力', '懂得享受'] }
  ];
  
  // 基于生辰八字计算八卦 (简化版)
  let trigramIndex = 0;
  for (let i = 0; i < eightCharacters.length; i++) {
    trigramIndex += eightCharacters.charCodeAt(i);
  }
  trigramIndex = trigramIndex % 8;
  
  return {
    trigram: trigrams[trigramIndex].name,
    meaning: trigrams[trigramIndex].meaning,
    characteristics: trigrams[trigramIndex].characteristics
  };
}

/**
 * 分析日主强弱
 */
function analyzeDayMasterStrength(eightCharacters: string): FortuneResult['dayMaster'] {
  // 提取日主（八字中的第五个字）
  const dayStem = eightCharacters.replace(/\s/g, '')[4];
  
  // 天干强弱表
  const stemStrength = {
    '甲': 70, '乙': 60, '丙': 75, '丁': 65, '戊': 80,
    '己': 70, '庚': 75, '辛': 65, '壬': 70, '癸': 60
  };
  
  // 简化计算日主强弱
  let strengthScore = stemStrength[dayStem as keyof typeof stemStrength] || 70;
  
  // 根据其他干支对日主的影响调整分数
  const otherStems = eightCharacters.replace(/\s/g, '').split('').filter((_, i) => i !== 4);
  for (const stem of otherStems) {
    // 简单模拟生助和克泄关系
    const stemType = getStemType(stem);
    const dayStemType = getStemType(dayStem);
    
    if (isGenerating(stemType, dayStemType)) {
      strengthScore += 5; // 生助日主，增加强度
    } else if (isOvercoming(stemType, dayStemType)) {
      strengthScore -= 5; // 克泄日主，减少强度
    }
  }
  
  let strength: 'strong' | 'weak' | 'balanced' = 'balanced';
  if (strengthScore > 80) strength = 'strong';
  else if (strengthScore < 60) strength = 'weak';
  
  const descriptions = {
    strong: '您的日主强旺，性格独立，自主能力强，能够承担重任，但有时可能显得固执。',
    weak: '您的日主偏弱，性格温和，善于合作，能得到他人帮助，但有时可能缺乏主见。',
    balanced: '您的日主中和平衡，性格稳重，处事得体，能够灵活应对各种情况。'
  };
  
  return {
    stem: dayStem,
    strength,
    description: descriptions[strength]
  };
}

/**
 * 获取天干五行属性
 */
function getStemType(stem: string): string {
  const stemElements = {
    '甲': 'wood', '乙': 'wood', '丙': 'fire', '丁': 'fire', '戊': 'earth',
    '己': 'earth', '庚': 'metal', '辛': 'metal', '壬': 'water', '癸': 'water'
  };
  return stemElements[stem as keyof typeof stemElements] || 'wood';
}

/**
 * 判断五行生克关系 - 生
 */
function isGenerating(fromType: string, toType: string): boolean {
  const generatingMap = {
    'wood': 'fire',
    'fire': 'earth',
    'earth': 'metal',
    'metal': 'water',
    'water': 'wood'
  };
  return generatingMap[fromType as keyof typeof generatingMap] === toType;
}

/**
 * 判断五行生克关系 - 克
 */
function isOvercoming(fromType: string, toType: string): boolean {
  const overcomingMap = {
    'wood': 'earth',
    'earth': 'water',
    'water': 'fire',
    'fire': 'metal',
    'metal': 'wood'
  };
  return overcomingMap[fromType as keyof typeof overcomingMap] === toType;
}

/**
 * 分析十神格局
 */
function analyzeTenGods(eightCharacters: string, dayStem: string): FortuneResult['tenGods'] {
  // 提取所有天干
  const stems = eightCharacters.replace(/\s/g, '').split('');
  
  // 确定日主天干
  const dayMasterStem = dayStem;
  
  // 天干顺序
  const heavenlyStemsOrder = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const dayStemIndex = heavenlyStemsOrder.indexOf(dayMasterStem);
  
  if (dayStemIndex === -1) {
    return { analysis: '无法分析十神格局' };
  }
  
  // 初始化十神计数
  const tenGodsCount: Record<string, number> = {
    zhengGuan: 0,
    qiSha: 0,
    zhengYin: 0,
    pianYin: 0,
    zhengCai: 0,
    pianCai: 0,
    shiShen: 0,
    shangGuan: 0,
    biJian: 0,
    jieCai: 0
  };
  
  // 分析其他天干与日主的关系，确定十神
  for (let i = 0; i < stems.length; i++) {
    if (i === 4) continue; // 跳过日主本身
    
    const stem = stems[i];
    const stemIndex = heavenlyStemsOrder.indexOf(stem);
    if (stemIndex === -1) continue;
    
    const difference = (stemIndex - dayStemIndex + 10) % 10;
    
    // 根据天干差值确定十神
    switch (difference) {
      case 0: tenGodsCount.biJian++; break; // 比肩
      case 1: tenGodsCount.jieCai++; break; // 劫财
      case 2: tenGodsCount.shiShen++; break; // 食神
      case 3: tenGodsCount.shangGuan++; break; // 伤官
      case 4: tenGodsCount.zhengCai++; break; // 正财
      case 5: tenGodsCount.pianCai++; break; // 偏财
      case 6: tenGodsCount.zhengGuan++; break; // 正官
      case 7: tenGodsCount.qiSha++; break; // 七杀
      case 8: tenGodsCount.zhengYin++; break; // 正印
      case 9: tenGodsCount.pianYin++; break; // 偏印
    }
  }
  
  // 生成十神格局分析
  let analysis = '您的命局中';
  const significantGods: string[] = [];
  
  for (const [god, count] of Object.entries(tenGodsCount)) {
    if (count > 0) {
      const godNames = {
        zhengGuan: '正官',
        qiSha: '七杀',
        zhengYin: '正印',
        pianYin: '偏印',
        zhengCai: '正财',
        pianCai: '偏财',
        shiShen: '食神',
        shangGuan: '伤官',
        biJian: '比肩',
        jieCai: '劫财'
      };
      significantGods.push(`${godNames[god as keyof typeof godNames]}(${count})`);
    }
  }
  
  if (significantGods.length > 0) {
    analysis += `出现了${significantGods.join('、')}等十神。`;
  } else {
    analysis += '十神格局不明显。';
  }
  
  // 添加十神格局解读
  const dominantGod = Object.entries(tenGodsCount).sort((a, b) => (b[1] - a[1]))[0][0];
  const godInterpretations = {
    zhengGuan: '正官旺相，您具有良好的组织能力和领导才能，适合从事管理工作或公职。',
    qiSha: '七杀透出，您具有决断力和进取心，能够克服困难，但需注意控制脾气。',
    zhengYin: '正印为用，您心地善良，喜欢学习，能得到贵人相助，适合从事教育、文化行业。',
    pianYin: '偏印旺相，您思维独特，富有创造力，但有时可能显得孤僻或多疑。',
    zhengCai: '正财得令，您理财能力强，能够通过正当途径获得财富，适合从事稳定的职业。',
    pianCai: '偏财透出，您有意外之财的机会，善于把握投机机会，但需注意理财风险。',
    shiShen: '食神为喜，您性格温和，才华横溢，适合从事艺术、创意或技术工作。',
    shangGuan: '伤官旺相，您聪明伶俐，口才出众，具有反叛精神，适合从事自由职业或创作工作。',
    biJian: '比肩成群，您性格独立自主，朋友众多，但需注意合作中的竞争关系。',
    jieCai: '劫财透出，您具有行动力和冒险精神，但需注意财务上的损耗和人际关系中的是非。'
  };
  
  analysis += godInterpretations[dominantGod as keyof typeof godInterpretations] || '';
  
  return {
    ...tenGodsCount as any,
    analysis
  };
}

/**
 * 分析神煞
 */
function analyzeDeities(eightCharacters: string): FortuneResult['deities'] {
  const deities: FortuneResult['deities'] = [];
  const stems = eightCharacters.replace(/\s/g, '');
  
  // 简单模拟神煞分析
  const randomDeities = [
    { name: '天乙贵人', effect: '命中有贵人相助，遇到困难时能得到他人帮助' },
    { name: '文昌贵人', effect: '利于学习和考试，具有良好的文才和思维能力' },
    { name: '桃花', effect: '人缘好，异性缘佳，感情生活丰富' },
    { name: '华盖', effect: '具有艺术天赋和独特见解，喜欢清静独处' },
    { name: '驿马', effect: '一生多变动，适合外出发展或从事流动性工作' },
    { name: '羊刃', effect: '性格刚强，具有爆发力，但需注意控制情绪' }
  ];
  
  // 随机选择2-3个神煞（实际应根据八字精确计算）
  const shuffled = [...randomDeities].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.floor(Math.random() * 2) + 2);
}

/**
 * 分析性格特征
 */
function analyzePersonality(
  fiveElements: FortuneResult['fiveElements'], 
  bagua: FortuneResult['bagua'],
  tenGods: FortuneResult['tenGods']
): string[] {
  const traits: string[] = [...bagua.characteristics];
  
  // 基于五行强弱添加性格特征
  const elementsArray = [
    { name: 'wood', value: fiveElements.wood, trait: '创造力强、有韧性' },
    { name: 'fire', value: fiveElements.fire, trait: '热情洋溢、行动力强' },
    { name: 'earth', value: fiveElements.earth, trait: '稳重踏实、有耐心' },
    { name: 'metal', value: fiveElements.metal, trait: '意志坚定、有决断力' },
    { name: 'water', value: fiveElements.water, trait: '聪明智慧、洞察力强' }
  ];
  
  // 添加最强的两个五行特征
  elementsArray.sort((a, b) => b.value - a.value);
  traits.push(...elementsArray.slice(0, 2).map(el => el.trait));
  
  // 基于十神添加性格特征
  if (tenGods.zhengGuan && tenGods.zhengGuan > 0) {
    traits.push('责任感强、正直自律');
  }
  if (tenGods.qiSha && tenGods.qiSha > 0) {
    traits.push('勇敢果断、富有魄力');
  }
  if (tenGods.zhengYin && tenGods.zhengYin > 0) {
    traits.push('仁慈宽厚、乐于助人');
  }
  if (tenGods.shiShen && tenGods.shiShen > 0) {
    traits.push('温和乐观、才华横溢');
  }
  if (tenGods.zhengCai && tenGods.zhengCai > 0) {
    traits.push('务实能干、善于理财');
  }
  
  return [...new Set(traits)]; // 去重
}

/**
 * 生成职业建议
 */
function generateCareerAdvice(
  fiveElements: FortuneResult['fiveElements'], 
  bagua: FortuneResult['bagua'],
  tenGods: FortuneResult['tenGods']
): string {
  const elementsArray = [
    { name:'wood', value: fiveElements.wood, careers: '创意、教育、农业、林业相关工作' },
    { name:'fire', value: fiveElements.fire, careers: '能源、电力、娱乐、公关、销售相关工作' },
    { name:'earth', value: fiveElements.earth, careers: '建筑、房地产、管理、行政相关工作' },
    { name:'metal', value: fiveElements.metal, careers: '金融、法律、工程、技术相关工作' },
    { name:'water', value: fiveElements.water, careers: '旅游、运输、物流、贸易、科研相关工作' }
  ];
  
  // 找出最强的五行
  elementsArray.sort((a, b) => b.value - a.value);
  const strongestElement = elementsArray[0];
  
  // 根据十神格局提供更精准的职业建议
  let tenGodsAdvice = '';
  if (tenGods.zhengGuan && tenGods.zhengGuan > 0) {
    tenGodsAdvice = '您命带正官，适合从事管理、行政或公职类工作。';
  } else if (tenGods.qiSha && tenGods.qiSha > 0) {
    tenGodsAdvice = '您命带七杀，适合从事具有挑战性的工作，如军警、竞技或开创性行业。';
  } else if (tenGods.zhengYin && tenGods.zhengYin > 0) {
    tenGodsAdvice = '您命带正印，适合从事教育、文化、医疗或宗教相关工作。';
  } else if (tenGods.zhengCai && tenGods.zhengCai > 0) {
    tenGodsAdvice = '您命带正财，适合从事金融、会计或实业经营等稳定求财的行业。';
  } else if (tenGods.shiShen && tenGods.shiShen > 0) {
    tenGodsAdvice = '您命带食神，适合从事艺术、餐饮、娱乐或创意类工作。';
  }
  
  // 根据八卦和最强五行生成职业建议
  let baguaAdvice = '';
  
  switch(bagua.trigram) {
    case '乾':
      baguaAdvice = `您具有领导才能，适合从事管理岗位或自主创业。`;
      break;
    case '坤':
      baguaAdvice = `您具有包容和合作精神，适合从事人力资源、客服或团队协作类工作。`;
      break;
    case '震':
      baguaAdvice = `您行动力强，适合从事需要快速反应和应变能力的工作。`;
      break;
    case '巽':
      baguaAdvice = `您善于沟通协调，适合从事外交、公关或顾问类工作。`;
      break;
    case '坎':
      baguaAdvice = `您不畏艰难，适合从事具有挑战性的研究或探险类工作。`;
      break;
    case '离':
      baguaAdvice = `您充满热情和创造力，适合从事艺术、设计或娱乐行业。`;
      break;
    case '艮':
      baguaAdvice = `您稳重可靠，适合从事需要耐心和细致的技术或科研工作。`;
      break;
    case '兑':
      baguaAdvice = `您善于言辞，适合从事销售、教育或传媒类工作。`;
      break;
  }
  
  return `${tenGodsAdvice} ${baguaAdvice}根据您的五行特质，${strongestElement.careers}会更适合您的发展。`;
}

/**
 * 分析六亲关系
 */
function analyzeFamilyRelationships(tenGods: FortuneResult['tenGods'], gender: 'male' | 'female'): string {
  let analysis = '';
  
  // 分析父母关系
  if (tenGods.zhengYin && tenGods.zhengYin > 0) {
    analysis += '您与母亲关系融洽，能得到母亲的关爱和支持。';
  }
  
  // 分析配偶关系
  if (gender === 'male') {
    if (tenGods.zhengCai && tenGods.zhengCai > 0) {
      analysis += '您与配偶关系稳定，妻子能给您带来帮助和支持。';
    }
  } else {
    if (tenGods.zhengGuan && tenGods.zhengGuan > 0) {
      analysis += '您与配偶关系和睦，丈夫能给您提供依靠和保护。';
    }
  }
  
  // 分析子女关系
  if (tenGods.shiShen && tenGods.shiShen > 0) {
    analysis += '您与子女缘分深厚，能享受天伦之乐。';
  }
  
  // 分析兄弟姐妹关系
  if (tenGods.biJian && tenGods.biJian > 0) {
    analysis += '您与兄弟姐妹关系良好，能互相扶持。';
  }
  
  if (!analysis) {
    analysis = '您的六亲关系平和，家庭生活较为稳定。';
  }
  
  return analysis;
}

/**
 * 生成健康提示
 */
function generateHealthTips(fiveElements: FortuneResult['fiveElements']): string {
  const elementsArray = [
    { name: 'wood', value: fiveElements.wood, bodyPart: '肝胆', tip: '注意保护肝胆，保持情绪稳定，避免熬夜' },
    { name: 'fire', value: fiveElements.fire, bodyPart: '心脏和血管', tip: '注意心血管健康，避免过度劳累和情绪激动' },
    { name: 'earth', value: fiveElements.earth, bodyPart: '脾胃', tip: '注意脾胃健康，保持规律饮食，避免暴饮暴食' },
    { name: 'metal', value: fiveElements.metal, bodyPart: '肺和呼吸道', tip: '注意肺部健康，保持室内空气流通，避免吸烟' },
    { name: 'water', value: fiveElements.water, bodyPart: '肾脏和泌尿系统', tip: '注意肾脏健康，保持充足饮水，避免过度疲劳' }
  ];
  
  // 找出最弱的五行
  elementsArray.sort((a, b) => a.value - b.value);
  const weakestElement = elementsArray[0];
  
  return `根据您的五行特质，建议重点关注${weakestElement.bodyPart}健康：${weakestElement.tip}。整体而言，保持均衡饮食、规律作息和适度运动对您的健康最为有益。`;
}

/**
 * 分析命理结果
 */
function analyzeFortune(fiveElements: FortuneResult['fiveElements']): {
  analysis: string;
  luckyElements: string[];
  unluckyElements: string[];
} {
  // 找出最强和最弱的五行
  const elementsArray = [
    { name: 'wood', value: fiveElements.wood },
    { name: 'fire', value: fiveElements.fire },
    { name: 'earth', value: fiveElements.earth },
    { name: 'metal', value: fiveElements.metal },
    { name: 'water', value: fiveElements.water }
  ];
  
  // 排序五行
  elementsArray.sort((a, b) => b.value - a.value);
  
  const strongestElement = elementsArray[0];
  const weakestElement = elementsArray[4];
  
  // 生成命理分析
  const elementNames = {
    wood: '木',
    fire: '火',
    earth: '土',
    metal: '金',
    water: '水'
  };
  
  // 五行生克关系分析
  const elementRelationships = getElementRelationships(strongestElement.name, weakestElement.name);
  
  // 生成分析文本
  let analysis = `您的五行属性中，${elementNames[strongestElement.name as keyof typeof elementNames]}元素最为强盛(${strongestElement.value}%)，代表您天生具有${getElementTrait(strongestElement.name)}的特质。`;
  analysis += `而${elementNames[weakestElement.name as keyof typeof elementNames]}元素相对较弱(${weakestElement.value}%)，这可能是您需要注意和补充的方面。`;
  analysis += `根据五行生克原理，${elementRelationships}。在日常生活中，您可以通过${getElementEnhancement(weakestElement.name)}来平衡自身气场，提升运势。`;
  
  // 确定幸运和需要注意的五行
  const luckyElements = getLuckyElements(weakestElement.name);
  const unluckyElements = getUnluckyElements(strongestElement.name);
  
  return {
    analysis,
    luckyElements,
    unluckyElements
  };
}

/**
 * 获取五行关系描述
 */
function getElementRelationships(strongest: string, weakest: string): string {
  // 五行相生: 木生火，火生土，土生金，金生水，水生木
  // 五行相克: 木克土，土克水，水克火，火克金，金克木
  
  const relationships = {
    wood: {
      generates: '火',
      overcomes: '土'
    },
    fire: {
      generates: '土',
      overcomes: '金'
    },
    earth: {
      generates: '金',
      overcomes: '水'
    },
    metal: {
      generates: '水',
      overcomes: '木'
    },
    water: {
      generates: '木',
      overcomes: '火'
    }
  };
  
  const elementNames = {
    wood: '木',
    fire: '火',
    earth: '土',
    metal: '金',
    water: '水'
  };
  
  const strongName = elementNames[strongest as keyof typeof elementNames];
  const weakName = elementNames[weakest as keyof typeof elementNames];
  
  // 检查相生关系
  if (relationships[weakest as keyof typeof relationships].generates === strongName) {
    return `${weakName}生${strongName}，您的弱势元素能够滋养强势元素，形成良性循环`;
  }
  
  // 检查相克关系
  if (relationships[strongest as keyof typeof relationships].overcomes === weakName) {
    return `${strongName}克${weakName}，强势元素可能会抑制弱势元素的发展`;
  }
  
  // 无直接生克关系
  return `${strongName}与${weakName}无直接生克关系，需要注意其他元素的平衡作用`;
}

/**
 * 获取五行特质
 */
function getElementTrait(element: string): string {
  const traits = {
    wood: '创造力、成长力和领导力',
    fire: '热情、活力和行动力',
    earth: '稳定性、诚信和包容心',
    metal: '坚韧、决断力和组织能力',
    water: '智慧、洞察力和适应能力'
  };
  
  return traits[element as keyof typeof traits];
}

/**
 * 获取元素增强建议
 */
function getElementEnhancement(element: string): string {
  const enhancements = {
    wood: '多接触绿色植物、穿着绿色衣物、多到户外走走',
    fire: '使用红色装饰、保持积极心态、多参与社交活动',
    earth: '增加黄色元素、保持生活规律、培养耐心和包容心',
    metal: '佩戴金属饰品、保持环境整洁、培养决断力',
    water: '增加蓝色元素、多喝水、培养冥想习惯提升洞察力'
  };
  
  return enhancements[element as keyof typeof enhancements];
}

/**
 * 获取幸运元素
 */
function getLuckyElements(weakElement: string): string[] {
  // 根据弱势元素推荐相生的元素
  const luckyMap: Record<string, string[]> = {
    wood: ['wood', 'water'],    // 木旺得水，方成栋梁
    fire: ['fire', 'wood'],     // 火旺得木，方成相济
    earth: ['earth', 'fire'],   // 土旺得火，方能疏通
    metal: ['metal', 'earth'],  // 金旺得土，方能生金
    water: ['water', 'metal']   // 水旺得金，方成池沼
  };
  
  return luckyMap[weakElement as keyof typeof luckyMap];
}

/**
 * 获取需要注意的元素
 */
function getUnluckyElements(strongElement: string): string[] {
  // 根据强势元素推荐避免过多的元素
  const unluckyMap: Record<string, string[]> = {
    wood: ['metal'],   // 强木忌金克
    fire: ['water'],   // 强火忌水克
    earth: ['wood'],   // 强土忌木克
    metal: ['fire'],   // 强金忌火克
    water: ['earth']   // 强水忌土克
  };
  
  return unluckyMap[strongElement as keyof typeof unluckyMap];
}

/**
 * 生成简单哈希值用于计算
 */
function getHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // 转换为32位整数
  }
  return Math.abs(hash);
}