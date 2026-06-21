import { useState, useRef } from 'react';
import { useResumeData } from './hooks/useResumeData';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import './App.css';

export default function App() {
  const resumeHook = useResumeData();
  const [activeTab, setActiveTab] = useState('form'); // 'form' | 'preview'
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState(null);
  const previewRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setActiveTab('preview');

    // Small delay to ensure preview is rendered
    await new Promise(r => setTimeout(r, 300));

    try {
      const element = document.getElementById('resume-preview-content');
      if (!element) throw new Error('Preview element not found');

      const html2pdf = (await import('html2pdf.js')).default;

      const opt = {
        margin: 0,
        filename: `${resumeHook.resumeData.personal.fullName || 'resume'}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          logging: false,
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait',
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
      };

      await html2pdf().set(opt).from(element).save();
      showToast('✨ Resume downloaded successfully!', 'success');
    } catch (err) {
      console.error('PDF generation error:', err);
      showToast('Failed to generate PDF. Please try again.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <Header
        downloading={downloading}
        onDownload={handleDownloadPDF}
        saved={resumeHook.saved}
        onReset={resumeHook.resetData}
        showToast={showToast}
      />

      {/* Mobile Tab Switcher */}
      <div className="mobile-tabs">
        <button
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
          id="tab-form"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
          id="tab-preview"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Preview
        </button>
      </div>

      <main className="app-main">
        <div className={`form-panel ${activeTab === 'form' ? 'active' : ''}`}>
          <ResumeForm {...resumeHook} showToast={showToast} />
        </div>
        <div className={`preview-panel ${activeTab === 'preview' ? 'active' : ''}`} ref={previewRef}>
          <ResumePreview resumeData={resumeHook.resumeData} />
        </div>
      </main>

      <Footer />

      {toast && (
        <Toast key={toast.id} message={toast.message} type={toast.type} />
      )}
    </div>
  );
}
