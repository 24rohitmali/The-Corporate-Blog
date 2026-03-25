// Draft editor UI for CMS
export default function DraftEditor({ initialValue, onSave }) {
  // TODO: Implement block-based editor
  return (
    <div>
      <textarea defaultValue={initialValue} />
      <button onClick={() => onSave('TODO: get value')}>Save</button>
    </div>
  );
}
