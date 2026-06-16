import Navigation from "@/components/layout/Navigation";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main
        className="flex items-center justify-center"
        style={{
          minHeight: "100vh",
          paddingTop: "var(--nav-height)",
          backgroundColor: "var(--surface)",
        }}
      >
        <p
          className="text-[11px] tracking-[0.3em] uppercase"
          style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}
        >
          Building…
        </p>
      </main>
    </>
  );
}
