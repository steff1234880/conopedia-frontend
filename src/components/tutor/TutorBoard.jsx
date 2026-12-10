import React, { useCallback, useEffect, useRef, useState } from 'react';
import TutorLayout from './TutorLayout';
import TutorDashboardPage from './TutorDashboardPage';
import TutorBatchesPage from './TutorBatchesPage';
import TutorStudentsPage from './TutorStudentsPage';
import TutorSchedulePage from './TutorSchedulePage';
import TutorAssignmentsPage from './TutorAssignmentsPage';
import TutorSettingsPage from './TutorSettingsPage';
import { Modal, Field, inputClass, PrimaryButton, SecondaryButton, Toast } from './TutorUI';
import { batches, TUTOR_PAGES } from './tutorMockData';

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

  return (
    <TutorLayout page={current} onNavigate={onNavigate} onSignOut={onSignOut}>
      {current === 'dashboard' && <TutorDashboardPage {...shared} />}
      {current === 'batches' && <TutorBatchesPage {...shared} />}
      {current === 'students' && <TutorStudentsPage {...shared} />}
      {current === 'schedule' && <TutorSchedulePage {...shared} />}
      {current === 'assignments' && <TutorAssignmentsPage {...shared} />}
      {current === 'settings' && <TutorSettingsPage {...shared} />}

      <CreateAssignmentModal open={modal === 'assignment'} onClose={closeModal} onDone={finish} />
      <ScheduleClassModal open={modal === 'class'} onClose={closeModal} onDone={finish} />
      <Toast message={toast} />
    </TutorLayout>
  );
}
