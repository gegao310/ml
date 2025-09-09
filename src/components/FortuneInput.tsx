import React from 'react';
import { cn } from '@/lib/utils';

interface FortuneInputProps {
  formData: {
    name: string;
    birthDate: string;
    birthTime: string;
    birthLocation: string;
    gender: 'male' | 'female';
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTimeChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onGenderChange: (gender: 'male' | 'female') => void;
  onSubmit: () => void;
  isCalculating: boolean;
}

export default function FortuneInput({
  formData,
  onInputChange,
  onTimeChange,
  onLocationChange,
  onGenderChange,
  onSubmit,
  isCalculating
}: FortuneInputProps) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2" htmlFor="name">
          姓名
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={onInputChange}
          placeholder="请输入您的姓名"
          className="w-full px-4 py-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
          disabled={isCalculating}
        />
      </div>

      <div className="mb-8">
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2" htmlFor="birthDate">
          出生日期
        </label>
        <input
          type="date"
          id="birthDate"
          name="birthDate"
          value={formData.birthDate}
          onChange={onInputChange}
          className="w-full px-4 py-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
          disabled={isCalculating}
        />
      </div>

      <div className="mb-10">
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-3">
          性别
        </label>
        <div className="flex space-x-6">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === 'male'}
              onChange={() => onGenderChange('male')}
              className="hidden"
              disabled={isCalculating}
            />
            <span className={cn(
              "w-5 h-5 rounded-full border-2 flex items-center justify-center mr-2",
              formData.gender === 'male' 
                ? "border-amber-500 bg-amber-500" 
                : "border-gray-300 dark:border-gray-600 bg-transparent"
            )}>
              {formData.gender === 'male' && (
                <span className="w-2 h-2 rounded-full bg-white"></span>
              )}
            </span>
            <span className="text-gray-700 dark:text-gray-300">男</span>
          </label>
          
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === 'female'}
              onChange={() => onGenderChange('female')}
              className="hidden"
              disabled={isCalculating}
            />
            <span className={cn(
              "w-5 h-5 rounded-full border-2 flex items-center justify-center mr-2",
              formData.gender === 'female' 
                ? "border-amber-500 bg-amber-500" 
                : "border-gray-300 dark:border-gray-600 bg-transparent"
            )}>
              {formData.gender === 'female' && (
                <span className="w-2 h-2 rounded-full bg-white"></span>
              )}
            </span>
            <span className="text-gray-700 dark:text-gray-300">女</span>
          </label>
       </div>

       <div className="mb-8">
         <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2" htmlFor="birthTime">
           出生时间 (小时)
         </label>
         <input
           type="number"
           id="birthTime"
           min="0"
           max="23"
           value={formData.birthTime}
           onChange={(e) => onTimeChange(e.target.value)}
           placeholder="0-23"
           className="w-full px-4 py-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
           disabled={isCalculating}
         />
       </div>

       <div className="mb-8">
         <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2" htmlFor="birthLocation">
           出生地点
         </label>
         <input
           type="text"
           id="birthLocation"
           value={formData.birthLocation}
           onChange={(e) => onLocationChange(e.target.value)}
           placeholder="请输入出生城市"
           className="w-full px-4 py-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
           disabled={isCalculating}
         />
       </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={isCalculating}
        className={cn(
          "w-full py-4 rounded-xl font-bold text-white text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center",
          isCalculating 
            ? "bg-amber-300 cursor-not-allowed" 
            : "bg-amber-600 hover:bg-amber-700 shadow-lg hover:shadow-amber-500/20"
        )}
      >
        {isCalculating ? (
          <>
            <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
            测算中...
          </>
        ) : (
          <>
            <i className="fa-solid fa-calculator mr-2"></i>
            开始测算
          </>
        )}
      </button>

      <div className="mt-12 bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-800">
        <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center">
          <i className="fa-solid fa-info-circle mr-2"></i>测算说明
        </h3>
         <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1 list-disc list-inside">
           <li>五行八卦命理推算是中国传统玄学文化的一部分</li>
           <li>请输入真实的姓名、出生日期、时间和地点以获得准确结果</li>
          <li>测算结果仅供参考，不构成任何决策建议</li>
        </ul>
      </div>
    </div>
  );
}