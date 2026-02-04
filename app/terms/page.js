"use client";
import Link from "next/link";
import { FaFileContract } from "react-icons/fa";

export default function Terms() {
  return (
    <div className="pt-32 pb-24 bg-bg-main min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-16 border-b border-border-light pb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary text-2xl">
            <FaFileContract />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-text-main mb-4">Terms of Engagement</h1>
          <p className="text-text-muted text-lg">
            Clarity is the foundation of trust. Here is how we work.
          </p>
        </div>
        
        {/* Content Body */}
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-border-light space-y-12">
          
          {/* Section 1 */}
          <section>
            <h3 className="text-2xl font-serif text-text-main mb-6 flex items-center gap-3">
              <span className="text-primary font-sans text-sm font-bold border border-primary px-2 py-1 rounded">01</span> 
              Payment Schedule
            </h3>
            <ul className="space-y-4 border-l-2 border-border-light pl-6 ml-2">
              <PaymentStep label="Booking Amount" value="10%" desc="Non-refundable token to block dates." />
              <PaymentStep label="Design Phase" value="10%" desc="Upon finalization of 3D views and layouts." />
              <PaymentStep label="Material Procurement" value="50%" desc="Before on-site work begins (Purchase of plywood/hardware)." />
              <PaymentStep label="Finishing Stage" value="25%" desc="Before application of laminates, paint, or polish." />
              <PaymentStep label="Handover" value="5%" desc="Upon final cleaning and key handover." />
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h3 className="text-2xl font-serif text-text-main mb-4 flex items-center gap-3">
              <span className="text-primary font-sans text-sm font-bold border border-primary px-2 py-1 rounded">02</span> 
              Timelines & Delays
            </h3>
            <p className="text-text-muted leading-relaxed">
              We commit to a <strong className="text-text-main">45-60 day timeline</strong> for standard 3BHK projects. 
              However, the clock starts only after all designs and materials are finalized. 
              Delays caused by society permissions, client changes mid-project, or force majeure are not covered under our penalty clause.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h3 className="text-2xl font-serif text-text-main mb-4 flex items-center gap-3">
              <span className="text-primary font-sans text-sm font-bold border border-primary px-2 py-1 rounded">03</span> 
              Warranty Policy
            </h3>
            <p className="text-text-muted leading-relaxed mb-4">
              Our <strong className="text-text-main">10-Year Warranty</strong> covers manufacturing defects in:
            </p>
            <ul className="list-disc pl-6 text-text-muted space-y-2 marker:text-primary">
              <li>Hardware (Hettich/Hafele Hinges & Channels).</li>
              <li>Plywood integrity (against borer/termites for BWP grade).</li>
              <li>Laminate peeling or bubbling.</li>
            </ul>
            <p className="text-text-muted text-sm mt-4 italic bg-bg-main p-4 rounded-lg">
              *Physical damage, water damage (unless waterproof material specified), and normal wear-and-tear are excluded.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h3 className="text-2xl font-serif text-text-main mb-4 flex items-center gap-3">
              <span className="text-primary font-sans text-sm font-bold border border-primary px-2 py-1 rounded">04</span> 
              Cancellation
            </h3>
            <p className="text-text-muted leading-relaxed">
              If the project is cancelled after the design phase, the design fee (20% of total) will be retained. 
              Custom furniture (modular kitchens, wardrobes) once sent to production cannot be cancelled, returned, or refunded.
            </p>
          </section>

        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-text-muted mb-4">Have questions about these terms?</p>
          <Link href="/contact" className="text-primary font-bold hover:underline text-lg">
            Contact Support
          </Link>
        </div>

      </div>
    </div>
  );
}

// Sub-component for Payment List
function PaymentStep({ label, value, desc }) {
  return (
    <li className="relative group">
      {/* Dot on the timeline */}
      <div className="absolute -left-[31px] top-1.5 w-4 h-4 bg-white border-2 border-primary rounded-full group-hover:bg-primary transition-colors"></div>
      
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
        <span className="font-bold text-text-main text-lg">{label}</span>
        <span className="font-bold text-primary">{value}</span>
      </div>
      <p className="text-sm text-text-muted">{desc}</p>
    </li>
  );
}