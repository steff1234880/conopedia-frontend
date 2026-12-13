import React, { useCallback, useEffect, useRef, useState } from 'react';
import TutorLayout from './TutorLayout';
import TutorDashboardPage from './TutorDashboardPage';
import TutorBatchesPage from './TutorBatchesPage';
import TutorStudentsPage from './TutorStudentsPage';
import TutorSchedulePage from './TutorSchedulePage';
import TutorAssignmentsPage from './TutorAssignmentsPage';
import TutorSettingsPage from './TutorSettingsPage';
import { BatchHeaderBar } from './TutorBatchHeader';
import TutorStudentProfilePage, { StudentProfileHeader } from './TutorStudentProfilePage';
import TutorAssignmentEditorPage, { AssignmentEditorHeader, DiscardChangesModal } from './TutorAssignmentEditorPage';
import { Modal, Field, inputClass, PrimaryButton, SecondaryButton, Toast } from './TutorUI';
import { batches, TUTOR_PAGES, getBatchRoster, draftToForm } from './tutorMockData';

/**
 * Canopedia Tutor Board — UI only.
 * A self-contained section reachable at #/tutor/<page>. It uses local mock data only:
 * no API calls, no persistence, and it does not share state with the Student Board.
 */

const activeBatches = batches.filter((b) => b.status === 'In progress');

function CreateAssignmentModal({ open, onClose, onDone }) {
  return (
    <Modal
      open={open}
      title="Create assignment"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={() => onDone('Assignment saved as draft (demo)')}>Save draft</PrimaryButton>
        </>
      }
    >
      <form onSubmit={(e) => e.preventDefault()}>
        <Field label="Title"><input className={inputClass} placeholder="e.g. NGN case study: Sepsis" /></Field>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Field label="Batch">
            <select className={`${inputClass} cursor-pointer`}>
              {activeBatches.map((b) => <option key={b.id}>{b.name} · {b.program}</option>)}
            </select>
          </Field>
          <Field label="Type">
            <select className={`${inputClass} cursor-pointer`}>
              <option>Case study</option><option>Quiz</option><option>Worksheet</option><option>Essay</option>
            </select>
          </Field>
        </div>
        <Field label="Due date"><input type="date" className={inputClass} /></Field>
        <Field label="Instructions">
          <textarea rows={3} className={`${inputClass} h-auto py-2.5 resize-none`} placeholder="Add instructions for students" />
        </Field>
      </form>
    </Modal>
  );
}

function ScheduleClassModal({ open, onClose, onDone }) {
  return (
    <Modal
      open={open}
      title="Schedule live class"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={() => onDone('Live class scheduled (demo)')}>Schedule</PrimaryButton>
        </>
      }
    >
      <form onSubmit={(e) => e.preventDefault()}>
        <Field label="Topic"><input className={inputClass} placeholder="e.g. Clinical judgment" /></Field>
        <Field label="Batch">
          <select className={`${inputClass} cursor-pointer`}>
            {activeBatches.map((b) => <option key={b.id}>{b.name} · {b.program}</option>)}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Date"><input type="date" className={inputClass} /></Field>
          <Field label="Start time"><input type="time" className={inputClass} defaultValue="15:00" /></Field>
        </div>
        <Field label="Duration">
          <select className={`${inputClass} cursor-pointer`} defaultValue="60 minutes">
            <option>45 minutes</option><option>60 minutes</option><option>90 minutes</option>
          </select>
        </Field>
      </form>
    </Modal>
  );
}

export default function TutorBoard({ page = 'dashboard', onNavigate, onSignOut }) {
  const current = TUTOR_PAGES.includes(page) ? page : 'dashboard';
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  const notify = useCallback((msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const closeModal = useCallback(() => setModal(null), []);
  const finish = (msg) => {
    setModal(null);
    notify(msg);
  };

  const shared = {
    onNavigate,
    notify,
    onCreateAssignment: () => setModal('assignment'),
    onScheduleClass: () => setModal('class'),
  };

  // Batches page: the selected batch is shown in the shared header (desktop) and the page body.
  const [batchId, setBatchId] = useState(batches[0].id);
  const selectedBatch = batches.find((b) => b.id === batchId) || batches[0];
  // Student profile: opened from Batches → Students. The page underneath stays mounted (hidden),
  // so going back returns to the same batch, tab, filters and page.
  const [profile, setProfile] = useState(null);
  // Assignment editor: opened from Batches → Assignments → Drafts → Continue editing (same overlay approach).
  const [editor, setEditor] = useState(null);
  const [discardOpen, setDiscardOpen] = useState(false);
  // Any page change (sidebar, search, browser back/forward, typed URL) closes the profile.
  const [profilePage, setProfilePage] = useState(current);
  if (profilePage !== current) {
    setProfilePage(current);
    setProfile(null);
    setEditor(null);
  }
  const profileOpen = profile && profile.openedOn === current;
  const closeProfile = () => setProfile(null);
  const navigate = (p) => {
    setProfile(null);
    setEditor(null);
    onNavigate(p);
  };
  const openStudent = (student, batch = selectedBatch) => setProfile({ student, batch, openedOn: current });
  // Main Students page: look the student up in their batch roster so the profile matches the batch views.
  const openWorkspaceStudent = (s) => {
    const batch = batches.find((b) => b.name === s.batch) || batches[0];
    const rosterEntry = getBatchRoster(batch).find((r) => r.name === s.name);
    openStudent(
      rosterEntry || { id: s.id, name: s.name, program: s.program, batch: s.batch, progress: s.score, attendance: s.attendance, joined: '01 Oct 2026' },
      batch
    );
  };

  const editorOpen = editor && editor.openedOn === current;
  const openDraft = (assignment, handlers) => {
    const form = draftToForm(assignment, selectedBatch);
    setEditor({ assignment, batch: selectedBatch, handlers, form, initial: form, error: '', published: false, openedOn: current });
  };
  const setEditorForm = (update) => setEditor((e) => ({ ...e, form: typeof update === 'function' ? update(e.form) : update, error: '' }));
  const closeEditor = () => {
    setDiscardOpen(false);
    setEditor(null);
  };
  // Hands the edited draft back to the batch Assignments tab in the shape its save() expects.
  const saveEditor = (status) => {
    const { form, handlers, batch } = editor;
    if (!form.title.trim()) return setEditor((e) => ({ ...e, error: 'Add a title for the assignment.' }));
    if (status !== 'Draft') {
      if (!form.instructionsText.trim()) return setEditor((e) => ({ ...e, error: 'Add instructions before publishing.' }));
      if (!form.due) return setEditor((e) => ({ ...e, error: 'Pick a due date before publishing.' }));
      if (!(Number(form.maxScore) > 0)) return setEditor((e) => ({ ...e, error: 'Enter a max score greater than 0.' }));
    }
    const payload = { id: form.id, title: form.title, description: form.instructionsText, subject: form.subject, type: form.type, due: form.due, time: form.time };
    if (form.batchId !== batch.id) {
      // Moved to another batch: it leaves this batch's list (demo data for other batches is regenerated).
      handlers.remove(form.id);
      notify(`“${form.title}” moved to ${batches.find((b) => b.id === form.batchId)?.name} (demo)`);
    } else {
      handlers.save(payload, status);
    }
    if (status === 'Draft') closeEditor();
    else setEditor((e) => ({ ...e, published: true }));
  };
  const cancelEditor = () => (JSON.stringify(editor.form) === JSON.stringify(editor.initial) ? closeEditor() : setDiscardOpen(true));

  let headerContent = current === 'batches' ? <BatchHeaderBar batch={selectedBatch} onSelectBatch={setBatchId} /> : null;
  if (profileOpen) headerContent = <StudentProfileHeader student={profile.student} batch={profile.batch} onBack={closeProfile} />;
  if (editorOpen) {
    headerContent = editor.published ? null : (
      <AssignmentEditorHeader title={editor.form.title} onPublish={() => saveEditor('Active')} onSaveDraft={() => saveEditor('Draft')} onCancel={cancelEditor} />
    );
  }
  const overlayOpen = profileOpen || editorOpen;

  return (
    <TutorLayout page={profileOpen ? 'students' : editorOpen ? 'assignments' : current} onNavigate={navigate} onSignOut={onSignOut} headerContent={headerContent}>
      <div className={overlayOpen ? 'hidden' : ''}>
        {current === 'dashboard' && <TutorDashboardPage {...shared} />}
        {current === 'batches' && <TutorBatchesPage {...shared} batchId={batchId} onSelectBatch={setBatchId} onOpenStudent={openStudent} onEditDraft={openDraft} />}
        {current === 'students' && <TutorStudentsPage {...shared} onOpenStudent={openWorkspaceStudent} />}
        {current === 'schedule' && <TutorSchedulePage {...shared} />}
        {current === 'assignments' && <TutorAssignmentsPage {...shared} />}
        {current === 'settings' && <TutorSettingsPage {...shared} />}
      </div>
      {profileOpen && (
        <TutorStudentProfilePage key={profile.student.id} student={profile.student} batch={profile.batch} onBack={closeProfile} notify={notify} />
      )}

      {editorOpen && (
        <TutorAssignmentEditorPage
          key={editor.assignment.id}
          form={editor.form}
          setForm={setEditorForm}
          error={editor.error}
          published={editor.published}
          onPublish={() => saveEditor('Active')}
          onSaveDraft={() => saveEditor('Draft')}
          onCancel={cancelEditor}
          onBack={closeEditor}
          notify={notify}
        />
      )}
      <DiscardChangesModal open={discardOpen} onKeep={() => setDiscardOpen(false)} onDiscard={closeEditor} />

      <CreateAssignmentModal open={modal === 'assignment'} onClose={closeModal} onDone={finish} />
      <ScheduleClassModal open={modal === 'class'} onClose={closeModal} onDone={finish} />
      <Toast message={toast} />
    </TutorLayout>
  );
}
