import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 6,
  title: "Data Poisoning",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Data Poisoning Attacks</h2>
      <p className="text-xl text-muted-foreground">
        Attackers inject malicious data into the training set to compromise the model
      </p>
      <div className="space-y-5">
        <div className="border-l-2 border-accent-red pl-6">
          <h3 className="text-2xl font-semibold">Backdoor Attacks</h3>
          <p className="text-lg text-muted-foreground mt-1">
            Trigger patterns cause specific behaviors
          </p>
        </div>
        <div className="border-l-2 border-accent-red pl-6">
          <h3 className="text-2xl font-semibold">Label Flipping</h3>
          <p className="text-lg text-muted-foreground mt-1">
            Incorrect labels degrade model accuracy
          </p>
        </div>
        <div className="border-l-2 border-accent-red pl-6">
          <h3 className="text-2xl font-semibold">Feature Poisoning</h3>
          <p className="text-lg text-muted-foreground mt-1">
            Manipulate feature space to bias decisions
          </p>
        </div>
      </div>
    </div>
  ),
};
