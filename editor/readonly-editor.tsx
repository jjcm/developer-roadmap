// Shim: the real ReadonlyEditor is private. Renders a placeholder box.
export function ReadonlyEditor(_props: any) {
  return (
    <div className="flex h-64 items-center justify-center text-sm text-gray-400">
      Roadmap editor unavailable in this local build
    </div>
  );
}
