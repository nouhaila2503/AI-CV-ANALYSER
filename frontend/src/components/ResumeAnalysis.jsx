import { CheckCircle, XCircle, Award, Target, Briefcase, BookOpen, ArrowLeft } from 'lucide-react';

function ResumeAnalysis({ analysisData, onBack }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-secondary';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getLevelColor = (level) => {
    if (level === 'Experienced') return 'bg-warning text-white';
    if (level === 'Intermediate') return 'bg-secondary text-white';
    return 'bg-danger text-white';
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary hover:text-blue-900 font-semibold"
      >
        <ArrowLeft className="w-5 h-5" />
        Upload New Resume
      </button>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-primary mb-6">Resume Analysis</h2>
        
        {/* Basic Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Basic Information</h3>
            <div className="space-y-2">
              <p><span className="font-semibold">Name:</span> {analysisData.name}</p>
              <p><span className="font-semibold">Email:</span> {analysisData.email}</p>
              {analysisData.mobile_number && (
                <p><span className="font-semibold">Contact:</span> {analysisData.mobile_number}</p>
              )}
              <p><span className="font-semibold">Pages:</span> {analysisData.no_of_pages}</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Assessment</h3>
            <div className="space-y-3">
              <div>
                <span className="font-semibold">Level: </span>
                <span className={`px-3 py-1 rounded-full text-sm ${getLevelColor(analysisData.user_level)}`}>
                  {analysisData.user_level}
                </span>
              </div>
              {analysisData.predicted_field && (
                <div>
                  <span className="font-semibold">Predicted Field: </span>
                  <span className="text-primary font-semibold">{analysisData.predicted_field}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Resume Score */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-6 h-6" />
            Resume Score
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-gray-200 rounded-full h-8">
              <div
                className={`h-8 rounded-full flex items-center justify-end pr-4 text-white font-bold transition-all ${
                  analysisData.resume_score >= 80 ? 'bg-secondary' :
                  analysisData.resume_score >= 60 ? 'bg-warning' : 'bg-danger'
                }`}
                style={{ width: `${analysisData.resume_score}%` }}
              >
                {analysisData.resume_score}%
              </div>
            </div>
            <span className={`text-3xl font-bold ${getScoreColor(analysisData.resume_score)}`}>
              {analysisData.resume_score}/100
            </span>
          </div>
        </div>

        {/* Resume Tips */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6" />
            Resume Tips
          </h3>
          <div className="space-y-3">
            {analysisData.resume_tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                {tip.status === 'good' ? (
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                )}
                <p className={tip.status === 'good' ? 'text-secondary' : 'text-gray-700'}>
                  {tip.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Skills */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Briefcase className="w-6 h-6" />
            Your Current Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysisData.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-primary rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Skills */}
        {analysisData.recommended_skills.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target className="w-6 h-6" />
              Recommended Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysisData.recommended_skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-secondary rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-600">
              💡 Adding these skills will boost your chances of getting hired!
            </p>
          </div>
        )}
      </div>

      {/* Recommended Courses */}
      {analysisData.recommended_courses.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            Recommended Courses
          </h3>
          <div className="space-y-3">
            {analysisData.recommended_courses.map((course, index) => (
              <a
                key={index}
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all"
              >
                <span className="font-semibold text-primary">({index + 1}) {course.name}</span>
                <span className="text-gray-500 text-sm ml-2">→ Click to view</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalysis;
