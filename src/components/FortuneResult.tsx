import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { cn } from '@/lib/utils';

interface FortuneResultProps {
  result: {
    name: string;
    birthDate: string;
    gender: 'male' | 'female';
    eightCharacters: string;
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
    familyRelationships: string;
  };
  activeTab: string;
}

// 五行颜色配置 - 进阶柔和配色方案
const elementColors = {
  wood: '#9DC183',     // 木 - 灰绿色，象征苔藓、苍松、宁静的森林
  fire: '#F08080',     // 火 - 珊瑚粉，象征余烬、晚霞、陶器
  earth: '#BC8F8F',    // 土 - 浅咖色，象征沙滩、砂岩、大地
  metal: '#F5F5DC',    // 金 - 米白色，象征象牙、丝绸、温润的玉石
  water: '#6F9EAF'     // 水 - 灰蓝色，象征远山、湖面、清晨的雾气
};

// 五行中文名称映射
const elementNames = {
  wood: '木',
  fire: '火',
  earth: '土',
  metal: '金',
  water: '水'
};

// 八卦符号
const baguaSymbols = {
  '乾': '☰',
  '坤': '☷',
  '震': '☳',
  '巽': '☴',
  '坎': '☵',
  '离': '☲',
  '艮': '☶',
  '兑': '☱'
};

export default function FortuneResult({ result, activeTab }: FortuneResultProps) {
  // 准备五行数据用于图表
  const elementsData = Object.entries(result.fiveElements).map(([key, value]) => ({
    name: elementNames[key as keyof typeof elementNames],
    value,
    fill: elementColors[key as keyof typeof elementColors]
  }));

  // 格式化出生日期
  const formattedDate = new Date(result.birthDate).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-6">
  {/* 基本信息 */}
  <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-100 dark:border-amber-800">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div>
        <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">姓名</h3>
        <p className="text-lg font-medium text-gray-800 dark:text-gray-200">{result.name}</p>
      </div>
      <div>
        <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">出生日期</h3>
        <p className="text-lg font-medium text-gray-800 dark:text-gray-200">{formattedDate}</p>
      </div>
      <div>
        <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">性别</h3>
        <p className="text-lg font-medium text-gray-800 dark:text-gray-200">
          {result.gender === 'male' ? '男' : '女'}
        </p>
      </div>
      <div>
        <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">生辰八字</h3>
        <p className="text-lg font-medium text-gray-800 dark:text-gray-200">{result.eightCharacters}</p>
      </div>
    </div>
  </div>
  
  {/* 日主强弱 */}
  <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600">
    <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center">
      <i className="fa-solid fa-user-circle mr-2"></i>日主强弱分析
    </h3>
    <div className="flex items-center mb-3">
      <span className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 font-medium mr-3">
        日主: {result.dayMaster.stem}
      </span>
      <span className={`inline-block px-3 py-1 rounded-full font-medium ${
        result.dayMaster.strength === 'strong' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
        result.dayMaster.strength === 'weak' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' :
        'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      }`}>
        {result.dayMaster.strength === 'strong' ? '身强' : 
         result.dayMaster.strength === 'weak' ? '身弱' : '中和'}
      </span>
    </div>
    <p className="text-gray-700 dark:text-gray-300">{result.dayMaster.description}</p>
  </div>

      {/* 内容区域 */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                <i className="fa-solid fa-scroll mr-2"></i>综合命理分析
              </h3>
              <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 text-gray-700 dark:text-gray-300 leading-relaxed">
                {result.analysis}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center">
                  <i className="fa-solid fa-star mr-2 text-yellow-500"></i>幸运五行
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.luckyElements.map(element => (
                    <span 
                      key={element}
                      className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm font-medium"
                    >
                      {elementNames[element as keyof typeof elementNames]}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center">
                  <i className="fa-solid fa-exclamation-triangle mr-2 text-red-500"></i>需注意五行
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.unluckyElements.map(element => (
                    <span 
                      key={element}
                      className="px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-sm font-medium"
                    >
                      {elementNames[element as keyof typeof elementNames]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'elements' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                <i className="fa-solid fa-chart-bar mr-2"></i>五行分布
              </h3>
              <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 h-80">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart
                     data={elementsData}
                     margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                     barGap={8}
                   >
                     <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                     <XAxis 
                       dataKey="name" 
                       axisLine={false}
                       tickLine={false}
                       tick={{ fill: '#666', fontSize: 14 }}
                     />
                     <YAxis 
                       axisLine={false}
                       tickLine={false}
                       tick={{ fill: '#666', fontSize: 14 }}
                       tickFormatter={(value) => `${value}%`}
                     />
                     <Tooltip 
                       formatter={(value) => [`${value}%`, '比例']}
                       contentStyle={{ 
                         backgroundColor: 'rgba(255, 255, 255, 0.95)',
                         border: 'none',
                         borderRadius: '12px',
                         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                         padding: '10px 15px'
                       }}
                       itemStyle={{ margin: '5px 0' }}
                       labelStyle={{ fontWeight: 'bold', marginBottom: '8px', color: '#333' }}
                     />
                      <Bar 
                        dataKey="value" 
                        radius={[8, 8, 0, 0]}
                        barSize={30}
                        animationDuration={1500}
                        animationEasing="ease-in-out"
                      >
                        {elementsData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.fill} 
                            fillOpacity={0.8}
stroke="#666"
          strokeWidth={1}
                          />
                        ))}
                      </Bar>
                   </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                <i className="fa-solid fa-pie-chart mr-2"></i>五行比例
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={elementsData}
                       cx="50%"
                       cy="50%"
                       labelLine={false}
                       outerRadius={90}
                       innerRadius={40}
                       fill="#8884d8"
                       dataKey="value"
                      //  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                       label={({ name, percent }) => (
                         <span style={{ 
                           fontSize: '12px', 
                           fontWeight: 'bold',
                           fill: '#666'
                         }}>
                           {name} {percent ? `${(percent * 100).toFixed(0)}%` : ''}
                         </span>
                       )}
                       animationDuration={1500}
                       animationEasing="ease-in-out"
                       animationBegin={300}
                       isAnimationActive={true}
                     >
                        {elementsData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.fill} 
                            fillOpacity={0.8}
stroke="#666"
          strokeWidth={1}
                            cursor="pointer"
                          />
                        ))}
                     </Pie>
                     <Tooltip 
                       formatter={(value) => [`${value}%`, '比例']}
                       contentStyle={{ 
                         backgroundColor: 'rgba(255, 255, 255, 0.95)',
                         border: 'none',
                         borderRadius: '12px',
                         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                         padding: '10px 15px'
                       }}
                     />
                   </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-col justify-center">
                  <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">五行解读</h4>
                  <ul className="space-y-3">
                    {elementsData.map((element, index) => (
                      <li key={index} className="flex items-center">
                        <span 
                          className="w-3 h-3 rounded-full mr-2" 
                          style={{ backgroundColor: element.fill }}
                        ></span>
                        <span className="text-gray-700 dark:text-gray-300">
                          {element.name}: {element.value}% - {getElementInterpretation(element.name)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

         {activeTab === 'bagua' && (
           <div className="space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
               <div className="flex flex-col items-center">
                 <div className="w-64 h-64 relative mb-6 flex items-center justify-center">
                   {/* 八卦图 */}
                   <div className="absolute inset-0 rounded-full border-2 border-amber-200 dark:border-amber-800 flex items-center justify-center animate-spin-slow opacity-70" style={{ animationDuration: '20s' }}></div>
                   <div className="text-9xl font-bold text-amber-600 dark:text-amber-400">
                     {baguaSymbols[result.bagua.trigram as keyof typeof baguaSymbols] || result.bagua.trigram}
                   </div>
                 </div>
                 <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-1">
                   {result.bagua.trigram}卦
                 </h3>
                 <p className="text-gray-600 dark:text-gray-400 text-center">{result.bagua.meaning}</p>
               </div>
   
               <div>
                 <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                   <i className="fa-solid fa-book-open mr-2"></i>卦象解读
                 </h3>
                 <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600">
                   <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">性格特征</h4>
                   <ul className="space-y-2 mb-6">
                     {result.bagua.characteristics.map((char, index) => (
                       <li key={index} className="flex items-start">
                         <i className="fa-solid fa-check-circle text-amber-500 mt-1 mr-2"></i>
                         <span className="text-gray-700 dark:text-gray-300">{char}</span>
                       </li>
                     ))}
                   </ul>
   
                   <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">运势启示</h4>
                   <p className="text-gray-700 dark:text-gray-300">
                     {getBaguaFortune(result.bagua.trigram)}
                   </p>
                 </div>
               </div>
             </div>
   
             {/* 神煞分析 */}
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-star mr-2 text-yellow-500"></i>神煞分析
               </h3>
               <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {result.deities.map((deity, index) => (
                     <div key={index} className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-800">
                       <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-1">{deity.name}</h4>
                       <p className="text-sm text-gray-700 dark:text-gray-300">{deity.effect}</p>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
   
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-info-circle mr-2"></i>八卦知识
               </h3>
               <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 border border-amber-100 dark:border-amber-800">
                 <p className="text-gray-700 dark:text-gray-300 mb-4">
                   八卦是中国古代哲学中的基本概念，代表了宇宙万物的八种基本形态。每个卦象都有其独特的含义和象征。
                 </p>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                   {Object.entries(baguaSymbols).map(([name, symbol]) => (
                     <div key={name} className="p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                       <div className="text-4xl mb-2">{symbol}</div>
                       <div className="font-medium text-gray-800 dark:text-gray-200">{name}卦</div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           </div>
         )}

         {activeTab === 'tenGods' && (
           <div className="space-y-8">
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-sitemap mr-2"></i>十神格局分析
               </h3>
               <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600">
                 <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                   {result.tenGods.zhengGuan && result.tenGods.zhengGuan > 0 && (
                     <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800 text-center">
                       <div className="text-blue-700 dark:text-blue-300 font-medium">正官</div>
                       <div className="text-xl font-bold">{result.tenGods.zhengGuan}</div>
                     </div>
                   )}
                   {result.tenGods.qiSha && result.tenGods.qiSha > 0 && (
                     <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg border border-purple-100 dark:border-purple-800 text-center">
                       <div className="text-purple-700 dark:text-purple-300 font-medium">七杀</div>
                       <div className="text-xl font-bold">{result.tenGods.qiSha}</div>
                     </div>
                   )}
                   {result.tenGods.zhengYin && result.tenGods.zhengYin > 0 && (
                     <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-100 dark:border-green-800 text-center">
                       <div className="text-green-700 dark:text-green-300 font-medium">正印</div>
                       <div className="text-xl font-bold">{result.tenGods.zhengYin}</div>
                     </div>
                   )}
                   {result.tenGods.pianYin && result.tenGods.pianYin > 0 && (
                     <div className="bg-teal-50 dark:bg-teal-900/20 p-3 rounded-lg border border-teal-100 dark:border-teal-800 text-center">
                       <div className="text-teal-700 dark:text-teal-300 font-medium">偏印</div>
                       <div className="text-xl font-bold">{result.tenGods.pianYin}</div>
                     </div>
                   )}
                   {result.tenGods.zhengCai && result.tenGods.zhengCai > 0 && (
                     <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-100 dark:border-yellow-800 text-center">
                       <div className="text-yellow-700 dark:text-yellow-300 font-medium">正财</div>
                       <div className="text-xl font-bold">{result.tenGods.zhengCai}</div>
                     </div>
                   )}
                   {result.tenGods.pianCai && result.tenGods.pianCai > 0 && (
                     <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-800 text-center">
                       <div className="text-amber-700 dark:text-amber-300 font-medium">偏财</div>
                       <div className="text-xl font-bold">{result.tenGods.pianCai}</div>
                     </div>
                   )}
                   {result.tenGods.shiShen && result.tenGods.shiShen > 0 && (
                     <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800 text-center">
                       <div className="text-red-700 dark:text-red-300 font-medium">食神</div>
                       <div className="text-xl font-bold">{result.tenGods.shiShen}</div>
                     </div>
                   )}
                   {result.tenGods.shangGuan && result.tenGods.shangGuan > 0 && (
                     <div className="bg-pink-50 dark:bg-pink-900/20 p-3 rounded-lg border border-pink-100 dark:border-pink-800 text-center">
                       <div className="text-pink-700 dark:text-pink-300 font-medium">伤官</div>
                       <div className="text-xl font-bold">{result.tenGods.shangGuan}</div>
                     </div>
                   )}
                   {result.tenGods.biJian && result.tenGods.biJian > 0 && (
                     <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800 text-center">
                       <div className="text-indigo-700 dark:text-indigo-300 font-medium">比肩</div>
                       <div className="text-xl font-bold">{result.tenGods.biJian}</div>
                     </div>
                   )}
                   {result.tenGods.jieCai && result.tenGods.jieCai > 0 && (
                     <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700 text-center">
                       <div className="text-gray-700 dark:text-gray-300 font-medium">劫财</div>
                       <div className="text-xl font-bold">{result.tenGods.jieCai}</div>
                     </div>
                   )}
                 </div>
                 
                 <div className="bg-amber-50 dark:bg-amber-900/20 p-5 rounded-lg border border-amber-100 dark:border-amber-800">
                   <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-300 mb-3">十神格局解读</h4>
                   <p className="text-gray-700 dark:text-gray-300">{result.tenGods.analysis}</p>
                 </div>
               </div>
             </div>
             
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-book mr-2"></i>十神含义解析
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">正官、七杀</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400">代表事业、权力、压力、约束、官运。正官较为温和，七杀则更为强势。</p>
                 </div>
                 <div className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">正印、偏印</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400">代表母亲、学习、思考、贵人、庇护。正印主正统学习，偏印主独特见解。</p>
                 </div>
                 <div className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">正财、偏财</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400">代表财富、父亲、妻子（对男命）、务实精神。正财为稳定收入，偏财为意外之财。</p>
                 </div>
                 <div className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600">
                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">食神、伤官</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400">代表才华、创意、表达、子女、自由。食神较为温和，伤官则更为外放。</p>
                 </div>
                 <div className="bg-white dark:bg-gray-700 p-4 rounded-lg border border-gray-100 dark:border-gray-600 md:col-span-2">
                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">比肩、劫财</h4>
                   <p className="text-sm text-gray-600 dark:text-gray-400">代表自我、兄弟姐妹、朋友、同事、竞争。比肩较为平和，劫财则带有竞争和夺取性质。</p>
                 </div>
               </div>
             </div>
           </div>
         )}
         
         {activeTab === 'life' && (
           <div className="space-y-8">
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-compass mr-2"></i>运势概览
               </h3>
               <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                 <p className="mb-4">根据您的生辰八字{result.eightCharacters}和当前流年分析，您的整体运势{getOverallFortune(result.eightCharacters)}。</p>
                 <p>您的命局中{result.fiveElements.wood > 30 ? '木气较旺，性格坚韧有活力' : 
                         result.fiveElements.fire > 30 ? '火气较旺，热情主动有创造力' :
                         result.fiveElements.earth > 30 ? '土气较旺，稳重踏实有耐心' :
                         result.fiveElements.metal > 30 ? '金气较旺，意志坚定有决断力' :
                         '水气较旺，聪明智慧有洞察力'}，这将帮助您在{getFavorablePeriod(result.eightCharacters)}迎来良好发展机遇。</p>
               </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center">
                   <i className="fa-solid fa-money-bill-wave mr-2"></i>财运分析
                 </h3>
                 <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                   <p>{getWealthFortune(result.eightCharacters, result.fiveElements)}</p>
                   <ul className="mt-3 space-y-1 list-disc list-inside text-sm">
                     <li>宜投资{getWealthDirection(result.bagua.trigram)}方位的项目</li>
                     <li>适合从事{result.fiveElements.earth > 25 ? '房地产、建筑' : 
                               result.fiveElements.metal > 25 ? '金融、科技' : 
                               result.fiveElements.water > 25 ? '物流、旅游' : 
                               result.fiveElements.wood > 25 ? '文化、教育' : '能源、餐饮'}相关行业</li>
                     <li>今年{new Date().getFullYear()}财运较佳的月份：{getLuckyMonths(result.eightCharacters).slice(0, 3).join('、')}</li>
                   </ul>
                 </div>
               </div>
               
               <div>
                 <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-3 flex items-center">
                   <i className="fa-solid fa-heart mr-2"></i>感情运势
                 </h3>
                 <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                   <p>{getRelationshipFortune(result.eightCharacters, result.gender)}</p>
                   <ul className="mt-3 space-y-1 list-disc list-inside text-sm">
                     <li>{result.gender === 'male' ? '男性' : '女性'}命局中{result.fiveElements.water > 25 ? '水' : '火'}元素较旺，{result.gender === 'male' ? '异性缘佳' : '感情丰富'}</li>
                     <li>适合与命局中{result.luckyElements.map(e => elementNames[e as keyof typeof elementNames]).join('、')}旺的人交往</li>
                     <li>今年感情发展关键期在{getRelationshipMonths(result.eightCharacters).slice(0, 2).join('和')}</li>
                   </ul>
                 </div>
               </div>
             </div>
             
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-users mr-2"></i>六亲关系
               </h3>
               <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                 <p>{result.familyRelationships}</p>
               </div>
             </div>
             
             <div>
               <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4 flex items-center">
                 <i className="fa-solid fa-calendar mr-2"></i>流年运势
               </h3>
               <div className="bg-white dark:bg-gray-700 rounded-xl p-5 border border-gray-100 dark:border-gray-600">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {getYearlyFortune(result.eightCharacters).map((year, index) => (
                     <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                       <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-2">{year.year}年</h4>
                       <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{year.summary}</p>
                       <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                         <span>事业: {year.career}</span>
                         <span>财运: {year.wealth}</span>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           </div>
         )}
      </div>
    </div>
  );
}

// 五行解释
function getElementInterpretation(elementName: string): string {
  const interpretations = {
    '木': '代表生长、发展、创造力与活力',
    '火': '代表热情、动力、领导力与行动力',
    '土': '代表稳定、诚信、耐心与包容',
    '金': '代表坚韧、决断、收敛与变革',
    '水': '代表智慧、灵活、适应与洞察力'
  };
  
  return interpretations[elementName as keyof typeof interpretations] || '五行元素';
}

// 八卦运势启示
function getBaguaFortune(trigram: string): string {
  const fortunes = {
    '乾': '乾为天，象征刚健、主动。您的运势正处于上升期，适合积极进取，把握机遇，尤其在事业方面有望取得突破。',
    '坤': '坤为地，象征柔顺、包容。您的运势平稳发展，宜守不宜进，注重人际关系的维护，将有助于您度过当前阶段。',
    '震': '震为雷，象征变动、惊醒。近期可能会有意外事件发生，但也蕴含机遇，保持警觉和灵活应对将带来新的发展。',
    '巽': '巽为风，象征顺从、谦逊。您的运势如春风拂面，宜谦逊待人，顺势而为，在学习和人际关系方面将有所收获。',
    '坎': '坎为水，象征险陷、困难。当前您可能面临挑战和考验，但只要保持诚信和毅力，终能克服困难，获得成长。',
    '离': '离为火，象征光明、附着。您的运势光明磊落，适合展现才华，吸引他人合作，在创意和表达方面会有出色表现。',
    '艮': '艮为山，象征静止、阻碍。当前宜静不宜动，耐心等待时机，做好规划，为下一步行动做好准备。',
    '兑': '兑为泽，象征喜悦、交际。您的人际关系运佳，适合拓展人脉，通过合作实现目标，生活中也会有令人愉悦的事情发生。'
  };
  
  return fortunes[trigram as keyof typeof fortunes] || '您的八卦命盘显示平衡稳定，各方面发展较为均衡，保持平常心即可。';
}

// 整体运势分析
function getOverallFortune(eightCharacters: string): string {
  // 简单的哈希算法来生成不同的运势结果
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const luckLevel = hash % 5;
  
  const luckDescriptions = [
    '较为平稳，宜守不宜进',
    '小有起伏，需谨慎行事',
    '整体向好，有贵人相助',
    '运势上升，机遇较多',
    '大吉大利，事业财运两旺'
  ];
  
  return luckDescriptions[luckLevel];
}

// 有利时期分析
function getFavorablePeriod(eightCharacters: string): string {
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const periodIndex = hash % 4;
  
  const periods = [
    '春季（3-5月）',
    '夏季（6-8月）',
    '秋季（9-11月）',
    '冬季（12-2月）'
  ];
  
  return periods[periodIndex];
}

// 财富运势分析
function getWealthFortune(eightCharacters: string, fiveElements: any): string {
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const wealthLevel = hash % 5;
  
  const wealthDescriptions = [
    '财运平淡，宜稳健理财，避免冒险投资',
    '财运起伏，有小财可求，但需防破财',
    '财运尚可，正财稳定，偏财有望',
    '财运亨通，投资机会增多，收益可观',
    '财运大旺，正偏财皆佳，适合积极进取'
  ];
  
  return wealthDescriptions[wealthLevel];
}

// 财富方位分析
function getWealthDirection(trigram: string): string {
  const directions = {
    '乾': '西北方',
    '坤': '西南方',
    '震': '东方',
    '巽': '东南方',
    '坎': '北方',
    '离': '南方',
    '艮': '东北方',
    '兑': '西方'
  };
  
  return directions[trigram as keyof typeof directions] || '正东方';
}

// 幸运月份分析
function getLuckyMonths(eightCharacters: string): string[] {
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const baseMonth = hash % 12;
  
  // 生成3个不重复的幸运月份
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const luckyMonths: string[] = [];
  
  for (let i = 0; i < 3; i++) {
    const monthIndex = (baseMonth + i * 4) % 12;
    luckyMonths.push(months[monthIndex]);
  }
  
  return luckyMonths;
}

// 感情运势分析
function getRelationshipFortune(eightCharacters: string, gender: string): string {
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const relationLevel = hash % 5;
  
  const maleDescriptions = [
    '感情运势平淡，宜专注事业发展',
    '感情有波动，需多沟通理解',
    '感情稳定，有进一步发展可能',
    '桃花较旺，有良缘机遇',
    '感情美满，家庭和睦'
  ];
  
  const femaleDescriptions = [
    '感情运势平稳，宜静待缘分',
    '感情有小波折，需保持理性',
    '感情渐入佳境，关系和谐',
    '人缘佳，有机会遇到心仪对象',
    '感情运极佳，适合谈婚论嫁'
  ];
  
  return gender === 'male' ? maleDescriptions[relationLevel] : femaleDescriptions[relationLevel];
}

// 感情关键月份分析
function getRelationshipMonths(eightCharacters: string): string[] {
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const baseMonth = hash % 12;
  
  // 生成2个不重复的关键月份
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const relationMonths: string[] = [];
  
  for (let i = 0; i < 2; i++) {
    const monthIndex = (baseMonth + i * 6) % 12;
    relationMonths.push(months[monthIndex]);
  }
  
  return relationMonths;
}

// 年度运势分析
function getYearlyFortune(eightCharacters: string): Array<{year: number, summary: string, career: string, wealth: string}> {
  const currentYear = new Date().getFullYear();
  const hash = eightCharacters.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const yearlyFortunes = [];
  
  for (let i = 0; i < 3; i++) {
    const year = currentYear + i;
    const yearHash = hash + year;
    const luckLevel = yearHash % 5;
    
    const summaries = [
      '整体运势较为平淡，宜稳扎稳打，厚积薄发',
      '运势有起伏，机遇与挑战并存，需谨慎决策',
      '运势平稳上升，事业发展顺利，财运渐长',
      '运势大好，贵人相助，事业财运双丰收',
      '运势鼎盛，适合开拓创新，把握良机'
    ];
    
    const careers = [
      '事业平淡',
      '略有进展',
      '稳步提升',
      '事业兴旺',
      '功成名就'
    ];
    
    const wealths = [
      '财运一般',
      '小财可得',
      '财运渐长',
      '财源广进',
      '财运亨通'
    ];
    
    yearlyFortunes.push({
      year,
      summary: summaries[luckLevel],
      career: careers[luckLevel],
      wealth: wealths[luckLevel]
    });
  }
  
  return yearlyFortunes;
}