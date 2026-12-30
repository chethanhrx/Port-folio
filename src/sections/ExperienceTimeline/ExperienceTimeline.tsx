import { Briefcase, GraduationCap, Compass, Layers } from 'lucide-react';
import { MILESTONES, MilestoneItem } from '../../data/experience';
import { EditorialHeadline } from '../../components/EditorialHeadline/EditorialHeadline';

function MilestoneIcon({ category }: { category: MilestoneItem['category'] }) {
  const cls = 'w-4 h-4';
  switch (category) {
    case 'Education':
    case 'Training':
      return <GraduationCap className={cls} />;
    case 'Internship':
      return <Briefcase className={cls} />;
    case 'Venture':
      return <Compass className={cls} />;
    case 'Product Engineering':
      return <Layers className={cls} />;
  }
}

/**
 * Editorial newspaper chronicle timeline covering Chethan's verified academic,
 * internship, training, PactViz founding, and product-engineering milestones.
 */
export function ExperienceTimeline() {
  return (
    <section
      id="milestones"
      data-scroll-reveal
      aria-label="Experience and engineering milestones"
      className="px-4 sm:px-7 lg:px-9 py-8 sm:py-11 border-t border-[#201F1B]/30"
    >
      <div className="pb-5 border-b-2 border-[#201F1B]">
        <EditorialHeadline
          badge="CHRONICLES & MILESTONES"
          title="EVERY GREAT BUILD HAS A BEGINNING."
          subtitle="Verified academic roots, hands-on backend practice, full-stack specialization, and founding PactViz."
        />
      </div>

      <div className="mt-7 relative">
        {/* Vertical Press Rule */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-5 top-2 bottom-2 w-[2px] bg-[#201F1B]/30"
        />

        <div className="space-y-5">
          {MILESTONES.map((item, idx) => (
            <article
              key={item.id}
              className="relative sm:pl-14 group"
            >
              {/* Timeline Marker */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-0 top-5 w-10 h-10 bg-[#EDE4D2] border-2 border-[#201F1B] text-[#762F2C] items-center justify-center shadow-sm group-hover:bg-[#762F2C] group-hover:text-[#F1EBDD] transition-colors"
              >
                <MilestoneIcon category={item.category} />
              </div>

              <div className="p-4 sm:p-5 bg-[#ECE3D0]/65 border border-[#201F1B]/40 hover:border-[#762F2C] transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#201F1B]/20">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#201F1B] text-[#F1EBDD] px-2 py-0.5 text-[10px] font-editorial-mono font-semibold uppercase tracking-widest">
                      0{idx + 1} • {item.stage}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#762F2C]">
                      {item.category}
                    </span>
                  </div>
                  <span className="font-editorial-serif italic font-semibold text-sm text-[#434039]">
                    {item.organization}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display-serif font-black text-xl sm:text-2xl text-[#201F1B]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#201F1B]/90">
                  {item.summary}
                </p>

                <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-[12px] leading-snug text-[#434039] bg-[#F1EBDD]/85 border border-[#201F1B]/20 px-3 py-2"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
