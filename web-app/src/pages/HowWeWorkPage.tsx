import React from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Cpu, 
  ShieldCheck, 
  Clock, 
  FileSpreadsheet, 
  FileText, 
  Ship, 
  ArrowRight,
  Search,
  CheckCircle2,
  Lock,
  Layers,
  Building
} from 'lucide-react';

interface HowWeWorkPageProps {
  onNavigateToContact: () => void;
}

export const HowWeWorkPage: React.FC<HowWeWorkPageProps> = ({ onNavigateToContact }) => {
  return (
    <div className="min-h-screen bg-[#f6f9ff] pb-24">
      
      {/* 1. HERO HEADER */}
      <section className="bg-[#003525] text-white py-20 px-4 sm:px-6 lg:px-8 border-b border-[#174d3a]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs uppercase font-bold tracking-widest text-[#dbaa53] block mb-3">
            VERIFIED END-TO-END CORRIDOR
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            From farm gate to European port, <br />
            <span className="text-[#dbaa53] italic font-normal">checked at every step.</span>
          </h1>
          <p className="text-base sm:text-lg text-emerald-100 font-light max-w-3xl mx-auto leading-relaxed mb-8">
            Invictus-Core verifies suppliers, validates lab results against EU rules before cargo ships, and tracks every deadline until your container is released.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={onNavigateToContact}
              className="px-7 py-3.5 bg-[#dbaa53] hover:bg-[#c99a45] text-[#00281c] font-semibold text-sm rounded-md shadow-lg transition-all"
            >
              Request a Walkthrough
            </button>
          </div>
        </div>
      </section>


      {/* 2. THE 5-STEP CORE PROCESS (Verify -> Test -> Check -> Ship -> Prove) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white rounded-xl shadow-xl border border-[#c8dcf0] p-8 lg:p-12">
          
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-1">
              THE 5-STEP PROTOCOL
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#081d2c]">
              How Every Shipment Moves Through Invictus-Core
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            
            {/* Step 1: Verify */}
            <div className="p-5 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] relative flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#174d3a] text-[#dbaa53] font-serif font-bold flex items-center justify-center text-sm mb-4">
                  01
                </div>
                <h3 className="font-serif font-bold text-base text-[#081d2c] mb-2">Verify</h3>
                <p className="text-xs text-[#404944] leading-relaxed">
                  We confirm Indian exporters and customs agents against official registries, including <strong>APEDA</strong>, <strong>Spices Board India</strong>, and <strong>ICEGATE</strong>.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-[10px] text-[#206a4f] font-semibold uppercase">
                Registry Verification
              </div>
            </div>

            {/* Step 2: Test */}
            <div className="p-5 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] relative flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#174d3a] text-[#dbaa53] font-serif font-bold flex items-center justify-center text-sm mb-4">
                  02
                </div>
                <h3 className="font-serif font-bold text-base text-[#081d2c] mb-2">Test</h3>
                <p className="text-xs text-[#404944] leading-relaxed">
                  Every lot must carry an independent Certificate of Analysis from an accredited laboratory such as <strong>Eurofins</strong> or <strong>SGS</strong> before it moves.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-[10px] text-[#206a4f] font-semibold uppercase">
                Independent COA
              </div>
            </div>

            {/* Step 3: Check */}
            <div className="p-5 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] relative flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#174d3a] text-[#dbaa53] font-serif font-bold flex items-center justify-center text-sm mb-4">
                  03
                </div>
                <h3 className="font-serif font-bold text-base text-[#081d2c] mb-2">Check</h3>
                <p className="text-xs text-[#404944] leading-relaxed">
                  Our platform reads the certificate and compares each value with <strong>EU Maximum Residue Limits (MRL)</strong> and <strong>European Spice Association (ESA)</strong> quality minima.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-[10px] text-[#206a4f] font-semibold uppercase">
                Rule-Based Automation
              </div>
            </div>

            {/* Step 4: Ship */}
            <div className="p-5 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] relative flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#174d3a] text-[#dbaa53] font-serif font-bold flex items-center justify-center text-sm mb-4">
                  04
                </div>
                <h3 className="font-serif font-bold text-base text-[#081d2c] mb-2">Ship</h3>
                <p className="text-xs text-[#404944] leading-relaxed">
                  Cleared lots proceed. We track the letter of credit, port clearance and container status through to release in Europe (Rotterdam / Antwerp).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-[10px] text-[#206a4f] font-semibold uppercase">
                Port-to-Port Tracking
              </div>
            </div>

            {/* Step 5: Prove */}
            <div className="p-5 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] relative flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-[#174d3a] text-[#dbaa53] font-serif font-bold flex items-center justify-center text-sm mb-4">
                  05
                </div>
                <h3 className="font-serif font-bold text-base text-[#081d2c] mb-2">Prove</h3>
                <p className="text-xs text-[#404944] leading-relaxed">
                  You receive a <strong>Compliance Scorecard</strong>: a complete, time-stamped record of every test, seal and customs event.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 text-[10px] text-[#206a4f] font-semibold uppercase">
                Tamper-Proof Audit
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 3. WHAT WE AUTOMATE SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-1">
            AUTOMATION ENGINE
          </span>
          <h2 className="text-3xl font-serif font-bold text-[#081d2c] mb-3">
            Less manual checking. Fewer costly mistakes.
          </h2>
          <p className="text-sm text-[#404944] leading-relaxed">
            Spreadsheets, scanned PDFs and email chains are where border rejections begin. We replace them with automated, auditable checks.
          </p>
        </div>

        {/* Structured Table */}
        <div className="bg-white rounded-xl border border-[#c8dcf0] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#e1f0ff] border-b border-[#c8dcf0] text-[#003525] text-xs uppercase tracking-wider font-semibold">
                  <th className="py-4 px-6">What We Automate</th>
                  <th className="py-4 px-6">What It Means For You</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-[#081d2c]">
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#206a4f]" /> Lab certificate reading
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    Results are extracted from Eurofins and SGS reports in seconds, not hours.
                  </td>
                </tr>
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#206a4f]" /> EU and ESA limit checks
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    Every value is tested against fixed, published rules, so decisions are consistent.
                  </td>
                </tr>
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#206a4f]" /> Duplicate detection
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    The same certificate can never trigger a shipment workflow twice.
                  </td>
                </tr>
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <Search className="w-4 h-4 text-[#206a4f]" /> Human review flags
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    Results close to a limit are sent to a person before anything moves.
                  </td>
                </tr>
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#206a4f]" /> Deadline alerts
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    Warnings at 72, 48 and 24 hours before letter of credit or clearance deadlines.
                  </td>
                </tr>
                <tr className="hover:bg-[#f6f9ff] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#206a4f]" /> Audit trail
                  </td>
                  <td className="py-4 px-6 text-[#404944]">
                    Every decision is stamped with the time and the rule version applied.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </section>


      {/* 4. COMPLIANCE CHECK (Pass / Review / Fail) */}
      <section className="py-16 bg-[#e1f0ff]/40 border-y border-[#c8dcf0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-1">
              RULE GOVERNANCE
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#081d2c] mb-3">
              Clear rules. Clear decisions.
            </h2>
            <p className="text-sm text-[#404944] leading-relaxed">
              Each lab report is checked against EU limits and ESA quality minima, and returns one of three outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            
            {/* PASS */}
            <div className="bg-white p-6 rounded-xl border border-emerald-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-500"></div>
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-3">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>OUTCOME: PASS</span>
              </div>
              <p className="text-xs text-[#081d2c] font-semibold mb-2">
                All values meet EU and ESA requirements.
              </p>
              <p className="text-xs text-gray-600 mb-4">
                What happens next: <span className="font-semibold text-emerald-800">The lot moves forward to shipment immediately.</span>
              </p>
              <div className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                Status: Auto-Cleared for Container Stuffing
              </div>
            </div>

            {/* REVIEW */}
            <div className="bg-white p-6 rounded-xl border border-amber-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-500"></div>
              <div className="flex items-center gap-2 text-amber-700 font-bold text-sm mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>OUTCOME: REVIEW</span>
              </div>
              <p className="text-xs text-[#081d2c] font-semibold mb-2">
                One or more values are close to a limit.
              </p>
              <p className="text-xs text-gray-600 mb-4">
                What happens next: <span className="font-semibold text-amber-800">A senior quality manager examines the report before any decision is made.</span>
              </p>
              <div className="text-[11px] font-mono text-amber-700 bg-amber-50 px-2.5 py-1 rounded">
                Status: Quarantined for Human Inspection
              </div>
            </div>

            {/* FAIL */}
            <div className="bg-white p-6 rounded-xl border border-rose-300 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-500"></div>
              <div className="flex items-center gap-2 text-rose-700 font-bold text-sm mb-3">
                <XCircle className="w-5 h-5 text-rose-500" />
                <span>OUTCOME: BLOCKED</span>
              </div>
              <p className="text-xs text-[#081d2c] font-semibold mb-2">
                A limit is exceeded or a contaminant is found.
              </p>
              <p className="text-xs text-gray-600 mb-4">
                What happens next: <span className="font-semibold text-rose-800">The lot is stopped and the supplier is formally notified.</span>
              </p>
              <div className="text-[11px] font-mono text-rose-700 bg-rose-50 px-2.5 py-1 rounded">
                Status: Rejection Notice Issued & Blocked
              </div>
            </div>

          </div>

          {/* Parameters Checked Box */}
          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0] text-xs text-[#404944] space-y-2">
            <p>
              <strong>Parameters checked include:</strong> Curcumin content, moisture, water activity, total and acid-insoluble ash, ethylene oxide (ETO), Sudan dyes, aflatoxins, ochratoxin A, and Salmonella, depending on the commodity.
            </p>
            <p className="text-gray-500">
              Every decision is recorded with a time stamp and the version of the rules used, so any result can be explained and audited later.
            </p>
          </div>

        </div>
      </section>


      {/* 5. CUSTOMS HOUSE AGENTS (CHA) & SHIPMENT TRACKING */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Section 4 of Doc: Customs House Agents */}
          <div className="bg-white p-8 rounded-xl border border-[#c8dcf0] shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-2">
                PORT CLEARANCE INTEGRITY
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#081d2c] mb-2">
                The right agent makes clearance faster.
              </h3>
              <p className="text-xs font-semibold text-gray-500 mb-6">
                A shipment is only as reliable as the partners handling it.
              </p>
              <p className="text-xs text-[#404944] leading-relaxed mb-6">
                We verify licensed Customs House Agents at the main Indian export ports, including <strong>JNPT (Nhava Sheva)</strong>, <strong>Chennai</strong>, and <strong>Tuticorin</strong>, and work with destination customs brokers in <strong>Rotterdam</strong> and <strong>Antwerp</strong>.
              </p>
              <ul className="space-y-3 text-xs text-[#081d2c]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#206a4f] shrink-0 mt-0.5" />
                  <span>Licence and registration checks against official sources (ICEGATE & Customs)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#206a4f] shrink-0 mt-0.5" />
                  <span>Clearance history and port dwell time tracked per agent</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#206a4f] shrink-0 mt-0.5" />
                  <span>Agents with repeated delays or alerts are removed from consideration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#206a4f] shrink-0 mt-0.5" />
                  <span>Each agent is linked to the supplier, lab report, and buyer for that shipment</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Port Coverage: BOM, COK, MAA</span>
              <span className="font-semibold text-[#174d3a]">100% ICEGATE Verified</span>
            </div>
          </div>

          {/* Section 5 of Doc: Shipment Tracking */}
          <div className="bg-white p-8 rounded-xl border border-[#c8dcf0] shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-2">
                PREDICTABLE LOGISTICS
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#081d2c] mb-2">
                No surprises at the port.
              </h3>
              <p className="text-xs font-semibold text-gray-500 mb-6">
                From letter of credit to container release, every critical date is watched for you.
              </p>
              <p className="text-xs text-[#404944] leading-relaxed mb-6">
                Missed deadlines create demurrage charges, quarantine holds and strained relationships. Invictus-Core monitors the milestones that matter and alerts you in time to act.
              </p>
              <div className="space-y-3">
                <div className="p-3 bg-[#f6f9ff] rounded border border-[#c8dcf0] text-xs">
                  <strong className="text-[#081d2c] block">Letter of Credit (LC):</strong>
                  <span className="text-[#404944]">Continuous monitoring of issuance, amendments and expiry cut-offs.</span>
                </div>
                <div className="p-3 bg-[#f6f9ff] rounded border border-[#c8dcf0] text-xs">
                  <strong className="text-[#081d2c] block">Export Clearance:</strong>
                  <span className="text-[#404944]">Let Export Order (LEO) deadlines and vessel cut-offs at Indian ports.</span>
                </div>
                <div className="p-3 bg-[#f6f9ff] rounded border border-[#c8dcf0] text-xs">
                  <strong className="text-[#081d2c] block">Port Dwell:</strong>
                  <span className="text-[#404944]">Automated telemetry alarms for containers waiting longer than expected.</span>
                </div>
                <div className="p-3 bg-[#f6f9ff] rounded border border-[#c8dcf0] text-xs">
                  <strong className="text-[#081d2c] block">Destination Release:</strong>
                  <span className="text-[#404944]">Customs and food-safety clearance in Rotterdam or Antwerp.</span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <span>Alert Thresholds: 72h / 48h / 24h</span>
              <span className="font-semibold text-emerald-700">Demurrage Prevention</span>
            </div>
          </div>

        </div>

      </section>


      {/* 6. COMPLIANCE-AS-A-SERVICE (CaaS) */}
      <section className="py-16 bg-[#003525] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#dbaa53] block mb-2">
              ENTERPRISE SUBSCRIPTION
            </span>
            <h2 className="text-3xl font-serif font-bold text-white mb-3">
              Compliance-as-a-Service (CaaS)
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Run our compliance engine across your entire supplier base. After a successful delivery, extend the same checks to every supplier you work with.
            </p>
          </div>

          {/* CaaS Features Table */}
          <div className="bg-white text-[#081d2c] rounded-xl overflow-hidden shadow-2xl mb-10">
            <div className="p-4 bg-[#174d3a] text-white font-serif font-bold text-sm">
              How CaaS Is Structured
            </div>
            <div className="divide-y divide-gray-100">
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[#003525] sm:w-1/3">Compliance Scorecard</span>
                <span className="text-xs text-[#404944] sm:w-2/3">A complete record for each shipment: lab results, container seal log and customs timestamps.</span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[#003525] sm:w-1/3">Automated lab-gating</span>
                <span className="text-xs text-[#404944] sm:w-2/3">Every supplier certificate is checked against EU and ESA rules before cargo ships.</span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[#003525] sm:w-1/3">Vendor risk scoring</span>
                <span className="text-xs text-[#404944] sm:w-2/3">Suppliers and agents are ranked by pass rate, alert history and port delays.</span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[#003525] sm:w-1/3">Deadline alerts</span>
                <span className="text-xs text-[#404944] sm:w-2/3">Letter of credit and clearance warnings across all active shipments.</span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[#003525] sm:w-1/3">Audit-ready records</span>
                <span className="text-xs text-[#404944] sm:w-2/3">Time-stamped decisions, retained and exportable for audits and customer queries.</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#174d3a] p-6 rounded-xl border border-[#206a4f]">
            <div>
              <span className="text-xs font-mono text-[#dbaa53] uppercase font-bold block">Commercial Model</span>
              <p className="text-xs text-gray-200">
                CaaS is offered as an annual institutional subscription. Details are provided on request.
              </p>
            </div>
            <button
              onClick={onNavigateToContact}
              className="px-6 py-3 bg-[#dbaa53] hover:bg-[#c99a45] text-[#00281c] font-semibold text-xs rounded-md shadow uppercase tracking-wider shrink-0"
            >
              Talk to Our Team
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
