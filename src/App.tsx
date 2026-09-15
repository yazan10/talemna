import React, { useState, useEffect } from 'react';
import { CourseTier, CourseData, CurrencyCode, PlatformCategory, CertificateRecord } from './types';
import { COURSES } from './data/coursesData';
import { GlobalNav } from './components/GlobalNav';
import { MobileDrawerNav } from './components/MobileDrawerNav';
import { SubNav } from './components/SubNav';
import { HeroTile } from './components/HeroTile';
import { HeroVideoSection } from './components/HeroVideoSection';
import { StatsCounterSection } from './components/StatsCounterSection';
import { FundamentalsCourseSection } from './components/FundamentalsCourseSection';
import { SupportedDevicesShowcase } from './components/SupportedDevicesShowcase';
import { SoftwareWorkbenchSimulator } from './components/SoftwareWorkbenchSimulator';
import { ToolsAndBoxesShowcase } from './components/ToolsAndBoxesShowcase';
import { CertificatesManagerSection } from './components/CertificatesManagerSection';
import { CertificateViewerModal } from './components/CertificateViewerModal';
import { GenerateCertificateModal } from './components/GenerateCertificateModal';
import { InstructorAuthoritySection } from './components/InstructorAuthoritySection';
import { PostsSection } from './components/PostsSection';
import { PostsModal } from './components/PostsModal';
import { StudentReviewsAndCertificates } from './components/StudentReviewsAndCertificates';
import { AddReviewModal } from './components/AddReviewModal';
import { ConsultationModal } from './components/ConsultationModal';
import { CustomCourseModal } from './components/CustomCourseModal';
import { SupportPortalModal } from './components/SupportPortalModal';
import { TechnicalSupportSection } from './components/TechnicalSupportSection';
import { DownloadsModal } from './components/DownloadsModal';
import { InitialSplashToast } from './components/InitialSplashToast';
import { BootLoadingScreen } from './components/BootLoadingScreen';
import { ChipTransitionLoader } from './components/ChipTransitionLoader';
import { HomeSearchSection } from './components/HomeSearchSection';
import { AdminApp } from './components/AdminApp';
import { useScrollReveal } from './components/ScrollReveal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingEnrollmentBar } from './components/FloatingEnrollmentBar';
import { CourseConfiguratorModal } from './components/CourseConfiguratorModal';
import { SyllabusModal } from './components/SyllabusModal';
import { VideoPreviewModal } from './components/VideoPreviewModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { StudentPortalModal } from './components/StudentPortalModal';
import { MobileAppBottomBar } from './components/MobileAppBottomBar';
import { AppDownloadShowcase } from './components/AppStoreButtons';
import { MyAppsSection } from './components/MyAppsSection';
import { MaintenanceScreen } from './components/MaintenanceScreen';
import { CyberLockdownScreen } from './components/CyberLockdownScreen';
import { NotFoundScreen } from './components/NotFoundScreen';
import { initCyberSecurityShield } from './utils/cyberDefense';
import { localDb } from './db/localDatabase';
import { Bell, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTrack, setActiveTrack] = useState<CourseTier>('comprehensive');
  const [platformFilter, setPlatformFilter] = useState<PlatformCategory>('all');
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>('ILS');

  // Navigation Drawers & Modals
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedCheckoutTrack, setSelectedCheckoutTrack] = useState<CourseTier>('comprehensive');
  
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
  const [selectedSyllabusCourse, setSelectedSyllabusCourse] = useState<CourseData | null>(COURSES[1] || COURSES[0]);

  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Student Portal & Attendance Modal
  const [studentPortalOpen, setStudentPortalOpen] = useState(false);
  const [studentPortalId, setStudentPortalId] = useState<string | undefined>(undefined);
  const [initialAttendanceSessionId, setInitialAttendanceSessionId] = useState<string | undefined>(undefined);

  // Posts / Blog Modal
  const [postsModalOpen, setPostsModalOpen] = useState(false);
  const [activePostId, setActivePostId] = useState<string | undefined>(undefined);

  // Support Portal & Downloads Modal
  const [supportPortalOpen, setSupportPortalOpen] = useState(false);
  const [downloadsModalOpen, setDownloadsModalOpen] = useState(false);

  // Certificate Modals
  const [selectedCertForView, setSelectedCertForView] = useState<CertificateRecord | null>(null);
  const [certViewerOpen, setCertViewerOpen] = useState(false);
  const [certGenerateOpen, setCertGenerateOpen] = useState(false);

  // Consultation & Custom Course Modals
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [customCourseOpen, setCustomCourseOpen] = useState(false);
  const [addReviewOpen, setAddReviewOpen] = useState(false);

  // Admin Security & Dashboard (Password: yaz@#5Y)
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Security Threat Lockdown & 404 State
  const [cyberThreatDetected, setCyberThreatDetected] = useState(false);
  const [threatDetails, setThreatDetails] = useState({ reason: '', payload: '' });
  const [is404Route, setIs404Route] = useState(false);

  // Re-render key when database is updated
  const [dataVersion, setDataVersion] = useState(0);
  const handleDataChanged = () => setDataVersion((v) => v + 1);

  // Synchronize with shared cloud database on load, focus, and periodic background cycle
  useEffect(() => {
    const doSync = () => {
      localDb.syncWithCloudBackend().then((res) => {
        if (res.updated) {
          handleDataChanged();
        }
      }).catch(() => {});
    };

    doSync();

    // Auto sync on tab focus or visibility return
    const handleFocus = () => {
      if (document.visibilityState === 'visible') {
        doSync();
      }
    };

    // Periodic background sync cycle (every 15s) so all devices remain perfectly in sync
    const syncInterval = setInterval(doSync, 15000);

    const handleCloudUpdate = () => {
      handleDataChanged();
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);
    window.addEventListener('yazan-cloud-db-updated', handleCloudUpdate);

    return () => {
      clearInterval(syncInterval);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
      window.removeEventListener('yazan-cloud-db-updated', handleCloudUpdate);
    };
  }, []);

  // Boot loading screen state — homepage renders only AFTER boot completes,
  // so entrance animations (RevealText) don't fire behind the loading screen.
  const [bootLoading, setBootLoading] = useState(true);

  // Scroll-reveal animations container (activates .scroll-reveal elements on scroll)
  // NOTE: hook must run unconditionally at the top level of the component.
  const mainRef = useScrollReveal<HTMLDivElement>();

  // Chip loader overlay state (shown when switching between course tracks)
  const [switchingTrack, setSwitchingTrack] = useState<CourseTier | null>(null);

  // Separate standalone admin page (?admin=1) — completely isolated from user site
  const [isAdminPage, setIsAdminPage] = useState(false);

  // System Settings & Maintenance Mode
  const systemSettings = localDb.getSettings();

  // Initialize Cyber Security Shield
  useEffect(() => {
    const cleanup = initCyberSecurityShield();

    const handleThreat = (e: any) => {
      const detail = e.detail || {};
      setThreatDetails({
        reason: detail.reason || 'محاولة فحص شفرة المصدر أو تنفيذ أوامر غير مصرح بها',
        payload: detail.payload || '',
      });
      setCyberThreatDetected(true);
    };

    window.addEventListener('cyber-threat-detected', handleThreat);
    return () => {
      cleanup();
      window.removeEventListener('cyber-threat-detected', handleThreat);
    };
  }, []);

  // Read URL query params on launch for direct short links
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get('p');
      const sessionParam = params.get('session') || params.get('attendance');
      const certParam = params.get('cert');
      const studentParam = params.get('student') || params.get('s');
      const postParam = params.get('post');
      const examParam = params.get('exam');
      const trackParam = params.get('track');
      const adminParam = params.get('admin');

      // Check 404 condition for unknown explicit p parameters
      const validPages = ['student', 'posts', 'support', 'consult', 'custom', 'admin', 'home', 'exam', 'certificates', 'attendance', 'downloads', 'download', 'tools', ''];
      if (pageParam && !validPages.includes(pageParam)) {
        setIs404Route(true);
        return;
      }

      if (examParam || pageParam === 'exam') {
        setStudentPortalOpen(true);
      } else if (sessionParam || pageParam === 'attendance') {
        if (sessionParam) setInitialAttendanceSessionId(sessionParam);
        setStudentPortalOpen(true);
      } else if (pageParam === 'student' || studentParam) {
        if (studentParam) setStudentPortalId(studentParam);
        setStudentPortalOpen(true);
      } else if (pageParam === 'posts' || postParam) {
        if (postParam) setActivePostId(postParam);
        setPostsModalOpen(true);
      } else if (pageParam === 'support') {
        setSupportPortalOpen(true);
      } else if (pageParam === 'downloads' || pageParam === 'download' || pageParam === 'tools') {
        setDownloadsModalOpen(true);
      } else if (pageParam === 'consult') {
        setConsultationOpen(true);
      } else if (pageParam === 'custom') {
        setCustomCourseOpen(true);
      }

      // Separate standalone admin page: ?admin=1 (isolated from user site)
      if (pageParam === 'admin' || adminParam === '1' || adminParam === 'true' || adminParam === 'yaz') {
        setIsAdminPage(true);
        return;
      }

      if (certParam) {
        const foundCert = localDb.findCertificateByCode(certParam);
        if (foundCert) {
          setSelectedCertForView(foundCert);
          setCertViewerOpen(true);
        }
      }

      if (trackParam) {
        const validTrack = COURSES.find((c) => c.id === trackParam);
        if (validTrack) {
          setActiveTrack(validTrack.id);
          setSelectedSyllabusCourse(validTrack);
        }
      }
    }
  }, []);

  const currentActiveCourse = COURSES.find(c => c.id === activeTrack) || COURSES[1] || COURSES[0];

  const handleOpenCheckout = (trackId: CourseTier = 'comprehensive') => {
    setSelectedCheckoutTrack(trackId);
    setActiveTrack(trackId);
    setCheckoutModalOpen(true);
  };

  const handleOpenSyllabus = (course: CourseData = currentActiveCourse) => {
    setSelectedSyllabusCourse(course);
    setSyllabusModalOpen(true);
  };

  const handleSelectTrack = (trackId: CourseTier) => {
    setActiveTrack(trackId);
    const found = COURSES.find(c => c.id === trackId);
    if (found) {
      setSelectedSyllabusCourse(found);
    }
    // Show chip transition loader briefly when switching course tracks
    if (!switchingTrack) {
      setSwitchingTrack(trackId);
      window.setTimeout(() => setSwitchingTrack(null), 1500);
    }
  };

  const handleOpenCertViewer = (cert: CertificateRecord) => {
    setSelectedCertForView(cert);
    setCertViewerOpen(true);
  };

  const handleOpenCertByCode = (certCode: string) => {
    const cert = localDb.findCertificateByCode(certCode);
    if (cert) {
      setSelectedCertForView(cert);
      setCertViewerOpen(true);
    }
  };

  const handleOpenDemoCert = () => {
    const defaultCert = localDb.getCertificates()[0];
    if (defaultCert) {
      setSelectedCertForView(defaultCert);
      setCertViewerOpen(true);
    }
  };

  const handleTriggerAdminAccess = () => {
    if (isAdminAuthenticated) {
      setAdminDashboardOpen(true);
    } else {
      setAdminAuthOpen(true);
    }
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminAuthenticated(true);
    setAdminAuthOpen(false);
    setAdminDashboardOpen(true);
  };

  // 0. Standalone admin page — completely isolated from the user site
  if (isAdminPage) {
    return <AdminApp />;
  }

  // 1. Render Cyber Security Lockdown Screen if breach attempted
  if (cyberThreatDetected) {
    return (
      <CyberLockdownScreen
        threatDetails={threatDetails}
        onReset={() => setCyberThreatDetected(false)}
      />
    );
  }

  // 2. Render 404 Not Found Page if invalid route is requested
  if (is404Route) {
    return (
      <NotFoundScreen
        onGoHome={() => {
          setIs404Route(false);
          if (typeof window !== 'undefined') {
            window.history.pushState({}, '', window.location.pathname);
          }
        }}
      />
    );
  }

  // 3. Render System Maintenance Screen if enabled in Admin Dashboard
  if (systemSettings.maintenanceMode && !isAdminAuthenticated) {
    return (
      <>
        <MaintenanceScreen
          settings={systemSettings}
          onAdminUnlock={(password) => {
            const success = password === 'yaz@#5Y';
            if (success) {
              setIsAdminAuthenticated(true);
            }
            return success;
          }}
        />
      </>
    );
  }

  // 3.5 Boot loading screen FIRST — homepage content mounts only after it finishes
  if (bootLoading) {
    return <BootLoadingScreen onReady={() => setBootLoading(false)} />;
  }

  return (
    <div ref={mainRef} className="min-h-screen bg-[#000000] text-[#f5f5f7] flex flex-col relative font-sans antialiased overflow-x-hidden selection:bg-[#0066cc] selection:text-white" dir="rtl">

      {/* Boot Loading Screen (homepage only — content renders after it finishes) */}
      {/* removed inline overlay; boot gate is handled above */}

      {/* Chip Transition Loader (course track switching) */}
      {switchingTrack && <ChipTransitionLoader />}

      {/* Dynamic Splash Announcement Banner */}
      <InitialSplashToast />

      {/* Admin Dashboard Active Overlay */}
      <AdminDashboardModal
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
        onDataChanged={handleDataChanged}
        onOpenSupportPortal={() => setSupportPortalOpen(true)}
      />

      {/* Ticker Announcement Top Bar (If Enabled) */}
      {systemSettings.announcementTicker && (
        <aside
          role="region"
          aria-label="إعلان هام"
          className="w-full bg-gradient-to-r from-[#004d99] via-[#0066cc] to-[#004d99] text-white py-1.5 px-4 text-xs font-bold text-center border-b border-blue-400/30 flex items-center justify-center gap-2 shadow-sm relative z-50"
        >
          <span className="flex h-2 w-2 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
          </span>
          <div className="flex items-center gap-1.5 overflow-hidden">
            <Bell className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <p className="truncate">
              {systemSettings.announcementTicker}
            </p>
          </div>
          <button
            onClick={() => setPostsModalOpen(true)}
            className="text-[11px] underline shrink-0 hover:text-blue-100 hidden sm:block"
          >
            عرض البوستات
          </button>
        </aside>
      )}

      {/* 1. Global Navigation Bar */}
      <GlobalNav
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomOrder={() => setCustomCourseOpen(true)}
        onOpenDownloads={() => setDownloadsModalOpen(true)}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        onOpenSupportPortal={() => setSupportPortalOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen(true)}
        onTriggerAdminAccess={handleTriggerAdminAccess}
        currentCurrency={currentCurrency}
        onSelectCurrency={setCurrentCurrency}
      />

      {/* 2. Mobile Slide-out Drawer Menu */}
      <MobileDrawerNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomOrder={() => setCustomCourseOpen(true)}
        onOpenCertificateViewer={handleOpenDemoCert}
        onOpenDownloads={() => setDownloadsModalOpen(true)}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        onOpenSupportPortal={() => setSupportPortalOpen(true)}
        onTriggerAdminAccess={handleTriggerAdminAccess}
        currentCurrency={currentCurrency}
        onSelectCurrency={setCurrentCurrency}
      />

      {/* 3. SubNav with System Filters (Android - HyperOS - iOS) */}
      <SubNav
        activeCourseId={activeTrack}
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        platformFilter={platformFilter}
        onSelectPlatform={setPlatformFilter}
        currentCurrency={currentCurrency}
      />

      {/* 3.5 Home Search Bar (searches courses, lectures & skills) */}
      <HomeSearchSection />

      {/* 4. Hero Section with Course Highlights & Price Tags */}
      <HeroTile
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenVideoPreview={() => setVideoModalOpen(true)}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomOrder={() => setCustomCourseOpen(true)}
        currentCurrency={currentCurrency}
        platformFilter={platformFilter}
        onSelectPlatform={setPlatformFilter}
      />

      {/* 4.1. Homepage Hero Video Section (Configurable from Admin) */}
      <HeroVideoSection onOpenEnroll={() => handleOpenCheckout(activeTrack)} />

      {/* 4.2. Mobile & Desktop App Download Buttons (Google Play & Microsoft Store) */}
      <AppDownloadShowcase />

      {/* 5. Metrics & Indicators Banner */}
      <StatsCounterSection />

      {/* 6. Comprehensive & Fundamentals Course Section */}
      <FundamentalsCourseSection
        course={currentActiveCourse}
        activeCourseId={activeTrack}
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenSyllabus={() => handleOpenSyllabus(currentActiveCourse)}
        currentCurrency={currentCurrency}
      />

      {/* 7. Supported Brands & Devices Catalog Showcase (14+ Brands & Models) */}
      <SupportedDevicesShowcase
        onOpenCheckout={handleOpenCheckout}
        selectedPlatform={platformFilter}
        onSelectPlatform={setPlatformFilter}
      />

      {/* 8. Interactive Diagnostic Lab & Workbench Simulator */}
      <SoftwareWorkbenchSimulator
        onOpenCheckout={handleOpenCheckout}
      />

      {/* 9. Tools and Software Showcase */}
      <ToolsAndBoxesShowcase
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenDownloads={() => setDownloadsModalOpen(true)}
        currentCurrency={currentCurrency}
      />

      {/* 9.1. Custom Apps & Android Diagnostic Tools (yaz info system AN) */}
      <MyAppsSection onDataChanged={handleDataChanged} />

      {/* 10. Certificates Hub & Verification System */}
      <CertificatesManagerSection
        onOpenViewerWithCert={handleOpenCertViewer}
        onOpenGenerateModal={() => setCertGenerateOpen(true)}
      />

      {/* 11. Instructor Profile (يزن السلاق / Yazan Sallaq) */}
      <InstructorAuthoritySection
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCheckout={() => handleOpenCheckout(activeTrack)}
      />

      {/* 12. Academy Posts & Software Guides Section */}
      <PostsSection onDataChanged={handleDataChanged} />

      {/* 12.1. Direct Technical Support & Helpdesk Section */}
      <TechnicalSupportSection onOpenTicketModal={() => setSupportPortalOpen(true)} />

      {/* 13. Student Reviews & Real Experiences */}
      <StudentReviewsAndCertificates
        onOpenCheckout={handleOpenCheckout}
        onOpenAddReviewModal={() => setAddReviewOpen(true)}
        onOpenCertificateViewer={handleOpenDemoCert}
      />

      {/* 14. FAQ Section */}
      <FaqSection
        onOpenCheckout={handleOpenCheckout}
      />

      {/* 15. Footer */}
      <Footer
        onSelectTrack={handleSelectTrack}
        onOpenCheckout={handleOpenCheckout}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenCustomOrder={() => setCustomCourseOpen(true)}
        onOpenCertificateViewer={handleOpenDemoCert}
        onOpenDownloads={() => setDownloadsModalOpen(true)}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        currentCurrency={currentCurrency}
        onSelectCurrency={setCurrentCurrency}
      />

      {/* 16. Floating Sticky Bottom Bar for Instant Enrollment */}
      <FloatingEnrollmentBar
        activeTrack={activeTrack}
        onOpenCheckout={handleOpenCheckout}
        currentCurrency={currentCurrency}
      />

      {/* 17. Dedicated Full-Page Enrollment & Order Modal */}
      <CourseConfiguratorModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        initialTrack={selectedCheckoutTrack}
        currentCurrency={currentCurrency}
        onSelectCurrency={setCurrentCurrency}
      />

      {/* 18. Detailed Syllabus Modal */}
      <SyllabusModal
        course={selectedSyllabusCourse}
        isOpen={syllabusModalOpen}
        onClose={() => setSyllabusModalOpen(false)}
        onOpenCheckout={handleOpenCheckout}
        currentCurrency={currentCurrency}
      />

      {/* 19. Video Preview Modal */}
      <VideoPreviewModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />

      {/* 20. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        onDataChanged={handleDataChanged}
      />

      {/* 21. Custom Course Order Modal */}
      <CustomCourseModal
        isOpen={customCourseOpen}
        onClose={() => setCustomCourseOpen(false)}
        onDataChanged={handleDataChanged}
      />

      {/* 22. Add Review Modal */}
      <AddReviewModal
        isOpen={addReviewOpen}
        onClose={() => setAddReviewOpen(false)}
        onReviewAdded={handleDataChanged}
      />

      {/* 23. Student Portal & Attendance System */}
      <StudentPortalModal
        isOpen={studentPortalOpen}
        onClose={() => setStudentPortalOpen(false)}
        initialStudentId={studentPortalId}
        initialSessionId={initialAttendanceSessionId}
        onOpenSupport={() => setSupportPortalOpen(true)}
        onViewCertificate={handleOpenCertByCode}
      />

      {/* 24. Posts & Announcements Modal */}
      <PostsModal
        isOpen={postsModalOpen}
        onClose={() => setPostsModalOpen(false)}
        initialPostId={activePostId}
      />

      {/* 25. Support Portal Modal */}
      <SupportPortalModal
        isOpen={supportPortalOpen}
        onClose={() => setSupportPortalOpen(false)}
        onTicketCreated={handleDataChanged}
      />

      {/* 26. Downloads & Tools Center Modal */}
      <DownloadsModal
        isOpen={downloadsModalOpen}
        onClose={() => setDownloadsModalOpen(false)}
      />

      {/* 27. Certificate Viewer Modal */}
      <CertificateViewerModal
        certificate={selectedCertForView}
        isOpen={certViewerOpen}
        onClose={() => setCertViewerOpen(false)}
      />

      {/* 28. Generate Certificate Modal */}
      <GenerateCertificateModal
        isOpen={certGenerateOpen}
        onClose={() => setCertGenerateOpen(false)}
        onCertificateGenerated={(newCert) => {
          handleDataChanged();
          handleOpenCertViewer(newCert);
        }}
      />

      {/* 29. Admin Auth Security Modal */}
      <AdminAuthModal
        isOpen={adminAuthOpen}
        onClose={() => setAdminAuthOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />

      {/* 30. Mobile Quick Actions Bottom Bar */}
      <MobileAppBottomBar
        onOpenCheckout={() => handleOpenCheckout(activeTrack)}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        onOpenConsultation={() => setConsultationOpen(true)}
        onOpenDownloads={() => setDownloadsModalOpen(true)}
        onOpenSyllabus={() => handleOpenSyllabus(currentActiveCourse)}
      />

    </div>
  );
}
