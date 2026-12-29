import dynamic from "next/dynamic";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { RisingText } from "@/components/vault/effects";
import { HeroFloatingCards } from "@/components/vault/floating-cards";
import { LogoStrip } from "@/components/vault/logo-strip";
import {
  darkPillButton,
  VaultBackdrop,
  VaultFooter,
  VaultNavbar,
} from "@/components/vault/vault-shell";

const FeaturesBento = dynamic(() =>
  import("@/components/vault/features-bento").then((mod) => mod.FeaturesBento)
);
const SecuritySection = dynamic(() =>
  import("@/components/vault/security-section").then((mod) => mod.SecuritySection)
);

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div
      id="sv-root"
      className="relative isolate min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--fg)] transition-colors duration-500"
    >
      <VaultBackdrop />
      <VaultNavbar />

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-0 pt-16 text-center sm:pt-20">
          <div className="relative mb-8 flex flex-col items-center sm:mb-10 lg:min-h-[410px] lg:justify-center lg:px-52">
            <div className="relative z-10 max-w-xl">
              <h1 className="text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl">
                <RisingText text="Save everything." />
                <RisingText text="Find it in a second." start={15} />
              </h1>
              <p className="mx-auto mt-6 max-w-lg text-lg text-[var(--muted)]">
                Your private home for tutorials, reels, PDFs, links and media.
              </p>
              <div className="mt-8 flex justify-center">
                <Link href="/sign-up" className={darkPillButton}>
                  Open Your Vault
                </Link>
              </div>
            </div>

            <HeroFloatingCards />
          </div>

          <div className="mx-auto max-w-5xl">
            <LogoStrip />
          </div>
        </section>

        <FeaturesBento />

        <SecuritySection />

        <section className="mx-3 rounded-[2rem] bg-zinc-900 px-6 py-24 text-center text-white">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Your digital sanctuary, ready when you are.
          </h2>
          <Link
            href="/sign-up"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-medium text-zinc-900"
          >
            Create Free Vault
          </Link>
        </section>
      </main>
      <VaultFooter />
    </div>
  );
}
