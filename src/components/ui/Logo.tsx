import Link from "next/link";

type LogoProps = {
  href?: string;
};

export function Logo({ href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className="flex shrink-0 items-center gap-2.5 font-head text-[1.15rem] font-extrabold tracking-[-0.02em]"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] text-[13px] font-black tracking-[-0.02em] text-[#120d00]">
        RM
      </div>
      <div>
        Rhine <span className="text-[var(--gold)]">Media</span>
      </div>
    </Link>
  );
}
