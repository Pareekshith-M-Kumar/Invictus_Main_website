import React from 'react';
import { 
  Award,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data';

interface OurTeamPageProps {
  onNavigateToContact: () => void;
}

export const OurTeamPage: React.FC<OurTeamPageProps> = ({ onNavigateToContact }) => {
  return (
    <div className="min-h-screen bg-[#f6f9ff] pb-24">
      
      {/* 1. HERO HEADER */}
      <section className="bg-[#003525] text-white py-20 px-4 sm:px-6 lg:px-8 border-b border-[#174d3a]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase font-bold tracking-widest text-[#dbaa53] block mb-3">
            EXECUTIVE LEADERSHIP & GOVERNANCE
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Our Trade Leadership & <br />
            <span className="text-[#dbaa53] italic font-normal">Technical Specialists</span>
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 font-light max-w-2xl mx-auto leading-relaxed">
            The multi-disciplinary leadership powering origin procurement, laboratory verification, international trade law, and maritime corridor logistics.
          </p>
        </div>
      </section>

      {/* 2. PARALLEL ALTERNATING TEAM MEMBERS SECTION (Zig-Zag as specifically requested) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="space-y-16">
          {TEAM_MEMBERS.map((member, index) => {
            // Even index (0, 2, 4): Photo Left, Details Right
            // Odd index (1, 3, 5): Photo Right, Details Left
            const isPhotoLeft = index % 2 === 0;

            return (
              <div 
                key={member.id}
                className="bg-white rounded-2xl border border-[#c8dcf0] overflow-hidden shadow-sm hover:shadow-md transition-shadow p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Photo Column */}
                  <div className={`lg:col-span-5 ${isPhotoLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative group overflow-hidden rounded-xl border border-[#c8dcf0] bg-gray-50 shadow-inner">
                      <div className="h-[360px] sm:h-[400px] w-full overflow-hidden">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                      
                      {/* Badge on Photo */}
                      <div className="absolute top-4 left-4 bg-[#081d2c]/90 backdrop-blur-md text-white text-[10px] font-mono uppercase px-3 py-1 rounded">
                        Team Member #{member.id}
                      </div>

                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                        <p className="font-serif font-bold text-lg">{member.name}</p>
                        <p className="text-xs text-[#dbaa53]">{member.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Details Column */}
                  <div className={`lg:col-span-7 ${isPhotoLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#174d3a]"></span>
                      <span className="text-xs font-mono font-semibold text-[#206a4f] uppercase tracking-wider">
                        {member.role}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#081d2c] mb-3">
                      {member.name}
                    </h2>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#e1f0ff] border border-[#c8dcf0] rounded-full text-xs font-semibold text-[#174d3a] mb-6">
                      <Award className="w-3.5 h-3.5 text-[#dbaa53]" />
                      <span>Domain: {member.specialization}</span>
                    </div>

                    <p className="text-sm sm:text-base text-[#404944] leading-relaxed mb-6 font-light">
                      {member.bio}
                    </p>

                    <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="text-xs text-gray-500 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[#206a4f]" />
                        <span>Registered Corporate Member • INVICTUS-CORE</span>
                      </div>

                      <button
                        onClick={onNavigateToContact}
                        className="text-xs font-bold text-[#174d3a] hover:text-[#206a4f] flex items-center gap-1 group"
                      >
                        Schedule Commercial Consultation <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </section>

    </div>
  );
};
