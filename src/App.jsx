import React, { useState, useEffect, useLayoutEffect } from 'react';
import WelcomePage from './components/WelcomePage';
import SignUpStep1 from './components/SignUpStep1';
import SignUpProgramSelection from './components/SignUpProgramSelection';
import RegistrationCompletePage from './components/RegistrationCompletePage';
import LoginPage from './components/LoginPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import ResetPasswordPage from './components/ResetPasswordPage';
import OtpVerificationPage from './components/OtpVerificationPage';
import PasswordResetSuccessPage from './components/PasswordResetSuccessPage';
import StudentDashboard from './components/StudentDashboard';
import StudentLearnPage from './components/StudentLearnPage';
import CoursesPage from './components/CoursesPage';
import LiveClassesPage from './components/LiveClassesPage';
import PracticePage from './components/PracticePage';
import ReadinessAssessmentsPage from './components/ReadinessAssessmentsPage';
import StudySchedulePage from './components/StudySchedulePage';
import FreeTutorialsPage from './components/FreeTutorialsPage';
import StudyPlanPage from './components/StudyPlanPage';
import MySpaceProfilePage from './components/MySpaceProfilePage';
import ExamIntroductionPage from './components/ExamIntroductionPage';
import AssessmentQuestionsPage from './components/AssessmentQuestionsPage';
import AssessmentResultsPage from './components/AssessmentResultsPage';
import AssessmentReviewDashboardPage from './components/AssessmentReviewDashboardPage';
import DedicatedReviewAnswersPage from './components/DedicatedReviewAnswersPage';
import EnrolledDashboard from './components/student/EnrolledDashboard';
import EnrollPage from './components/student/EnrollPage';
import CheckoutPage from './components/student/CheckoutPage';
import MedicalSurgicalPage from './components/student/MedicalSurgicalPage';
import LiveClassPage from './components/student/LiveClassPage';
import MyStudyPlanPage from './components/student/MyStudyPlanPage';
import StudyGuidesPage from './components/student/StudyGuidesPage';
import CourseProgressPage from './components/student/CourseProgressPage';
import LessonPage from './components/student/LessonPage';
import VideoLessonPage from './components/student/VideoLessonPage';
import ReadingLessonPage from './components/student/ReadingLessonPage';
import AudioLessonPage from './components/student/AudioLessonPage';
import TutorBoard from './components/tutor/TutorBoard';
import { TUTOR_PAGES } from './components/tutor/tutorMockData';
import { demoAuthService } from './services/authService';
import { getLatestAssessmentResult } from './services/assessmentService';

const THEME_STORAGE_KEY = 'canopedia_theme';

// Theme is a student setting, so sign-in pages and the Tutor Board always stay light.
const LIGHT_ONLY_ROUTES = [
  'welcome',
  'signup',
  'your-program',
  'registration-complete',
  'login',
  'forgot-password',
  'reset-password',
  'password-reset-success',
  'otp-verification',
];

/**
 * Canopedia Application Router
 * 
 * Supports:
 * - 'welcome': Public Initial Landing page
 * - 'signup': Step 1 of 3 (Personal Details)
 * - 'login': Sign in portal
 * - 'forgot-password': Password recovery flow
 * - 'dashboard': Student Dashboard
 * - 'courses': Available Courses page
 * - 'live-classes': Live Classes page
 * - 'practice': Practice & Assessment page
 */
export default function App() {
  const resolveRoute = () => {
    // Support both hash routes (#/your-program) and pathname routes (/your-program)
    const rawHash = window.location.hash.split('?')[0].replace(/^#\/?/, '').trim().toLowerCase();
    const rawPath = window.location.pathname.split('?')[0].replace(/^\/+|\/+$/g, '').trim().toLowerCase();
    const cleanRoute = (rawHash || rawPath).replace(/\/+$/, '');

    // Tutor Board (separate UI section): #/tutor, #/tutor/<page>
    if (cleanRoute === 'tutor' || cleanRoute.startsWith('tutor/')) {
      const tutorPage = cleanRoute.split('/')[1] || 'dashboard';
      return `tutor/${TUTOR_PAGES.includes(tutorPage) ? tutorPage : 'dashboard'}`;
    }

    // Direct match or normalize aliases
    if (
      cleanRoute === 'profile' ||
      cleanRoute === 'myspace' ||
      cleanRoute === 'my-space'
    ) {
      return 'profile';
    }
    if (
      cleanRoute === 'exam-introduction' ||
      cleanRoute === 'exam-intro' ||
      cleanRoute === 'examintroduction' ||
      cleanRoute === 'assessment-introduction' ||
      cleanRoute === 'assessment-intro' ||
      cleanRoute === 'start-assessment' ||
      cleanRoute === 'lesson-assessment' ||
      cleanRoute === 'assessment-instructions'
    ) {
      return 'exam-introduction';
    }
    if (
      cleanRoute === 'review-answers' ||
      cleanRoute === 'reviewanswers' ||
      cleanRoute === 'review_answers' ||
      cleanRoute === 'review-answer' ||
      cleanRoute === 'reviewanswer' ||
      cleanRoute === 'question-review' ||
      cleanRoute === 'questionreview' ||
      cleanRoute === 'questions-review' ||
      cleanRoute === 'detailed-review' ||
      cleanRoute === 'detailed-review-answers' ||
      cleanRoute === 'detailedreview' ||
      cleanRoute === 'answer-review' ||
      cleanRoute === 'answers-review' ||
      cleanRoute.startsWith('review-answers/') ||
      cleanRoute.startsWith('question-review/') ||
      cleanRoute.startsWith('detailed-review/') ||
      cleanRoute.endsWith('/review-answers') ||
      cleanRoute.endsWith('/review')
    ) {
      return 'review-answers';
    }
    if (
      cleanRoute === 'assessment-results' ||
      cleanRoute === 'assessmentresults' ||
      cleanRoute === 'assessment-review' ||
      cleanRoute === 'assessmentreview' ||
      cleanRoute === 'result-view' ||
      cleanRoute === 'resultview' ||
      cleanRoute === 'result_view' ||
      cleanRoute === 'view-result' ||
      cleanRoute === 'view-results' ||
      cleanRoute === 'viewresult' ||
      cleanRoute === 'viewresults' ||
      cleanRoute === 'review-results' ||
      cleanRoute === 'reviewresults' ||
      cleanRoute === 'results-review' ||
      cleanRoute === 'exam-results' ||
      cleanRoute === 'examresults' ||
      cleanRoute === 'results' ||
      cleanRoute === 'result' ||
      cleanRoute.startsWith('result-view/') ||
      cleanRoute.startsWith('assessment-results/') ||
      cleanRoute.startsWith('assessment-review/')
    ) {
      return 'assessment-results';
    }
    if (
      cleanRoute === 'assessment-complete' ||
      cleanRoute === 'assessmentcomplete' ||
      cleanRoute === 'completion' ||
      cleanRoute === 'exam-complete' ||
      cleanRoute === 'final-results' ||
      cleanRoute.startsWith('assessment-complete/')
    ) {
      return 'assessment-complete';
    }
    if (
      cleanRoute === 'assessment-questions' ||
      cleanRoute === 'exam-questions' ||
      cleanRoute === 'assessment-exam' ||
      cleanRoute === 'exam'
    ) {
      return 'assessment-questions';
    }
    if (
      cleanRoute === 'readiness-assessments' ||
      cleanRoute === 'readiness-assessment' ||
      cleanRoute === 'readiness' ||
      cleanRoute === 'assessment' ||
      cleanRoute === 'readinessassessments'
    ) {
      return 'readiness-assessments';
    }
    if (cleanRoute === 'practice' || cleanRoute === 'practise' || cleanRoute === 'self-assessment') {
      return 'practice';
    }
    if (
      cleanRoute === 'free-tutorials' ||
      cleanRoute === 'freetutorials' ||
      cleanRoute === 'free_tutorials' ||
      cleanRoute === 'tutorials'
    ) {
      return 'free-tutorials';
    }
    if (cleanRoute === 'study-plan' || cleanRoute === 'studyplan') {
      return 'study-plan';
    }
    if (cleanRoute === 'study-schedule' || cleanRoute === 'schedule') {
      return 'study-schedule';
    }
    if (cleanRoute === 'live-classes' || cleanRoute === 'liveclasses' || cleanRoute === 'live_classes' || cleanRoute === 'live') {
      return 'live-classes';
    }
    if (
      cleanRoute === 'all-courses' ||
      cleanRoute === 'allcourses' ||
      cleanRoute === 'courses/all' ||
      cleanRoute === 'learn/all-courses'
    ) {
      return 'all-courses';
    }
    if (cleanRoute === 'courses' || cleanRoute === 'learn') {
      return 'courses';
    }
    if (
      cleanRoute === 'registration-complete' ||
      cleanRoute === 'registrationcomplete' ||
      cleanRoute === 'signup-complete' ||
      cleanRoute === 'onboarding-complete' ||
      cleanRoute === 'signup/complete'
    ) {
      return 'registration-complete';
    }
    if (
      cleanRoute === 'your-program' ||
      cleanRoute === 'yourprogram' ||
      cleanRoute === 'signup-program' ||
      cleanRoute === 'select-program' ||
      cleanRoute === 'program-selection' ||
      cleanRoute === 'program' ||
      cleanRoute === 'signup/program' ||
      cleanRoute === 'onboarding/program'
    ) {
      return 'your-program';
    }
    if (cleanRoute === 'signup' || cleanRoute === 'sign-up' || cleanRoute === 'register') {
      return 'signup';
    }
    if (
      [
        'login',
        'forgot-password',
        'reset-password',
        'otp-verification',
        'password-reset-success',
        'dashboard',
      ].includes(cleanRoute)
    ) {
      return cleanRoute;
    }

    if (cleanRoute === 'fundamental' || cleanRoute === 'course-lesson') {
      return 'fundamentals';
    }

    // Student course, live class, plan and guide pages
    if (
      [
        'students-enroll',
        'checkout-advanced',
        'medical-surgical',
        'live-class',
        'class-recording',
        'my-study-plan',
        'study-guide',
        'course-progress',
        'fundamentals',
        'video-lesson',
        'reading-lesson',
        'audio-lesson',
      ].includes(cleanRoute)
    ) {
      return cleanRoute;
    }

    // Default to 'welcome' only when no route or root route is specified
    return 'welcome';
  };

  const [currentRoute, setCurrentRoute] = useState(resolveRoute);
  const [activeAssessmentContext, setActiveAssessmentContext] = useState(() => {
    try {
      const saved = sessionStorage.getItem('canopedia_active_assessment');
      return saved ? JSON.parse(saved) : { title: 'RECOGNITION PRACTICE', returnRoute: 'courses' };
    } catch {
      return { title: 'RECOGNITION PRACTICE', returnRoute: 'courses' };
    }
  });
  const [latestAssessmentResult, setLatestAssessmentResult] = useState(() =>
    getLatestAssessmentResult()
  );
  const [reviewQuestionIndex, setReviewQuestionIndex] = useState(0);
  const [resetContact, setResetContact] = useState('');
  const [signUpFormData, setSignUpFormData] = useState(() => {
    try {
      const saved = sessionStorage.getItem('canopedia_signup_draft');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const changeDarkMode = (isDark) => {
    setDarkMode(isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  const showDark =
    darkMode && !LIGHT_ONLY_ROUTES.includes(currentRoute) && !currentRoute.startsWith('tutor/');

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', showDark);
  }, [showDark]);

  const navigateTo = (route) => {
    setCurrentRoute(route);
    const targetHash = `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = `/${route}`;
    }
    window.scrollTo(0, 0);
  };

  const handleOpenExamIntroduction = (context = {}) => {
    const nextContext = {
      assessmentId: context.assessmentId || null,
      title: context.title || 'RECOGNITION PRACTICE',
      returnRoute: context.returnRoute || currentRoute || 'courses',
      questions: context.questions || null,
      resetSession: true,
      sessionId: Date.now(),
    };
    setActiveAssessmentContext(nextContext);
    try {
      sessionStorage.setItem('canopedia_active_assessment', JSON.stringify(nextContext));
      sessionStorage.removeItem('canopedia_ngn_exam_answers');
      sessionStorage.removeItem('canopedia_ngn_exam_flags');
    } catch {
      // ignore storage errors
    }
    navigateTo('exam-introduction');
  };

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const resolved = resolveRoute();
      if (
        resolved === 'assessment-results' ||
        resolved === 'assessment-complete' ||
        resolved === 'review-answers'
      ) {
        const stored = getLatestAssessmentResult();
        if (stored) {
          setLatestAssessmentResult(stored);
        }
      }
      setCurrentRoute(resolved);
    };

    window.addEventListener('hashchange', syncRouteFromLocation);
    window.addEventListener('popstate', syncRouteFromLocation);

    const initialResolved = resolveRoute();
    if (!window.location.hash || window.location.hash === '#/' || window.location.hash === '#') {
      window.history.replaceState(null, '', `#/${initialResolved}`);
    }

    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation);
      window.removeEventListener('popstate', syncRouteFromLocation);
    };
    // No dependency list: re-subscribe each render so the listener always knows the current routes.
  });

  const studentNav = {
    onNavigateHome: () => navigateTo('dashboard'),
    onNavigateCourses: () => navigateTo('courses'),
    onNavigatePractice: () => navigateTo('practice'),
    onNavigateLiveClasses: () => navigateTo('live-classes'),
    onNavigateStudySchedule: () => navigateTo('study-schedule'),
    onNavigateProfile: () => navigateTo('profile'),
  };

  // Steps of the Fundamentals lesson; the quiz uses the existing assessment flow.
  const lessonNav = {
    onOpenCourse: () => navigateTo('course-progress'),
    onOpenLesson: () => navigateTo('fundamentals'),
    onOpenItem: (item) => {
      if (item === 'quiz') handleOpenExamIntroduction({ title: 'RECOGNITION PRACTICE', returnRoute: 'fundamentals' });
      else navigateTo(`${item}-lesson`);
    },
  };

  return (
    <main>
      {/* 1. Welcome Page */}
      {currentRoute === 'welcome' && (
        <WelcomePage
          onGetStarted={() => navigateTo('signup')}
          onLogin={() => navigateTo('login')}
        />
      )}

      {/* 2. Sign Up Page (Step 1: Personal Details) */}
      {currentRoute === 'signup' && (
        <SignUpStep1
          initialData={signUpFormData}
          onBack={() => navigateTo('welcome')}
          onContinue={(data) => {
            setSignUpFormData(data);
            try {
              sessionStorage.setItem('canopedia_signup_draft', JSON.stringify(data));
            } catch {
              // ignore storage errors
            }
            navigateTo('your-program');
          }}
        />
      )}

      {/* 2b. Sign Up Program Selection (Your Program) */}
      {currentRoute === 'your-program' && (
        <SignUpProgramSelection
          initialProgram={signUpFormData?.program || 'NCLEX-RN'}
          onBack={() => navigateTo('signup')}
          onComplete={(selectedProgram) => {
            const updatedData = { ...(signUpFormData || {}), program: selectedProgram };
            setSignUpFormData(updatedData);
            try {
              sessionStorage.removeItem('canopedia_signup_draft');
            } catch {
              // ignore storage errors
            }
            demoAuthService.registerUserWithProgram(updatedData, selectedProgram);
            navigateTo('registration-complete');
          }}
        />
      )}

      {/* 2c. Registration Complete Page */}
      {currentRoute === 'registration-complete' && (
        <RegistrationCompletePage
          onBack={() => navigateTo('your-program')}
          onGoToDashboard={() => {
            navigateTo('dashboard');
          }}
        />
      )}

      {/* 3. Login Page */}
      {currentRoute === 'login' && (
        <LoginPage
          onBack={() => navigateTo('welcome')}
          onCreateAccount={() => navigateTo('signup')}
          onForgotPassword={() => navigateTo('forgot-password')}
          onLoginSuccess={() => {
            navigateTo('dashboard');
          }}
        />
      )}

      {/* 4. Forgot Password Page */}
      {currentRoute === 'forgot-password' && (
        <ForgotPasswordPage
          onBackToSignIn={() => navigateTo('login')}
          onResetCodeSent={(contact) => {
            setResetContact(contact || '');
            navigateTo('otp-verification');
          }}
        />
      )}

      {/* 4b. Reset Password Page (UI Only) */}
      {currentRoute === 'reset-password' && (
        <ResetPasswordPage
          onBackToLogin={() => navigateTo('login')}
          onResetSuccess={() => navigateTo('password-reset-success')}
        />
      )}

      {/* 4d. Password Reset Success Page (UI Only) */}
      {currentRoute === 'password-reset-success' && (
        <PasswordResetSuccessPage onBackToSignIn={() => navigateTo('login')} />
      )}

      {/* 4c. OTP Verification Page (UI Only) */}
      {currentRoute === 'otp-verification' && (
        <OtpVerificationPage
          contact={resetContact}
          onBack={() => navigateTo('forgot-password')}
          onVerifySuccess={() => navigateTo('reset-password')}
        />
      )}

      {/* 5. Student Dashboard: enrolled students get their course home, new students the starter one */}
      {currentRoute === 'dashboard' && demoAuthService.isEnrolled() && (
        <EnrolledDashboard
          nav={studentNav}
          hasExamResult={Boolean(latestAssessmentResult)}
          onOpenCourse={lessonNav.onOpenCourse}
          onOpenActivity={() => navigateTo('my-study-plan')}
          onOpenGuides={() => navigateTo('study-guide')}
          onOpenTutorials={() => navigateTo('free-tutorials')}
          onOpenResults={() => navigateTo('assessment-results')}
          onReviewAnswers={() => {
            setReviewQuestionIndex(0);
            navigateTo('review-answers');
          }}
        />
      )}
      {currentRoute === 'dashboard' && !demoAuthService.isEnrolled() && (
        <StudentDashboard
          onEnroll={() => navigateTo('students-enroll')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateReadiness={() => navigateTo('readiness-assessments')}
          onNavigateProfile={() => navigateTo('profile')}
          onStartAssessment={handleOpenExamIntroduction}
          onViewResults={(backendResult) => {
            if (backendResult) {
              setLatestAssessmentResult(backendResult);
            }
            navigateTo('assessment-results');
          }}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}

      {/* 6. Default Student Learn Landing Page */}
      {currentRoute === 'courses' && (
        <StudentLearnPage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
          onSeeAllCourses={() => navigateTo('all-courses')}
          onOpenFundamentals={lessonNav.onOpenLesson}
          onEnroll={() => navigateTo('students-enroll')}
        />
      )}

      {/* 6b. All Courses Page (Opened via "See All Courses") */}
      {currentRoute === 'all-courses' && (
        <CoursesPage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
          onBackToLearn={() => navigateTo('courses')}
          onEnroll={() => navigateTo('students-enroll')}
          onStartAssessment={handleOpenExamIntroduction}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}

      {/* 7. Live Classes Page */}
      {currentRoute === 'live-classes' && (
        <LiveClassesPage
          onJoinClass={() => navigateTo('live-class')}
          onViewClass={() => navigateTo('class-recording')}
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateProfile={() => navigateTo('profile')}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}

      {/* 8. Practice Page */}
      {currentRoute === 'practice' && (
        <PracticePage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateReadiness={() => navigateTo('readiness-assessments')}
          onNavigateProfile={() => navigateTo('profile')}
          onStartAssessment={handleOpenExamIntroduction}
          onViewResults={(backendResult) => {
            if (backendResult) {
              setLatestAssessmentResult(backendResult);
            }
            navigateTo('assessment-results');
          }}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}

      {/* 9. Readiness Assessments Page */}
      {currentRoute === 'readiness-assessments' && (
        <ReadinessAssessmentsPage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
          onStartAssessment={handleOpenExamIntroduction}
          onViewResults={(backendResult) => {
            if (backendResult) {
              setLatestAssessmentResult(backendResult);
            }
            navigateTo('assessment-results');
          }}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}

      {/* 9b. Exam Introduction Page */}
      {currentRoute === 'exam-introduction' && (
        <ExamIntroductionPage
          onStartAssessment={() => navigateTo('assessment-questions')}
          onBackToLesson={() => navigateTo(activeAssessmentContext?.returnRoute || 'courses')}
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
        />
      )}

      {/* 9c. Assessment Questions Page */}
      {currentRoute === 'assessment-questions' && (
        <AssessmentQuestionsPage
          assessmentTitle={activeAssessmentContext?.title || 'NCLEX-RN PRACTICE'}
          assessmentContext={activeAssessmentContext}
          onSubmitAssessment={(resultRecord) => {
            setLatestAssessmentResult(resultRecord);
            navigateTo('assessment-complete');
          }}
          onBackToLesson={() => navigateTo(activeAssessmentContext?.returnRoute || 'courses')}
          onExitToDashboard={() => navigateTo('dashboard')}
        />
      )}

      {/* 9d. Assessment Completion Summary Page ("You nailed it!") */}
      {currentRoute === 'assessment-complete' && (
        <AssessmentResultsPage
          resultData={latestAssessmentResult}
          resultId={latestAssessmentResult?.resultId}
          onReviewAnswers={(startIdx = 0) => {
            const refreshed = getLatestAssessmentResult() || latestAssessmentResult;
            if (refreshed) setLatestAssessmentResult(refreshed);
            setReviewQuestionIndex(typeof startIdx === 'number' ? startIdx : 0);
            navigateTo('review-answers');
          }}
          onViewResults={() => {
            const refreshed = getLatestAssessmentResult() || latestAssessmentResult;
            if (refreshed) setLatestAssessmentResult(refreshed);
            navigateTo('assessment-results');
          }}
          onPracticeWeakAreas={(weakQuestions) => {
            const weakContext = {
              title: 'WEAK AREAS PRACTICE',
              returnRoute:
                latestAssessmentResult?.returnRoute ||
                activeAssessmentContext?.returnRoute ||
                'courses',
              questions: weakQuestions,
              resetSession: true,
              sessionId: Date.now(),
            };
            setActiveAssessmentContext(weakContext);
            try {
              sessionStorage.setItem('canopedia_active_assessment', JSON.stringify(weakContext));
              sessionStorage.removeItem('canopedia_ngn_exam_answers');
              sessionStorage.removeItem('canopedia_ngn_exam_flags');
            } catch {
              // ignore storage errors
            }
            navigateTo('assessment-questions');
          }}
          onReturnToLesson={() =>
            navigateTo(
              latestAssessmentResult?.returnRoute ||
              activeAssessmentContext?.returnRoute ||
              'courses'
            )
          }
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
        />
      )}

      {/* 9e. Assessment Results & Question Review Dashboard Page */}
      {currentRoute === 'assessment-results' && (
        <AssessmentReviewDashboardPage
          resultData={latestAssessmentResult}
          resultId={latestAssessmentResult?.resultId}
          onOpenDetailedReview={(questionIdx = 0) => {
            const refreshed = getLatestAssessmentResult() || latestAssessmentResult;
            if (refreshed) setLatestAssessmentResult(refreshed);
            setReviewQuestionIndex(typeof questionIdx === 'number' ? questionIdx : 0);
            navigateTo('review-answers');
          }}
          onReturnToAssessments={() =>
            navigateTo(
              latestAssessmentResult?.returnRoute === 'readiness-assessments'
                ? 'readiness-assessments'
                : latestAssessmentResult?.returnRoute || 'readiness-assessments'
            )
          }
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateReadiness={() => navigateTo('readiness-assessments')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
        />
      )}

      {/* 9f. Dedicated Detailed Review Answers Page (One Question at a Time) */}
      {currentRoute === 'review-answers' && (
        <DedicatedReviewAnswersPage
          resultData={latestAssessmentResult}
          resultId={latestAssessmentResult?.resultId}
          initialQuestionIndex={reviewQuestionIndex}
          onBackToResults={() => navigateTo('assessment-results')}
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
        />
      )}

      {/* 10b. Study Schedule Page (UI Only) */}
      {currentRoute === 'study-schedule' && (
        <StudySchedulePage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
        />
      )}

      {/* 10c. Free Tutorials Page (UI Only) */}
      {currentRoute === 'free-tutorials' && (
        <FreeTutorialsPage nav={studentNav} />
      )}

      {/* 10d. Study Plan Page (UI Only) */}
      {currentRoute === 'study-plan' && (
        <StudyPlanPage
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onNavigateProfile={() => navigateTo('profile')}
          onConfigureStudyPlan={() => navigateTo('my-study-plan')}
        />
      )}

      {/* 10e. Student course, live class, plan and guide pages (UI only, mock data) */}
      {currentRoute === 'students-enroll' && (
        <EnrollPage
          nav={studentNav}
          onEnroll={() => navigateTo('checkout-advanced')}
          onExploreSyllabus={() => navigateTo('medical-surgical')}
        />
      )}
      {currentRoute === 'checkout-advanced' && (
        <CheckoutPage
          nav={studentNav}
          onBackToCourse={() => navigateTo('students-enroll')}
          onPay={() => {
            demoAuthService.markEnrolled();
            navigateTo('medical-surgical');
          }}
        />
      )}
      {currentRoute === 'medical-surgical' && (
        <MedicalSurgicalPage
          nav={studentNav}
          onViewProgress={lessonNav.onOpenCourse}
          onOpenLesson={lessonNav.onOpenLesson}
        />
      )}
      {currentRoute === 'course-progress' && (
        <CourseProgressPage
          nav={studentNav}
          onOpenCourse={() => navigateTo('medical-surgical')}
          onOpenLesson={lessonNav.onOpenLesson}
          onOpenGuides={() => navigateTo('study-guide')}
        />
      )}
      {currentRoute === 'fundamentals' && (
        <LessonPage nav={studentNav} onBack={lessonNav.onOpenCourse} onOpenItem={lessonNav.onOpenItem} />
      )}
      {currentRoute === 'video-lesson' && (
        <VideoLessonPage nav={studentNav} onBack={lessonNav.onOpenLesson} onOpenItem={lessonNav.onOpenItem} />
      )}
      {currentRoute === 'reading-lesson' && <ReadingLessonPage nav={studentNav} {...lessonNav} />}
      {currentRoute === 'audio-lesson' && <AudioLessonPage nav={studentNav} {...lessonNav} />}
      {currentRoute === 'live-class' && <LiveClassPage nav={studentNav} />}
      {currentRoute === 'class-recording' && (
        <LiveClassPage nav={studentNav} completed onOpenMaterials={() => navigateTo('study-guide')} />
      )}
      {currentRoute === 'my-study-plan' && <MyStudyPlanPage nav={studentNav} />}
      {currentRoute === 'study-guide' && <StudyGuidesPage nav={studentNav} />}

      {/* 11. Tutor Board (UI only, mock data) */}
      {currentRoute.startsWith('tutor/') && (
        <TutorBoard
          page={currentRoute.split('/')[1]}
          onNavigate={(tutorPage) => navigateTo(`tutor/${tutorPage}`)}
          onSignOut={() => navigateTo('login')}
        />
      )}

      {/* 10. My Space - Profile Page */}
      {currentRoute === 'profile' && (
        <MySpaceProfilePage
          darkMode={darkMode}
          onDarkModeChange={changeDarkMode}
          onNavigateHome={() => navigateTo('dashboard')}
          onNavigateCourses={() => navigateTo('courses')}
          onNavigatePractice={() => navigateTo('practice')}
          onNavigateLiveClasses={() => navigateTo('live-classes')}
          onLogout={() => {
            demoAuthService.logout();
            navigateTo('welcome');
          }}
        />
      )}
    </main>
  );
}



