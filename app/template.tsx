// Re-mounts on every page change: a very short fade so pages swap smoothly
// instead of cutting. Opacity only, so nothing shifts or reflows.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>
}
