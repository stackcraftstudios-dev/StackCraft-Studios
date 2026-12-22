import { TEAM_MEMBERS } from "./data";
import TeamPortraitPreview from "./TeamPortraitPreview";

export function TeamPortraits() {
  return (
    <div className="mt-10">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-black/20 pb-4">
        <h3 className="text-xl font-medium text-black sm:text-2xl">
          Meet the studio
        </h3>
        <span className="text-xs uppercase tracking-[0.2em] text-black/60">
          Aakif + Hamza
        </span>
      </div>
      <div className="flex flex-wrap gap-5 sm:gap-8">
        {TEAM_MEMBERS.map((member, index) => (
          <TeamPortraitPreview
            key={member.name}
            member={member}
            index={index}
            tone="light"
          />
        ))}
      </div>
    </div>
  );
}

export default TeamPortraits;
