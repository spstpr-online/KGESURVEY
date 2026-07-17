import React, { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';

interface SurveyData {
  studentName: string;
  studentGender: string;
  gradeLevel: string;
  subGrade: string;
  teacherName: string;
  parentName: string;
  ratings: { [key: number]: number };
  additionalComments: string;
}

function App() {
  const [survey, setSurvey] = useState<SurveyData>({
    studentName: '',
    studentGender: '',
    gradeLevel: '',
    subGrade: '',
    teacherName: '',
    parentName: '',
    ratings: {},
    additionalComments: '',
  });

  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const questions = [
    'តើការបង្រៀនរបស់លោកគ្រូ-អ្នកគ្រូ មាតាបិតាសិស្ស/អាណាព្យាបាលពេញចិត្តដែរឬទេ?',
    'ចំពោះចំណេះដឹងរបស់បុត្រធីតា តើទទួលបានការអភិវឌ្ឍសមស្របដែរឬទេ?',
    'ចំពោះកិច្ចការផ្ទះ ឬមេរៀន តើលោកគ្រូ-អ្នកគ្រូបានផ្តល់ជូនទៅសិស្សគ្រប់គ្នាដែរឬទេ?',
    'តើអ្វីដែលលោកអ្នកពេញចិត្តខ្លាំងចំពោះគ្រូបន្ទុកថ្នាក់ ឬគ្រូបង្រៀន?',
    'នៅក្នុងមួយឆ្នាំសិក្សានេះ តើបុត្រធីតារបស់អ្នកមានការរីកចម្រើនខ្លាំងដែរឬទេ?',
    'តើការទំនាក់ទំនងរវាងគ្រូបន្ទុកថ្នាក់ ជាមួយអាណាព្យាបាលសិស្សមានភាពល្អប្រសើរដែរឬទេ?',
    'តើគ្រូបន្ទុកថ្នាក់បានរាយការណ៍ ឬជម្រាបជូនអំពីលទ្ធផលសិក្សារបស់សិស្សច្បាស់លាស់ដែរឬទេ?',
    'តើលោកគ្រូ-អ្នកគ្រូបានបង្ហោះរូបភាព និងសកម្មភាពសិក្សារបស់សិស្សក្នុងគ្រុបបានទៀងទាត់ដែរឬទេ?',
    'តើមាតាបិតា/អាណាព្យាបាលពេញចិត្តនឹងឱ្យកូនៗចូលរួមធ្វើសកម្មភាពបំណិនជីវិតដែរឬទេ?',
    'តើមាតាបិតាអាណាព្យាបាលសិស្សមានអ្វីសំណូមពរមកកាន់សាលារៀន ឬក៏គ្រូបន្ទុកថ្នាក់ដែរឬទេ?',
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setAnalysis('');

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ survey }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze survey');
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (questionIndex: number, rating: number) => {
    setSurvey({
      ...survey,
      ratings: {
        ...survey.ratings,
        [questionIndex + 1]: rating,
      },
    });
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h1 className="text-3xl font-bold text-center text-indigo-900 mb-2">
              សាលារៀនសុវណ្ណភូមិ
            </h1>
            <h2 className="text-xl text-center text-gray-600 mb-8">
              កម្រងសំណួរស្ទង់មតិអាណាព្យាបាលសិស្ស
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Student Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ឈ្មោះសិស្ស / Student Name
                  </label>
                  <input
                    type="text"
                    value={survey.studentName}
                    onChange={(e) => setSurvey({ ...survey, studentName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ភេទ / Gender
                  </label>
                  <select
                    value={survey.studentGender}
                    onChange={(e) => setSurvey({ ...survey, studentGender: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  >
                    <option value="">ជ្រើសរើស...</option>
                    <option value="ប្រុស">ប្រុស / Male</option>
                    <option value="ស្រី">ស្រី / Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    កម្រិតថ្នាក់ / Grade Level
                  </label>
                  <select
                    value={survey.gradeLevel}
                    onChange={(e) => setSurvey({ ...survey, gradeLevel: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  >
                    <option value="">ជ្រើសរើស...</option>
                    <option value="មតេយ្យ">មតេយ្យ / Kindergarten</option>
                    <option value="បឋមសិក្សា">បឋមសិក្សា / Primary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ថ្នាក់ / Class
                  </label>
                  <input
                    type="text"
                    value={survey.subGrade}
                    onChange={(e) => setSurvey({ ...survey, subGrade: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ឈ្មោះគ្រូបន្ទុកថ្នាក់ / Teacher Name
                  </label>
                  <input
                    type="text"
                    value={survey.teacherName}
                    onChange={(e) => setSurvey({ ...survey, teacherName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ឈ្មោះអាណាព្យាបាល / Parent Name
                  </label>
                  <input
                    type="text"
                    value={survey.parentName}
                    onChange={(e) => setSurvey({ ...survey, parentName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Rating Questions */}
              <div className="space-y-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-800">សំណួរវាយតម្លៃ</h3>
                {questions.map((question, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-800 mb-3">
                      {index + 1}. {question}
                    </p>
                    <div className="flex gap-4">
                      {[1, 2, 3].map((rating) => (
                        <label key={rating} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name={`rating-${index}`}
                            value={rating}
                            checked={survey.ratings[index + 1] === rating}
                            onChange={() => handleRatingChange(index, rating)}
                            className="mr-2"
                            required
                          />
                          <span className="text-sm">
                            {rating === 1 && 'មិនពេញចិត្ត'}
                            {rating === 2 && 'ពេញចិត្ត'}
                            {rating === 3 && 'ពេញចិត្តណាស់'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Comments */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  មតិយោបល់បន្ថែម / Additional Comments
                </label>
                <textarea
                  value={survey.additionalComments}
                  onChange={(e) => setSurvey({ ...survey, additionalComments: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'កំពុងវិភាគ...' : 'ដាក់ស្នើ / Submit'}
              </button>
            </form>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Analysis Results */}
          {analysis && (
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-2xl font-bold text-indigo-900 mb-4">
                លទ្ធផលវិភាគ / Analysis Results
              </h2>
              <div className="prose prose-indigo max-w-none">
                <div className="whitespace-pre-wrap text-gray-700">{analysis}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <SpeedInsights />
    </>
  );
}

export default App;
