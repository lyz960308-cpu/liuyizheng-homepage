export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">刘艺政</h1>
            <div className="hidden md:flex space-x-6">
              <a href="#about" className="text-gray-600 hover:text-gray-900">
                关于我
              </a>
              <a href="#research" className="text-gray-600 hover:text-gray-900">
                研究方向
              </a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900">
                联系方式
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* 个人信息头部 */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* 头像占位符 */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                刘
              </div>
            </div>
            {/* 基本信息 */}
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-2">刘艺政 博士</h2>
              <p className="text-xl text-blue-600 font-semibold mb-4">
                学前教育学 博士
              </p>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">教育背景：</span>
                韩国教员大学 学前教育博士
              </p>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">研究领域：</span>
                学前教育、儿童发展、教育创新
              </p>
              <div className="flex space-x-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  下载简历
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 个人简介 */}
      <section id="about" className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-600">
            个人简介
          </h3>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              刘艺政博士现从事学前教育领域的研究工作，致力于推动儿童教育的理论研究和实践创新。多年来在学前教育学、儿童发展心理学等领域积累了深厚的学术基础和丰富的实践经验。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              主要研究兴趣包括学前教育政策、幼儿园课程设计、儿童认知发展和教师专业发展等方向。先后承担多项教学科研任务，在相关学术期刊发表论文多篇，参与多项科研项目。
            </p>
            <p className="text-gray-700 leading-relaxed">
              秉承学以致用、理论与实践相结合的理念，致力于为学前教育事业的发展做出贡献。
            </p>
          </div>
        </div>
      </section>

      {/* 研究方向 */}
      <section id="research" className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 pb-2 border-b-2 border-blue-600">
            研究方向
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* 研究方向卡片 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    学前教育政策与管理
                  </h4>
                  <p className="text-gray-600">
                    研究学前教育的政策框架、发展战略和管理创新，推进教育制度优化。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold">2</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    幼儿园课程与教学
                  </h4>
                  <p className="text-gray-600">
                    探索先进的课程设计理念，开发创新教学方法，提升保教质量。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 font-bold">3</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    儿童认知与发展心理
                  </h4>
                  <p className="text-gray-600">
                    研究幼儿认知规律，探索儿童身心发展特点，促进全面发展。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">4</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    教师专业发展与培训
                  </h4>
                  <p className="text-gray-600">
                    关注幼教师资队伍建设，推进教师专业素质和能力提升。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section id="contact" className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 pb-2 border-b-2 border-blue-600">
            联系方式
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* 联系信息 */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">电子邮箱</p>
                  <p className="text-gray-900 font-semibold">lyz960308@163.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.021.054.272.482.643 1.022.371.54.956 1.236 1.735 1.703.13.073.24.166.331.275l.633-1.896a1 1 0 01.997-.92h1.261a1 1 0 01.996 1.04l-.368 2.2a1 1 0 01-.992.855H9.968c-1.686 0-3.297-.45-4.632-1.24A7 7 0 012 9V3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">电话</p>
                  <p className="text-gray-900 font-semibold">+86-XXX-XXXX-XXXX</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">工作地点</p>
                  <p className="text-gray-900 font-semibold">大学名称 · 某市</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 0C4.477 0 0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.879V12.89h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.989C16.343 19.129 20 14.99 20 10c0-5.523-4.477-10-10-10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">学术主页</p>
                  <p className="text-gray-900 font-semibold">ResearchGate · 学术网站</p>
                </div>
              </div>
            </div>

            {/* 联系表单 */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">快速留言</h4>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="您的名字"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  placeholder="您的邮箱"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <textarea
                  placeholder="留言内容"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  发送留言
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm">
              © 2024 刘艺政 博士. 版权所有 | 学术研究网站
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}