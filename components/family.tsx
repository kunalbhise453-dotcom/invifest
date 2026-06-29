import { weddingData } from "@/lib/wedding-data"
import { Ornament } from "@/components/ornament"

function FamilyCard({
  title,
  subtitle,
  members,
}: {
  title: string
  subtitle: string
  members: { role: string; name: string }[]
}) {
  return (
    <div className="rounded-3xl border border-accent/30 bg-card p-8 shadow-sm">
      <div className="text-center">
        <h3 className="font-marathi text-xl font-bold text-primary">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="mt-6 space-y-3">
        {members.map((m) => (
          <div key={m.role} className="rounded-xl bg-muted px-4 py-3">
            <p className="font-marathi text-xs uppercase tracking-wider text-muted-foreground">{m.role}</p>
            <p className="font-marathi mt-0.5 font-semibold text-foreground">{m.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Family() {
  const { groom, bride, groomFamily, brideFamily } = weddingData

  return (
    <section className="px-4 py-20">
      <div className="text-center">
        <h2 className="font-marathi text-3xl font-bold text-primary sm:text-4xl">कुटुंब परिचय</h2>
        <p className="mt-2 text-sm uppercase tracking-[0.3em] text-muted-foreground">Family Introduction</p>
        <Ornament className="mt-5" />
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        <FamilyCard
          title={`${groom.marathi} यांचे कुटुंब`}
          subtitle={`${groom.name}'s Family`}
          members={[
            { role: "आजोबा | Grandfather", name: groomFamily.grandfather },
            { role: "वडील | Father", name: groomFamily.father },
            { role: "आई | Mother", name: groomFamily.mother },
          ]}
        />
        <FamilyCard
          title={`${bride.marathi} यांचे कुटुंब`}
          subtitle={`${bride.name}'s Family`}
          members={[
            { role: "आजोबा | Grandfather", name: brideFamily.grandfather },
            { role: "वडील | Father", name: brideFamily.father },
            { role: "आई | Mother", name: brideFamily.mother },
          ]}
        />
      </div>
    </section>
  )
}
