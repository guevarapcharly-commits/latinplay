type Props = { params: { slug: string } };

export default function VideoPage({ params }: Props) {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-xl font-semibold">Video: {params.slug}</h1>

      <video
        className="w-full max-w-3xl mt-4"
        controls
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />

      <p className="mt-2 text-sm opacity-70">
        Cualquiera puede ver este video sin registrarse.
      </p>
    </main>
  );
}
