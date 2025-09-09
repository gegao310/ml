import { Link } from 'react-router-dom';
import { toast } from 'sonner';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-amber-800 dark:text-amber-300 mb-6">
            中华命理测算
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            探索古老智慧，解读您的命运密码，开启人生新认知
          </p>
        </div>
        
        <div className="relative w-full max-w-2xl mx-auto mb-16">
          <div className="absolute inset-0 bg-amber-200 dark:bg-amber-900/30 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="relative aspect-square max-w-md mx-auto bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border-4 border-amber-100 dark:border-amber-900 shadow-xl">
            <div className="text-9xl font-bold text-amber-600 dark:text-amber-400 animate-spin-slow" style={{ animationDuration: '15s' }}>
              ☯
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-amber-200 dark:border-amber-900">
          <h2 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-6">
            探索您的命理密码
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
            输入您的姓名与生日，通过传统五行八卦理论，解读您的性格特质与运势走向
          </p>
           

           
           <Link
            to="/fortune"
            className="inline-block px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            开始命理测算
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </Link>
          

        </div>
        
        <div className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>本网站测算结果仅供参考，请勿作为重大决策依据</p>
        </div>
      </div>
    </div>
  );
}