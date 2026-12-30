import React, { useCallback, useEffect, useRef, useState } from 'react';
import TutorLayout from './TutorLayout';
import { PAGE_TITLES, inputClass } from './tutorNav';
import TutorDashboardPage from './pages/TutorDashboardPage';
import TutorBatchesPage from './pages/TutorBatchesPage';
import TutorStudentsPage from './pages/TutorStudentsPage';
import TutorSchedulePage from './pages/TutorSchedulePage';
import TutorAssignmentsPage from './pages/TutorAssignmentsPage';
import TutorSettingsPage from './pages/TutorSettingsPage';
import { ASSIGNMENTS, BATCHES, STUDENTS } from './tutorMockData';
import { Modal, FormField, PrimaryButton, SecondaryButton } from './TutorUi';

/**
 * Canopedia Tutor Board — a self-contained UI section.
 * Lives at #/tutor/<page>. Uses local mock data only: no API calls.
 */

const PAGES = Object.keys(PAGE_TITLES);

function pageFromHash() {
  const parts = window.location.hash.split('?')[0].replace(/^#\/?/, '').toLowerCase().split('/');
  const sub = parts[0] === 'tutor' ? parts[1] : '';
  return PAGES.includes(sub) ? sub : 'dashboard';
}

const ACTIVE_BATCHES = BATCHES.filter((b) => b.status === 'In progress');

const EMPTY_ASSIGNMENT = { title: '', batch: ACTIVE_BATCHES[0].name, type: 'Case study', dueDate: '' };
const EMPTY_CLASS = { title: '', batch: ACTIVE_BATCHES[0].name, date: '', time: '10:00' };

export default function TutorBoard({ onSignOut }) {
  const [page, setPage] = useState(pageFromHash);
  const [pageParams, setPageParams] = useState({});
  const [assignments, setAssignments] = useState(ASSIGNMENTS);
  const [headerSearch, setHeaderSearch] = useState('');
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const [assignmentOpen, setAssignmentOpen] = useState(false);
  const [assignmentDraft, setAssignmentDraft] = useState(EMPTY_ASSIGNMENT);
  const [classOpen, setClassOpen] = useState(false);
  const [classDraft, setClassDraft] = useState(EMPTY_CLASS);

  useEffect(() => {
    const sync = () => {
      setPage(pageFromHash());
      setPageParams({});
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3200);
  }, []);

  const navigate = useCallback((nextPage, params = {}) => {
    setPage(nextPage);
    setPageParams(params);
    const target = `#/tutor/${nextPage}`;
    if (window.location.hash !== target) {
      window.history.pushState(null, '', target);
    }
    window.scrollTo(0, 0);
  }, []);

  const handleHeaderSearchSubmit = () => {
    const q = headerSearch.trim().toLowerCase();
    if (!q) return;
    const batch = BATCHES.find((b) => b.name.toLowerCase().includes(q));
    const student = STUDENTS.find((s) => s.name.toLowerCase().includes(q));
    if (student) navigate('students', { query: headerSearch.trim() });
    else if (batch) navigate('batches', { batchId: batch.id });
    else if (assignments.some((a) => a.title.toLowerCase().includes(q))) navigate('assignments');
    else showToast(`No sample results for “${headerSearch.trim()}”.`);
  };

  const pendingReviewCount = assignments.reduce((sum, a) => sum + a.toReview, 0);
  const overdueCount = assignments.filter((a) => a.status === 'Overdue').reduce((sum, a) => sum + a.toReview, 0);

  const saveAssignment = () => {
    const batch = BATCHES.find((b) => b.name === assignmentDraft.batch);
    const due = assignmentDraft.dueDate
      ? new Date(assignmentDraft.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : 'No due date';
    setAssignments((list) => [
      {
        id: `as-new-${Date.now()}`,
        title: assignmentDraft.title.trim(),
        batch: assignmentDraft.batch,
        type: assignmentDraft.type,
        dueDate: due,
        submitted: 0,
        total: batch ? batch.students : 0,
        toReview: 0,
        status: 'Active',
      },
      ...list,
    ]);
    setAssignmentOpen(false);
    setAssignmentDraft(EMPTY_ASSIGNMENT);
    showToast(`“${assignmentDraft.title.trim()}” added for ${assignmentDraft.batch} (preview only).`);
  };

  const saveClass = () => {
    setClassOpen(false);
    showToast(`“${classDraft.title.trim()}” scheduled for ${classDraft.batch} (preview only).`);
    setClassDraft(EMPTY_CLASS);
  };

  const commonPageProps = { onNavigate: navigate, onToast: showToast };

  return (
    <TutorLayout
      activePage={page}
      onNavigate={navigate}
      onSignOut={onSignOut}
      headerSearch={headerSearch}
      onHeaderSearchChange={setHeaderSearch}
      onHeaderSearchSubmit={handleHeaderSearchSubmit}
      toast={toast}
    >
      {page === 'dashboard' && (
        <TutorDashboardPage
          {...commonPageProps}
          onCreateAssignment={() => setAssignmentOpen(true)}
          onCreateLiveClass={() => setClassOpen(true)}
          onOpenAssignmentsToReview={() => navigate('assignments', { tab: 'review' })}
          pendingReviewCount={pendingReviewCount}
          overdueCount={overdueCount}
        />
      )}
      {page === 'batches' && (
        <TutorBatchesPage key={pageParams.batchId || 'all'} initialBatchId={pageParams.batchId} {...commonPageProps} />
      )}
      {page === 'students' && (
        <TutorStudentsPage
          key={`${pageParams.query || ''}|${pageParams.batch || ''}`}
          initialQuery={pageParams.query}
          initialBatch={pageParams.batch}
          {...commonPageProps}
        />
      )}
      {page === 'schedule' && (
        <TutorSchedulePage {...commonPageProps} onCreateLiveClass={() => setClassOpen(true)} />
      )}
      {page === 'assignments' && (
        <TutorAssignmentsPage
          key={pageParams.tab || 'all'}
          initialTab={pageParams.tab}
          assignments={assignments}
          onCreateAssignment={() => setAssignmentOpen(true)}
          {...commonPageProps}
        />
      )}
      {page === 'settings' && <TutorSettingsPage {...commonPageProps} />}

      {/* Create assignment */}
      <Modal
        open={assignmentOpen}
        onClose={() => setAssignmentOpen(false)}
        title="Create assignment"
        subtitle="UI preview — saved only on this page"
        footer={
          <>
            <SecondaryButton onClick={() => setAssignmentOpen(false)}>Cancel</SecondaryButton>
            <PrimaryButton disabled={!assignmentDraft.title.trim()} onClick={saveAssignment}>
              Create assignment
            </PrimaryButton>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Title">
            <input
              className={inputClass}
              value={assignmentDraft.title}
              onChange={(e) => setAssignmentDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder="e.g. Heart failure case study"
              autoFocus
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Batch">
              <select
                className={inputClass}
                value={assignmentDraft.batch}
                onChange={(e) => setAssignmentDraft((d) => ({ ...d, batch: e.target.value }))}
              >
                {ACTIVE_BATCHES.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name} · {b.program}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Type">
              <select
                className={inputClass}
                value={assignmentDraft.type}
                onChange={(e) => setAssignmentDraft((d) => ({ ...d, type: e.target.value }))}
              >
                {['Case study', 'Worksheet', 'Quiz', 'Written'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </FormField>
          </div>
          <FormField label="Due date">
            <input
              type="date"
              className={inputClass}
              value={assignmentDraft.dueDate}
              onChange={(e) => setAssignmentDraft((d) => ({ ...d, dueDate: e.target.value }))}
            />
          </FormField>
        </div>
      </Modal>

      {/* Schedule live class */}
      <Modal
        open={classOpen}
        onClose={() => setClassOpen(false)}
        title="Schedule a live class"
        subtitle="UI preview — no invites are sent"
        footer={
          <>
            <SecondaryButton onClick={() => setClassOpen(false)}>Cancel</SecondaryButton>
            <PrimaryButton disabled={!classDraft.title.trim()} onClick={saveClass}>
              Schedule class
            </PrimaryButton>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Class title">
            <input
              className={inputClass}
              value={classDraft.title}
              onChange={(e) => setClassDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder="e.g. Pharmacology essentials"
              autoFocus
            />
          </FormField>
          <FormField label="Batch">
            <select
              className={inputClass}
              value={classDraft.batch}
              onChange={(e) => setClassDraft((d) => ({ ...d, batch: e.target.value }))}
            >
              {ACTIVE_BATCHES.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name} · {b.program}
                </option>
              ))}
            </select>
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Date">
              <input
                type="date"
                className={inputClass}
                value={classDraft.date}
                onChange={(e) => setClassDraft((d) => ({ ...d, date: e.target.value }))}
              />
            </FormField>
            <FormField label="Start time">
              <input
                type="time"
                className={inputClass}
                value={classDraft.time}
                onChange={(e) => setClassDraft((d) => ({ ...d, time: e.target.value }))}
              />
            </FormField>
          </div>
        </div>
      </Modal>
    </TutorLayout>
  );
}
