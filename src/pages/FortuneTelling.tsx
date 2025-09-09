import { useState } from 'react';
import { toast } from 'sonner';
import FortuneInput from '@/components/FortuneInput';
import FortuneResult from '@/components/FortuneResult';
import { calculateFortune } from '@/lib/fortuneUtils';
import { cn } from '@/lib/utils';

interface FortuneData {
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
  gender: 'male' | 'female';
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
}

export default function FortuneTelling() {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    birthTime: '',
    birthLocation: '',
    gender: 'male' as 'male' | 'female'
  });
  const [fortuneResult, setFortuneResult] = useState<FortuneData | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenderChange = (gender: 'male' | 'female') => {
    setFormData(prev => ({ ...prev, gender }));
  };

  const handleTimeChange = (time: string) => {
    setFormData(prev => ({ ...prev, birthTime: time }));
  };

  const handleLocationChange = (location: string) => {
    setFormData(prev => ({ ...prev, birthLocation: location }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.birthDate || !formData.birthTime || !formData.birthLocation) {
      toast.error('请输入姓名、生日、出生时间和地点');
      return;
    }

    setIsCalculating(true);
    
    // 模拟计算延迟
    setTimeout(() => {
      try {
         const result = calculateFortune(
           formData.name, 
           formData.birthDate, 
           formData.birthTime,
           formData.birthLocation,
           formData.gender
         );
         setFortuneResult(result);
        setIsCalculating(false);
      } catch (error) {
        toast.error('命理计算失败，请重试');
        setIsCalculating(false);
      }
    }, 1500);
  };

  const resetForm = () => {
    setFormData({ name: '', birthDate: '', gender: 'male' });
    setFortuneResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 dark:text-amber-300 mb-2">
            五行八卦命理推算
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            输入您的姓名与生日，探索您的命理密码
          </p>
        </header>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-amber-200 dark:border-amber-900">
          {!fortuneResult ? (
            <FortuneInput 
               formData={formData}
               onInputChange={handleInputChange}
               onTimeChange={handleTimeChange}
               onLocationChange={handleLocationChange}
               onGenderChange={handleGenderChange}
               onSubmit={handleSubmit}
               isCalculating={isCalculating}
            />
          ) : (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-amber-800 dark:text-amber-300">
                  {fortuneResult.name}的命理分析
                </h2>
                <button
                  onClick={resetForm}
                  className="px-4 py-2 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-lg hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors"
                >
                  <i className="fa-solid fa-refresh mr-2"></i>重新测算
                </button>
              </div>

              <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                <div className="flex space-x-6">
                   <button
                     onClick={() => setActiveTab('overview')}
                     className={cn(
                       "py-2 font-medium",
                       activeTab === 'overview' 
                         ? "text-amber-800 dark:text-amber-300 border-b-2 border-amber-500" 
                         : "text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                     )}
                   >
                     综合分析
                   </button>
                   <button
                     onClick={() => setActiveTab('elements')}
                     className={cn(
                       "py-2 font-medium",
                       activeTab === 'elements' 
                         ? "text-amber-800 dark:text-amber-300 border-b-2 border-amber-500" 
                         : "text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                     )}
                   >
                     五行分析
                   </button>
                   <button
                     onClick={() => setActiveTab('tenGods')}
                     className={cn(
                       "py-2 font-medium",
                       activeTab === 'tenGods' 
                         ? "text-amber-800 dark:text-amber-300 border-b-2 border-amber-500" 
                         : "text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                     )}
                   >
                     十神格局
                   </button>
                   <button
                     onClick={() => setActiveTab('bagua')}
                     className={cn(
                       "py-2 font-medium",
                       activeTab === 'bagua' 
                         ? "text-amber-800 dark:text-amber-300 border-b-2 border-amber-500" 
                         : "text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                     )}
                   >
                     八卦命盘
                   </button>
                   <button
                     onClick={() => setActiveTab('life')}
                     className={cn(
                       "py-2 font-medium",
                       activeTab === 'life' 
                         ? "text-amber-800 dark:text-amber-300 border-b-2 border-amber-500" 
                         : "text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400"
                     )}
                   >
                     人生建议
                   </button>
                </div>
              </div>

              <FortuneResult 
                result={fortuneResult}
                activeTab={activeTab}
              />
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>本测算仅供娱乐参考，请勿作为重大决策依据</p>
        </div>
      </div>
    </div>
  );
}