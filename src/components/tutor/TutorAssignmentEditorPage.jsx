import React, { useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  Image as ImageIcon,
  Undo2,
  Redo2,
  ChevronDown,
  FileText,
  X,
  CircleCheck,
  Clock3,
} from 'lucide-react';
import { batches, EDITOR_SUBJECTS as SUBJECTS, EDITOR_TOPICS as TOPICS, DUE_TIMES, LATE_OPTIONS, RATING_SCALES } from './tutorMockData';
import { Card, Modal, PrimaryButton, SecondaryButton, inputClass } from './TutorUI';

const fieldClass = `${inputClass} h-10! border-transparent! bg-[#f3f6fa]! hover:bg-[#eef2f7]! focus:bg-white! focus:border-[#0a66d8]!`;

/* Full-page assignment editor (Batches → Assignments → Drafts → Continue editing). UI only, local state. */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MAX_FILE_MB = 10;

function formatTime12(raw) {
  const [h, m] = raw.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

function formatDate(iso) {
  if (!iso) return 'Pick a date';
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
}

/* ---------- header (desktop app header) ---------- */

function DraftPill() {
  return (
    <span className="inline-flex items-center gap-1 h-5.5 px-2 rounded-full bg-[#fff1dc] text-[#b45309] text-[10px] font-medium shrink-0">
      <Clock3 className="w-3 h-3" /> Draft
    </span>
  );
}

function EditorActions({ onPublish, onSaveDraft, onCancel }) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <PrimaryButton onClick={onPublish} className="min-w-[96px] sm:min-w-[108px]">Publish</PrimaryButton>
      <SecondaryButton onClick={onSaveDraft} className="min-w-[96px] sm:min-w-[108px]">Save draft</SecondaryButton>
      <button type="button" onClick={onCancel} className="h-9 px-4 rounded-lg text-[13px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] cursor-pointer">
        Cancel
      </button>
    </div>
  );
}

export function AssignmentEditorHeader({ title, onPublish, onSaveDraft, onCancel }) {
  return (
    <div className="flex items-center gap-4 flex-1 min-w-0 pr-2">
      <div className="min-w-0">
        <p className="text-[10.5px] text-[#64748b] leading-tight">Edit assignment</p>
        <div className="flex items-center gap-2 min-w-0">
          <p className="text-[17px] font-medium text-[#0f172a] truncate">{title || 'Untitled assignment'}</p>
          <DraftPill />
          <span className="text-[10.5px] text-[#64748b] whitespace-nowrap">Only visible to you</span>
        </div>
      </div>
      <div className="ml-auto">
        <EditorActions onPublish={onPublish} onSaveDraft={onSaveDraft} onCancel={onCancel} />
      </div>
    </div>
  );
}

/* ---------- small pieces ---------- */

function SectionTitle({ children }) {
  return <h3 className="mb-2 px-0.5 text-[15px] sm:text-[17px] font-medium text-[#0f172a] tracking-[-0.01em]">{children}</h3>;
}

function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="block mb-1 text-[10.5px] text-[#475569]">
      {children}
    </label>
  );
}

function SelectField({ id, label, value, onChange, options }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldClass} appearance-none pr-8 cursor-pointer`}>
          {options.map((o) => (
            <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>
              {typeof o === 'string' ? o : o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b]" />
      </div>
    </div>
  );
}

/* ---------- rich text instructions ---------- */

const BLOCKS = [
  { value: 'p', label: 'Paragraph' },
  { value: 'h3', label: 'Heading' },
  { value: 'blockquote', label: 'Quote' },
];

function InstructionsEditor({ initialHtml, length, onChange, notify }) {
  const ref = useRef(null);
  const [active, setActive] = useState({});
  const [block, setBlock] = useState('p');

  const sync = () => {
    setActive({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      insertUnorderedList: document.queryCommandState('insertUnorderedList'),
      insertOrderedList: document.queryCommandState('insertOrderedList'),
    });
  };
  const emit = () => {
    const el = ref.current;
    if (el) onChange(el.innerHTML, el.innerText.trim());
  };
  const run = (cmd, value) => {
    ref.current?.focus();
    document.execCommand(cmd, false, value);
    sync();
    emit();
  };
  const addLink = () => {
    const url = window.prompt('Link URL', 'https://');
    if (url && url !== 'https://') run('createLink', url);
  };

  const tools = [
    { cmd: 'bold', icon: Bold, label: 'Bold' },
    { cmd: 'italic', icon: Italic, label: 'Italic' },
    { cmd: 'underline', icon: Underline, label: 'Underline' },
    { cmd: 'insertUnorderedList', icon: List, label: 'Bulleted list' },
    { cmd: 'insertOrderedList', icon: ListOrdered, label: 'Numbered list' },
  ];
  const toolBtn = 'w-7 h-7 rounded-md inline-flex items-center justify-center cursor-pointer transition';

  return (
    <Card className="rounded-2xl! overflow-hidden">
      <div className="px-3 pt-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="relative">
            <select
              value={block}
              onChange={(e) => {
                setBlock(e.target.value);
                run('formatBlock', e.target.value);
              }}
              className="h-7.5 w-[110px] pl-2.5 pr-7 rounded-md border border-transparent bg-[#f3f6fa] text-[11.5px] text-[#334155] appearance-none cursor-pointer focus:outline-none"
              aria-label="Text style"
            >
              {BLOCKS.map((b) => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#64748b]" />
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => run('undo')} className={`${toolBtn} text-[#334155] hover:bg-[#f1f5f9]`} aria-label="Undo">
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => run('redo')} className={`${toolBtn} text-[#334155] hover:bg-[#f1f5f9]`} aria-label="Redo">
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#f3f6fa]" role="toolbar" aria-label="Formatting">
          {tools.map((t) => (
            <button
              key={t.cmd}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => run(t.cmd)}
              aria-label={t.label}
              aria-pressed={!!active[t.cmd]}
              className={`${toolBtn} ${active[t.cmd] ? 'bg-[#dbeafe] text-[#0a66d8]' : 'text-[#475569] hover:bg-white'}`}
            >
              <t.icon className="w-3.5 h-3.5" />
            </button>
          ))}
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={addLink} aria-label="Insert link" className={`${toolBtn} text-[#334155] hover:bg-white`}>
            <Link2 className="w-3.5 h-3.5" />
          </button>
          <button type="button" onClick={() => notify('Image upload is not available in the demo')} aria-label="Insert image" className={`${toolBtn} text-[#334155] hover:bg-white`}>
            <ImageIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div
        ref={(el) => {
          ref.current = el;
          if (el && !el.dataset.ready) {
            el.innerHTML = initialHtml;
            el.dataset.ready = '1';
          }
        }}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Instructions"
        data-placeholder="Write instructions for your students…"
        onInput={emit}
        onKeyUp={sync}
        onMouseUp={sync}
        className="min-h-[190px] lg:min-h-[280px] px-4 py-3 text-[12.5px] leading-relaxed text-[#0f172a] focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-[#94a3b8] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h3]:text-[14px] [&_h3]:font-semibold [&_blockquote]:border-l-2 [&_blockquote]:border-[#cfe0f6] [&_blockquote]:pl-3 [&_blockquote]:text-[#475569] [&_a]:text-[#0a66d8] [&_a]:underline"
      />
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#eef2f6] text-[10.5px] text-[#64748b]">
        <span>Visible to students</span>
        <span>{length} characters</span>
      </div>
    </Card>
  );
}

/* ---------- page ---------- */

export default function TutorAssignmentEditorPage({ form, setForm, error, published, onPublish, onSaveDraft, onCancel, onBack, notify }) {
  const fileRef = useRef(null);
  const dateRef = useRef(null);
  const [fileError, setFileError] = useState('');
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const batch = batches.find((b) => b.id === form.batchId) || batches[0];

  if (published) {
    return (
      <div className="flex flex-col items-center pt-4 sm:pt-16 lg:pt-20">
        <p className="sm:hidden self-start mb-3 text-[16px] font-semibold text-[#0f172a]">Assignment · Published confirmation</p>
        <div className="w-full max-w-[396px] rounded-2xl bg-[#e9f7ef] border border-[#d5efe0] px-5 py-4 text-left">
          <div className="relative w-[64px] h-[62px] mb-2" aria-hidden="true">
            <span className="absolute left-0 top-1 text-[#7cc4f5] text-[11px] leading-none">✦</span>
            <span className="absolute right-0 top-[10px] w-1.5 h-1.5 rounded-full bg-[#9fd3f7]" />
            <span className="absolute left-1 bottom-0 right-2 h-2 rounded-full bg-[#d5eedf]" />
            <span className="absolute left-[10px] top-[4px] w-[34px] h-[42px] rounded-lg bg-[#e3effc] border border-[#b8d6f6] -rotate-6 flex flex-col justify-center gap-[4px] px-1.5">
              <FileText className="w-3 h-3 text-[#7aa7e6]" />
              <span className="h-[2px] rounded bg-[#9cc1ee]" />
              <span className="h-[2px] w-2/3 rounded bg-[#9cc1ee]" />
            </span>
            <span className="absolute right-[4px] bottom-[5px] w-[26px] h-[26px] rounded-full bg-[#22c55e] ring-[3px] ring-white flex items-center justify-center shadow-md">
              <CircleCheck className="w-4 h-4 text-white" />
            </span>
          </div>
          <h2 className="text-[16px] font-semibold text-[#15803d]">Assignment published</h2>
          <p className="mt-1.5 text-[10.5px] text-[#334155]">
            Your assignment is now available to students in {batch.name}. They’ll receive a notification.
          </p>
        </div>
        <PrimaryButton onClick={onBack} className="mt-4 w-full max-w-[200px] h-8! text-[11.5px]!">Back to assignments</PrimaryButton>
      </div>
    );
  }

  const addFiles = (list) => {
    const files = [...list];
    const tooBig = files.filter((f) => f.size > MAX_FILE_MB * 1024 * 1024);
    setFileError(tooBig.length ? `${tooBig.map((f) => f.name).join(', ')} is larger than ${MAX_FILE_MB} MB.` : '');
    const ok = files
      .filter((f) => f.size <= MAX_FILE_MB * 1024 * 1024)
      .map((f) => ({
        id: `${f.name}-${f.size}-${f.lastModified}`,
        name: f.name,
        meta: `${(f.name.split('.').pop() || 'File').toUpperCase()} · ${f.size > 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`}`,
      }));
    if (ok.length) setForm((f) => ({ ...f, files: [...f.files, ...ok.filter((n) => !f.files.some((x) => x.id === n.id))] }));
  };

  return (
    <div>
      {/* Tablet / mobile title and actions (desktop shows them in the app header) */}
      <Card className="lg:hidden p-3.5 mb-4">
        <p className="text-[10.5px] text-[#64748b]">Edit assignment</p>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[16px] font-medium text-[#0f172a]">{form.title || 'Untitled assignment'}</p>
          <DraftPill />
          <span className="text-[10.5px] text-[#64748b]">Only visible to you</span>
        </div>
        <div className="mt-3">
          <EditorActions onPublish={onPublish} onSaveDraft={onSaveDraft} onCancel={onCancel} />
        </div>
      </Card>

      {error && (
        <p className="mb-3 rounded-lg bg-[#fdecec] border border-[#f8cfcf] px-3 py-2 text-[12px] text-[#b91c1c]" role="alert">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">
        {/* Left column */}
        <div className="space-y-5 min-w-0">
          <section>
            <SectionTitle>Assignment details</SectionTitle>
            <Card className="rounded-2xl! p-4 space-y-3">
              <div>
                <Label htmlFor="ae-title">Assignment title</Label>
                <input id="ae-title" className={fieldClass} value={form.title} onChange={(e) => set('title')(e.target.value)} placeholder="e.g. Patient safety reflection" />
              </div>
              <SelectField
                id="ae-batch"
                label="Batch"
                value={form.batchId}
                onChange={set('batchId')}
                options={batches.map((b) => ({ value: b.id, label: `${b.name} · ${b.program}` }))}
              />
              <SelectField id="ae-subject" label="Subject" value={form.subject} onChange={set('subject')} options={SUBJECTS} />
              <SelectField id="ae-topic" label="Topic" value={form.topic} onChange={set('topic')} options={TOPICS} />
            </Card>
          </section>

          <section>
            <SectionTitle>Instructions</SectionTitle>
            <InstructionsEditor
              initialHtml={form.instructionsHtml}
              length={form.instructionsText.length}
              notify={notify}
              onChange={(html, text) => setForm((f) => ({ ...f, instructionsHtml: html, instructionsText: text }))}
            />
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-5 min-w-0">
          <section>
            <SectionTitle>Learning materials</SectionTitle>
            <Card className="rounded-2xl! p-4">
              {form.files.length > 0 && (
                <ul className="space-y-2 mb-2.5">
                  {form.files.map((f) => (
                    <li key={f.id} className="group flex items-center gap-2.5 rounded-xl bg-[#e6f1fd] px-3 py-3">
                      <FileText className="w-4 h-4 text-[#0a66d8] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-medium text-[#0a66d8] truncate">{f.name}</p>
                        <p className="text-[10px] text-[#64748b]">{f.meta}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setForm((x) => ({ ...x, files: x.files.filter((y) => y.id !== f.id) }))}
                        className="p-1 rounded-md text-[#475569] hover:bg-white cursor-pointer opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100"
                        aria-label={`Remove ${f.name}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <input
                ref={fileRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,image/*"
                className="hidden"
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full h-10 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#cfe0f6] bg-white text-[12.5px] text-[#0a66d8] hover:bg-[#f2f7fe] cursor-pointer"
              >
                Add attachment
              </button>
              <p className="mt-2.5 text-[10px] text-[#475569]">PDF, DOCX or images · Up to {MAX_FILE_MB} MB each</p>
            </Card>
            {fileError && <p className="mt-1 px-0.5 text-[11px] text-[#dc2626]">{fileError}</p>}
          </section>

          <section>
            <SectionTitle>Deadline</SectionTitle>
            <Card className="rounded-2xl! p-4 space-y-3">
              <div>
                <Label htmlFor="ae-due">Due date</Label>
                <div className="relative">
                  <button
                    id="ae-due"
                    type="button"
                    onClick={() => dateRef.current?.showPicker?.()}
                    className={`${fieldClass} text-left pr-8 cursor-pointer ${form.due ? '' : 'text-[#94a3b8]'}`}
                  >
                    {formatDate(form.due)}
                  </button>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b]" />
                  <input
                    ref={dateRef}
                    type="date"
                    value={form.due}
                    min="2026-10-09"
                    onChange={(e) => set('due')(e.target.value)}
                    className="absolute bottom-0 left-0 w-full h-0 opacity-0 pointer-events-none"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                </div>
              </div>
              <SelectField
                id="ae-time"
                label="Due time"
                value={form.time}
                onChange={set('time')}
                options={(DUE_TIMES.includes(form.time) ? DUE_TIMES : [...DUE_TIMES, form.time]).map((t) => ({ value: t, label: formatTime12(t) }))}
              />
              <p className="text-[10px] text-[#475569] -mt-1">Time zone: Asia/Kolkata (IST)</p>
              <SelectField id="ae-late" label="Late submissions" value={form.late} onChange={set('late')} options={LATE_OPTIONS} />
            </Card>
          </section>

          <section>
            <SectionTitle>Grading</SectionTitle>
            <Card className="rounded-2xl! p-4 space-y-3">
              <div>
                <Label htmlFor="ae-max">Maximum marks</Label>
                <input
                  id="ae-max"
                  type="number"
                  min="1"
                  max="100"
                  className={fieldClass}
                  value={form.maxScore}
                  onChange={(e) => set('maxScore')(e.target.value)}
                />
              </div>
              <SelectField id="ae-scale" label="Rating scale" value={form.scale} onChange={set('scale')} options={RATING_SCALES} />
              <p className="text-[10px] text-[#475569]">Students receive marks, rating and written feedback after review.</p>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}

export function DiscardChangesModal({ open, onKeep, onDiscard }) {
  return (
    <Modal
      open={open}
      title="Discard changes?"
      onClose={onKeep}
      footer={
        <>
          <SecondaryButton onClick={onKeep}>Keep editing</SecondaryButton>
          <PrimaryButton onClick={onDiscard}>Discard</PrimaryButton>
        </>
      }
    >
      <p className="text-[12.5px] text-[#334155]">Your unsaved edits to this draft will be lost. The last saved version stays in Drafts.</p>
    </Modal>
  );
}
