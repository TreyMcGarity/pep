export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-x-0 top-40 bottom-0 flex items-stretch justify-center gap-[7vw] opacity-30 sm:top-44 lg:top-48">
        <div className="mt-[2.5rem] h-[calc(100%-2.5rem)] w-[14vw] min-w-[86px] max-w-[190px] bg-[rgba(143,179,198,0.22)] [clip-path:polygon(0_1%,100%_0,100%_100%,0_100%)] sm:mt-[3rem] sm:h-[calc(100%-3rem)] sm:[clip-path:polygon(0_3%,100%_0,100%_100%,0_100%)]" />
        <div className="-mt-[2.5rem] h-[calc(100%+2.5rem)] w-[16vw] min-w-[98px] max-w-[220px] bg-[rgba(143,179,198,0.38)] [clip-path:polygon(0_1%,100%_0,100%_100%,0_100%)] sm:-mt-[5rem] sm:h-[calc(100%+5rem)] sm:[clip-path:polygon(0_3%,100%_0,100%_100%,0_100%)]" />
        <div className="mt-[2.5rem] h-[calc(100%-2.5rem)] w-[14vw] min-w-[86px] max-w-[190px] bg-[rgba(143,179,198,0.22)] [clip-path:polygon(0_0,100%_1%,100%_100%,0_100%)] sm:mt-[3rem] sm:h-[calc(100%-3rem)] sm:[clip-path:polygon(0_0,100%_3%,100%_100%,0_100%)]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(143,179,198,0.07),transparent_35%),linear-gradient(135deg,rgba(0,0,0,0.35),rgba(7,16,25,0.2))]" />
    </div>
  );
}
