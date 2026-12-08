import type { Lesson } from './course';
import { lessonGuides } from './lessonGuides';
import LessonVisual from './LessonVisual';

const subtopicVisuals: Partial<Record<string, string>> = {
  'numbers-bases': 'numbers',
  'numbers-signed': 'numbers',
  'logic-combinational': 'logic',
  'c-functions': 'c-basics',
  'c-arrays': 'c',
  'assembly-addressing': 'assembly',
  'assembly-instruction-types': 'instructions',
  'control-cycle': 'control',
  'control-branches': 'instructions',
  'cache-locality': 'cache',
  'cache-mapping': 'cache',
  'processes-system-calls': 'processes',
  'processes-lifecycle': 'processes',
  'virtual-translation': 'virtual',
  'ipc-pipes': 'ipc',
  'sync-mutexes': 'sync',
  'parallel-speedup': 'parallel',
  'network-framing': 'network',
};

export default function LessonBody({ lesson }: { lesson: Lesson }) {
  const guide = lessonGuides[lesson.id];
  const visualId = lesson.id === lesson.moduleId ? lesson.id : subtopicVisuals[lesson.id];

  return (
    <div className="lesson-body">
      <p className="lesson-text">{guide.basics}</p>
      <p className="lesson-text">{lesson.notes}</p>

      <h3>Worked example</h3>
      <p className="lesson-text">{guide.context}</p>
      <pre>{lesson.example}</pre>
      <p className="lesson-text">{guide.walkthrough.join(' ')}</p>

      {visualId && <LessonVisual key={lesson.id} lessonId={visualId} />}

      <h3>Points to remember</h3>
      <ul>
        {guide.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
