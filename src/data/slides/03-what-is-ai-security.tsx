import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 3,
  title: "Course Goals",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">Course Goals</h2>
        <p className="mt-4 max-w-3xl text-xl leading-relaxed text-muted-foreground">
          This course covers four pillars of AI security &mdash; from building
          AI-powered tools to defending against AI-powered threats.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-blue">01</span>
            <h3 className="text-xl font-semibold">Build</h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            How do we build AI-enabled security systems?
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-red">02</span>
            <h3 className="text-xl font-semibold">Attack</h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            How do we break AI systems to understand their weaknesses?
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-teal">03</span>
            <h3 className="text-xl font-semibold">Defend</h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            How do we harden AI systems against adversarial threats?
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-md border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-yellow">04</span>
            <h3 className="text-xl font-semibold">Deploy</h3>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            How do we safely deploy AI in a security context?
          </p>
        </div>
      </div>
    </div>
  ),
};
