import MediaUploadForm from "@/app/admin/media/MediaUploadForm";
import { listUploadedFiles } from "@/lib/uploads";

export default async function AdminMediaPage() {
  let files: Awaited<ReturnType<typeof listUploadedFiles>> = [];
  try {
    files = await listUploadedFiles();
  } catch {
    files = [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mono-font">Media library</h1>
        <p className="text-muted text-sm mt-1">
          Files in <code className="text-xs">UPLOAD_DIR</code>, served at{" "}
          <code className="text-xs">/uploads/…</code>. You can also upload from any content form.
        </p>
      </div>
      <MediaUploadForm />
      <div>
        <h2 className="mono-font text-sm mb-4">Recent uploads ({files.length})</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {files.map((file) => (
            <MediaCard key={file.publicPath} file={file} />
          ))}
        </div>
        {files.length === 0 && (
          <p className="text-sm text-muted">No uploads yet. Upload an image above.</p>
        )}
      </div>
    </div>
  );
}

function MediaCard({
  file,
}: {
  file: { publicPath: string; size: number; modifiedAt: Date };
}) {
  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={file.publicPath} alt="" className="w-full aspect-video object-cover" />
      <p className="p-2 text-[10px] mono-font text-green-500 break-all">{file.publicPath}</p>
    </div>
  );
}