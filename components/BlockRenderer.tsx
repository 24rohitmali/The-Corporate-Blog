// Block renderer for CMS content
export default function BlockRenderer({ blocks }) {
  // TODO: Render blocks (headings, lists, tables, images, etc.)
  return <div>{JSON.stringify(blocks)}</div>;
}
