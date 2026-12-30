const Bar = ({ className }) => <div className={`rounded-full bg-white/25 ${className}`} />;

// Ukuran dan posisinya meniru halaman asli
export default function Skeleton() {
  return (
    <div role="status" aria-label="Loading" className="fixed inset-0 z-30 overflow-hidden" style={{ background: "linear-gradient(135deg,#8fa6ea 0%,#5f72c9 40%,#2b3a9f 100%)" }}>
      <div className="flex h-full animate-pulse flex-col motion-reduce:animate-none md:block">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <div className="flex items-center gap-2"><Bar className="h-9 w-9" /><Bar className="h-4 w-32" /></div>
          <div className="hidden gap-6 md:flex"><Bar className="h-4 w-16" /><Bar className="h-4 w-14" /><Bar className="h-4 w-24" /></div>
          <Bar className="hidden h-9 w-44 md:block" />
          <Bar className="h-7 w-8 md:hidden" />
        </div>
        <div className="order-2 mx-auto w-full max-w-7xl px-5 pt-4 md:px-10 md:pt-[12vh]">
          <div className="space-y-4 md:max-w-[34rem]">
            <Bar className="h-10 w-11/12 md:h-14" />
            <Bar className="h-10 w-2/3 md:h-14" />
            <div className="space-y-3 pt-2"><Bar className="h-4 w-full" /><Bar className="h-4 w-11/12" /><Bar className="h-4 w-3/4" /></div>
            <Bar className="!mt-8 h-28 w-full !rounded-3xl sm:h-[74px] sm:!rounded-full" />
          </div>
        </div>
        <div className="order-1 mx-auto w-full max-w-[440px] p-8 md:absolute md:right-[-18vh] md:top-1/2 md:w-[min(120vh,70vw)] md:max-w-none md:-translate-y-1/2">
          <Bar className="aspect-square w-full" />
        </div>
      </div>
    </div>
  );
}
