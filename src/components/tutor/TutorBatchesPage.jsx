import React, { useState } from 'react';
import {
  ChartColumnIncreasing,
  Users,
  CalendarCheck2,
  ClipboardList,
  ArrowRight,
  Play,
  Video,
  Headphones,
  BookOpen,
  CircleCheck,
  TriangleAlert,
} from 'lucide-react';
import { batches, getBatchDetail } from './tutorMockData';
import { Card, SectionHeader, LinkButton, Badge, InitialsAvatar, ProgressBar, PrimaryButton, SecondaryButton, Modal, EmptyState } from './TutorUI';
import { BatchHeaderCard } from './TutorBatchHeader';
import TutorBatchStudentsTab from './TutorBatchStudentsTab';
import TutorBatchAssignmentsTab from './TutorBatchAssignmentsTab';
import TutorBatchClassesTab from './TutorBatchClassesTab';

const TABS = ['Overview', 'Students', 'Assignments', 'Classes'];

/* ---------- small pieces ---------- */

function Tabs({ value, onChange }) {
  return (
    <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] -mx-1 px-1" role="tablist" aria-label="Batch sections">
      {TABS.map((t) => {
        const active = t === value;
        return (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t)}
            className={`shrink-0 h-8 px-3.5 rounded-full text-[12.5px] font-medium transition cursor-pointer ${
              active ? 'bg-[#0a66d8] text-white shadow-[0_4px_10px_-6px_rgba(10,102,216,0.7)]' : 'bg-white text-[#475569] hover:text-[#0a66d8] hover:bg-[#f2f7fe]'
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}

function SummaryStat({ value, label, icon: Icon, tone }) {
  return (
    <div className={`rounded-xl px-3.5 py-3 flex items-start justify-between gap-2 ${tone.bg}`}>
      <div className="min-w-0">
        <p className="text-[21px] sm:text-[22px] font-semibold text-[#0f172a] leading-none">{value}</p>
        <p className="mt-1.5 text-[11px] text-[#475569]">{label}</p>
      </div>
      <span className="w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
        <Icon className={`w-3.5 h-3.5 ${tone.icon}`} />
      </span>
    </div>
  );
}

function ResourceChip({ icon: Icon, value, className, label }) {
  return (
    <span className={`inline-flex items-center gap-1 h-6 px-2 rounded-full text-[11px] font-medium ${className}`} title={label}>
      <Icon className="w-3 h-3" aria-hidden="true" />
      <span className="sr-only">{label}:</span>
      {value}
    </span>
  );
}

function HighlightCard({ item, variant }) {
  const good = variant === 'top';
  return (
    <div className={`rounded-lg p-3 ${good ? 'bg-[#eaf7ef]' : 'bg-[#fdf0ee]'}`}>
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={item.name} size="w-8 h-8" />
        <div className="flex-1 min-w-0">
          <p className="text-[12.5px] font-medium text-[#0f172a] truncate">{item.name}</p>
          <p className="text-[10.5px] text-[#475569] truncate">{item.detail}</p>
        </div>
        <span className={`text-[17px] font-semibold ${good ? 'text-[#15803d]' : 'text-[#c2410c]'}`}>{item.value}%</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1 h-5.5 px-2 rounded-full text-[10px] font-medium bg-white/70 ${
            good ? 'text-[#15803d]' : 'text-[#dc2626]'
          }`}
        >
          {good ? <CircleCheck className="w-3 h-3" /> : <TriangleAlert className="w-3 h-3" />}
          {good ? 'Top performer' : 'Needs attention'}
        </span>
        <div className="w-24">
          <ProgressBar value={item.value} tone={good ? 'bg-[#15803d]' : 'bg-[#c2410c]'} />
        </div>
      </div>
    </div>
  );
}

/* ---------- tabs ---------- */

function OverviewTab({ batch, detail, onTab, onMarkAttendance, notify }) {
  const absent = batch.students - detail.lastClass.attended;
  const { nextClass, course, submissions, highlights } = detail;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
        {/* Attendance */}
        <section>
          <SectionHeader title="Attendance" />
          <Card className="p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[21px] font-semibold text-[#0a66d8] leading-none">
                  {detail.lastClass.attended} of {batch.students}
                </p>
                <p className="mt-1 text-[11px] text-[#475569]">attended the last class</p>
              </div>
              <CalendarCheck2 className="w-4 h-4 text-[#7c3aed]" />
            </div>
            <div className="mt-2.5 rounded-lg bg-[#f4f7fb] px-3 py-2">
              <p className="text-[12px] text-[#0f172a]">{detail.lastClass.title} · {detail.lastClass.date}</p>
              <p className="text-[10.5px] text-[#dc2626]">{absent} absent</p>
            </div>
            <button
              type="button"
              onClick={onMarkAttendance}
              className="mt-2.5 w-full h-8 rounded-lg border border-[#cfe0f6] text-[12.5px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer"
            >
              Mark attendance
            </button>
          </Card>
        </section>

        {/* Live classes */}
        <section>
          <SectionHeader title="Live classes" subtitle={`${detail.sessions.completed} completed sessions · ${detail.sessions.upcoming} upcoming`} />
          {nextClass ? (
            <Card className="p-3.5 border-l-[3px] border-l-[#0a66d8]">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[15px] font-semibold text-[#0f172a]">{nextClass.time}</p>
                <Badge tone="upcoming">Upcoming</Badge>
              </div>
              <p className="mt-1 text-[13px] text-[#0f172a]">{nextClass.title}</p>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#0a66d8]">{batch.name} · {batch.program}</p>
              <div className="mt-2 flex items-center gap-2">
                <InitialsAvatar name={nextClass.instructor} size="w-7 h-7" text="text-[10px]" />
                <div className="min-w-0">
                  <p className="text-[12px] text-[#0f172a] leading-tight">{nextClass.instructor}</p>
                  <p className="text-[10.5px] text-[#64748b]">{nextClass.slot}</p>
                </div>
              </div>
              <p className="mt-2 text-[10.5px] font-medium text-[#0a66d8]">{batch.students} students scheduled</p>
            </Card>
          ) : (
            <Card><EmptyState title="No upcoming classes" body="This batch has completed its schedule." /></Card>
          )}
          <div className="mt-2">
            <LinkButton onClick={() => onTab('Classes')}>View class schedule</LinkButton>
          </div>
        </section>

        {/* Course content */}
        <section className="md:col-span-2 xl:col-span-1">
          <SectionHeader title="Course content" subtitle={`${course.chapters} chapters · ${course.notes + course.videos + course.audio + course.readings} resources`} />
          <Card className="p-3.5">
            <div className="flex items-start gap-2.5">
              <span className="w-9 h-9 rounded-lg bg-[#e3efff] flex items-center justify-center shrink-0">
                <span className="w-5 h-5 rounded-md bg-[#0a66d8] flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 text-white" fill="currentColor" />
                </span>
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-[#0f172a] leading-tight">{course.title}</p>
                <p className="text-[11px] text-[#64748b] mt-0.5">{course.chapters} chapters · {course.author}</p>
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[10.5px] font-medium text-[#0a66d8] mr-1">{batch.program}</span>
              <ResourceChip icon={ClipboardList} value={course.notes} label="Notes" className="bg-[#eef5ff] text-[#2f7de1]" />
              <ResourceChip icon={Video} value={course.videos} label="Videos" className="bg-[#f4efff] text-[#7c3aed]" />
              <ResourceChip icon={Headphones} value={course.audio} label="Audio" className="bg-[#fdecec] text-[#dc2626]" />
              <ResourceChip icon={BookOpen} value={course.readings} label="Readings" className="bg-[#eef5ff] text-[#2f7de1]" />
            </div>
            <div className="mt-2.5">
              <LinkButton icon={ArrowRight} onClick={() => notify(`Opening ${course.title} content (demo)`)}>
                Explore course content
              </LinkButton>
            </div>
          </Card>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 items-start">
        {/* Assignment submissions */}
        <section>
          <SectionHeader title="Assignment submissions" />
          <Card className="p-3.5">
            <p className="text-[15px] font-semibold text-[#0f172a]">{submissions.awaiting} awaiting review</p>
            <p className={`mt-0.5 text-[10.5px] ${submissions.late ? 'text-[#dc2626]' : 'text-[#64748b]'}`}>
              {submissions.late ? `${submissions.late} late submission${submissions.late > 1 ? 's' : ''} · ${batch.name}` : `All caught up · ${batch.name}`}
            </p>
            <button
              type="button"
              onClick={() => onTab('Assignments')}
              className="mt-2.5 h-8 px-3.5 rounded-lg border border-[#cfe0f6] text-[12.5px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer"
            >
              Review submissions
            </button>
          </Card>
        </section>

        {/* Student highlights */}
        <section>
          <SectionHeader title="Student highlights" action={<LinkButton onClick={() => onTab('Students')}>View students</LinkButton>} />
          <Card className="p-2.5">
            {highlights.top || highlights.attention ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {highlights.top && <HighlightCard item={highlights.top} variant="top" />}
                {highlights.attention && <HighlightCard item={highlights.attention} variant="attention" />}
              </div>
            ) : (
              <EmptyState title="No highlights yet" body="Highlights appear once students complete assessments." />
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}

function MarkAttendanceModal({ open, batch, roster, onClose, onSave }) {
  const [absent, setAbsent] = useState({});
  return (
    <Modal
      open={open}
      title={`Mark attendance · ${batch.name}`}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={() => onSave(Object.values(absent).filter(Boolean).length)}>Save attendance</PrimaryButton>
        </>
      }
    >
      {roster.length === 0 ? (
        <p className="text-[12.5px] text-[#64748b]">The roster for {batch.name} isn’t part of this demo data.</p>
      ) : (
        <ul className="divide-y divide-[#f1f5f9]">
          {roster.map((s) => (
            <li key={s.id}>
              <label className="flex items-center gap-2.5 py-2 cursor-pointer">
                <InitialsAvatar name={s.name} size="w-7 h-7" text="text-[10px]" />
                <span className="flex-1 text-[12.5px] text-[#0f172a]">{s.name}</span>
                <span className={`text-[11px] ${absent[s.id] ? 'text-[#dc2626]' : 'text-[#15803d]'}`}>{absent[s.id] ? 'Absent' : 'Present'}</span>
                <input
                  type="checkbox"
                  checked={!absent[s.id]}
                  onChange={(e) => setAbsent((a) => ({ ...a, [s.id]: !e.target.checked }))}
                  className="w-4 h-4 accent-[#0a66d8] cursor-pointer"
                  aria-label={`${s.name} present`}
                />
              </label>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

/* ---------- page ---------- */

export default function TutorBatchesPage({ batchId, onSelectBatch, onCreateAssignment, onScheduleClass, onNavigate, onOpenStudent, onEditDraft, notify }) {
  const batch = batches.find((b) => b.id === batchId) || batches[0];
  const detail = getBatchDetail(batch);
  const [tab, setTab] = useState('Overview');
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  // On the Assignments tab, "Create assignment" opens the batch-specific form so new items appear in the list.
  const [batchCreateOpen, setBatchCreateOpen] = useState(false);
  const handleCreateAssignment = tab === 'Assignments' ? () => setBatchCreateOpen(true) : onCreateAssignment;
  // Likewise on the Classes tab, "Schedule class" opens the batch class form.
  const [classCreateOpen, setClassCreateOpen] = useState(false);
  const handleScheduleClass = tab === 'Classes' ? () => setClassCreateOpen(true) : onScheduleClass;

  return (
    <div>
      <BatchHeaderCard batch={batch} onSelectBatch={onSelectBatch} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-4">
        <Tabs value={tab} onChange={setTab} />
        <div className="flex gap-2">
          <PrimaryButton onClick={handleCreateAssignment}className="h-8! text-[12.5px]! flex-1 sm:flex-none">Create assignment</PrimaryButton>
          <SecondaryButton onClick={handleScheduleClass} className="h-8! text-[12.5px]! flex-1 sm:flex-none">Schedule class</SecondaryButton>
        </div>
      </div>

      {/* Summary stats belong to the batch overview; the other tabs go straight to their lists (per design). */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5 ${tab === 'Overview' ? '' : 'hidden'}`}>
        <SummaryStat value={`${batch.progress}%`} label="Overall progress" icon={ChartColumnIncreasing} tone={{ bg: 'bg-[#eaf3fe]', icon: 'text-[#2f7de1]' }} />
        <SummaryStat value={batch.students} label="Students" icon={Users} tone={{ bg: 'bg-[#e8f5ee]', icon: 'text-[#15803d]' }} />
        <SummaryStat value={`${detail.attendanceRate}%`} label="Attendance" icon={CalendarCheck2} tone={{ bg: 'bg-[#f1ecfd]', icon: 'text-[#7c3aed]' }} />
        <SummaryStat value={detail.assignmentCount} label="Assignments" icon={ClipboardList} tone={{ bg: 'bg-[#fdf4e3]', icon: 'text-[#d97706]' }} />
      </div>

      <div role="tabpanel" aria-label={tab}>
        {tab === 'Overview' && (
          <OverviewTab batch={batch} detail={detail} onTab={setTab} onMarkAttendance={() => setAttendanceOpen(true)} notify={notify} />
        )}
        {tab === 'Students' && <TutorBatchStudentsTab key={batch.id} batch={batch} notify={notify} onOpenStudent={onOpenStudent} />}
        {tab === 'Assignments' && (
          <TutorBatchAssignmentsTab
            key={batch.id}
            batch={batch}
            count={detail.assignmentCount}
            notify={notify}
            createOpen={batchCreateOpen}
            onOpenCreate={() => setBatchCreateOpen(true)}
            onCloseCreate={() => setBatchCreateOpen(false)}
            onEditDraft={onEditDraft}
          />
        )}
        {tab === 'Classes' && (
          <TutorBatchClassesTab
            key={batch.id}
            batch={batch}
            sessions={detail.sessions}
            notify={notify}
            onNavigate={onNavigate}
            createOpen={classCreateOpen}
            onCloseCreate={() => setClassCreateOpen(false)}
          />
        )}
      </div>

      <MarkAttendanceModal
        key={`${batch.id}-${attendanceOpen}`}
        open={attendanceOpen}
        batch={batch}
        roster={detail.roster}
        onClose={() => setAttendanceOpen(false)}
        onSave={(absentCount) => {
          setAttendanceOpen(false);
          notify(`Attendance saved · ${absentCount} absent (demo)`);
        }}
      />
    </div>
  );
}
