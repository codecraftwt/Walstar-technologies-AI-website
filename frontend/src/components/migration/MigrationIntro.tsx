import type { ReactNode } from 'react';

export interface MigrationFeatureItem {
  icon: ReactNode;
  label: string;
}

export interface MigrationIntroProps {
  badgeText: string;
  title: ReactNode;
  description: ReactNode;
  features: MigrationFeatureItem[];
  rightSlot?: ReactNode;
}

export function MigrationIntro({
  badgeText,
  title,
  description,
  features,
  rightSlot,
}: MigrationIntroProps) {
  return (
    <section className="bg-[#f3f4f6] px-4 py-4 md:py-10 font-[Poppins,sans-serif]">
      <div className="section-container-80 mx-auto flex flex-col items-center justify-between gap-10 xl:flex-row xl:items-stretch">
        <div className="w-full xl:w-[60%]">
          <p className="section-pill">{badgeText}</p>
          <h1 className="section-heading mt-4 [&_em]:font-['Source_Serif_4',Georgia,serif] [&_em]:font-normal [&_em]:italic [&_em]:text-[#43a3ff]">
            {title}
          </h1>
          <p className="section-desc mt-4">{description}</p>

          <ul className="mt-[30px] grid grid-cols-1 gap-[14px] md:ml-[2px] md:grid-cols-2 md:gap-x-[31px] md:gap-y-[23px]">
            {features.map((feature) => (
              <li
                key={feature.label}
                className="flex items-center gap-5 rounded-[12px] bg-white p-3"
              >
                <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[10px] bg-[#ddeeff] [&_svg]:h-8 [&_svg]:w-8 [&_svg]:fill-none [&_svg]:stroke-black [&_svg]:stroke-[1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]">
                  {feature.icon}
                </span>
                <p className="text-sm leading-[24px] font-medium text-[#04152d] md:text-base">
                  {feature.label}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {rightSlot}
      </div>
    </section>
  );
}
