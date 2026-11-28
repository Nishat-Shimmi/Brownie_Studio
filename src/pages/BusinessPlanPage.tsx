import React from 'react';
import { BUSINESS_PLAN_DATA, LAUNCH_CHECKLIST } from '../data/storeData';

export const BusinessPlanPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-12 space-y-14">
      <div className="space-y-3 border-b border-[#98734C]/25 pb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-[#98734C] dark:text-[#C99D6B]">
          Growth Strategy &amp; Operations · Illustrative Model
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Khurma &amp; Co. Business Plan
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
          Practical 18-month roadmap for building Dhaka&apos;s benchmark date-sweetened brownie
          brand—starting lean from a home kitchen and scaling into café wholesale and gifting.
        </p>
      </div>

      {/* Positioning & Target Customers */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Target Customers in Dhaka
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            <li>
              <strong>1. Health-conscious urban households:</strong> Professionals and parents in
              Gulshan, Banani, Dhanmondi, and Uttara cutting refined sugar without settling for dry
              diet snacks.
            </li>
            <li>
              <strong>2. Thoughtful gift buyers:</strong> Host gifts for Eid, birthdays, dinner
              invites, and weddings where craft-paper presentation signals care.
            </li>
            <li>
              <strong>3. Offices &amp; specialty cafés:</strong> Team meeting platters and high-margin
              pastry counter squares requiring zero kitchen prep.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Brand Positioning
          </h2>
          <p className="text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            Instead of clinical &ldquo;sugar-free diet food,&rdquo; Khurma &amp; Co. owns the
            warm middle ground: <strong>boutique artisanal patisserie made with whole dates</strong>.
            Four disciplined flavours keep inventory fresh, margins protected, and kitchen prep
            repeatable.
          </p>
          <p className="text-xs text-[#98734C] dark:text-[#C99D6B] pt-1">
            Core Wedge: Medjool &amp; Khalas dates deliver natural caramel fudge texture that
            beats refined-sugar brownies on depth of flavour.
          </p>
        </div>
      </section>

      {/* Unit Economics Table */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Unit Economics (6-Piece Signature Box)
          </h2>
          <p className="text-xs font-medium text-[#98734C] dark:text-[#C99D6B]">
            Illustrative assumptions only — {BUSINESS_PLAN_DATA.unitEconomicsNote}
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#98734C]/25 bg-[#E8D6B9]/35 dark:bg-[#241A17]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#98734C]/25 bg-[#E8D6B9]/75 dark:bg-[#2F211C] text-[#4A2922] dark:text-[#E8D6B9]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Cost / Margin Line (Illustrative)</th>
                <th className="px-5 py-3.5 font-semibold text-right">Amount (BDT)</th>
                <th className="px-5 py-3.5 font-semibold text-right">% of ৳2,280 Box</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#98734C]/20">
              {BUSINESS_PLAN_DATA.unitEconomics.map((row) => (
                <tr
                  key={row.item}
                  className={
                    row.isHighlight
                      ? 'bg-[#4A2922] text-[#F8F3E9] dark:bg-[#C99D6B] dark:text-[#17110E] font-bold'
                      : row.isTotal
                      ? 'bg-[#E8D6B9]/65 dark:bg-[#2C201C] font-semibold'
                      : 'text-[#241A17]/85 dark:text-[#F3ECE1]/85'
                  }
                >
                  <td className="px-5 py-3">{row.item}</td>
                  <td className="px-5 py-3 text-right tabular-nums">
                    ৳{row.amount.toLocaleString('en-US')}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{row.share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3-Phase Roadmap */}
      <section className="space-y-5">
        <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          3-Phase Growth Roadmap (18 Months)
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BUSINESS_PLAN_DATA.roadmap.map((stage) => (
            <article
              key={stage.phase}
              className="rounded-lg bg-[#E8D6B9]/45 dark:bg-[#241A17] border border-[#98734C]/25 p-6 space-y-3"
            >
              <p className="text-xs font-semibold text-[#98734C] dark:text-[#C99D6B]">
                {stage.phase}
              </p>
              <h3 className="font-serif text-xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
                {stage.title}
              </h3>
              <ul className="space-y-2 text-sm text-[#241A17]/85 dark:text-[#F3ECE1]/80">
                {stage.bullets.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Marketing Channels & KPIs */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Marketing Channels
          </h2>
          <div className="space-y-3">
            {BUSINESS_PLAN_DATA.channels.map((ch) => (
              <div
                key={ch.channel}
                className="rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/20 p-4 space-y-1"
              >
                <h3 className="font-semibold text-sm text-[#4A2922] dark:text-[#E8D6B9]">
                  {ch.channel}
                </h3>
                <p className="text-xs leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                  {ch.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Key Performance Indicators (Illustrative Targets)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-[#98734C]/25 bg-[#E8D6B9]/35 dark:bg-[#241A17]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#98734C]/25 bg-[#E8D6B9]/75 dark:bg-[#2F211C] text-[#4A2922] dark:text-[#E8D6B9]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Metric</th>
                  <th className="px-4 py-3 font-semibold text-right">Month 3</th>
                  <th className="px-4 py-3 font-semibold text-right">Month 9</th>
                  <th className="px-4 py-3 font-semibold text-right">Month 18</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#98734C]/20 text-[#241A17]/85 dark:text-[#F3ECE1]/85">
                {BUSINESS_PLAN_DATA.kpis.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-4 py-3 font-medium">{row.metric}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{row.m3}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{row.m9}</td>
                    <td className="px-4 py-3 text-right tabular-nums font-semibold">{row.m18}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Risks & Responses */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
          Operational Risks &amp; Responses
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BUSINESS_PLAN_DATA.risks.map((r) => (
            <div
              key={r.risk}
              className="rounded-lg bg-[#E8D6B9]/40 dark:bg-[#241A17] border border-[#98734C]/25 p-5 space-y-2"
            >
              <h3 className="font-serif text-base font-bold text-[#4A2922] dark:text-[#E8D6B9]">
                {r.risk}
              </h3>
              <p className="text-xs leading-relaxed text-[#241A17]/80 dark:text-[#F3ECE1]/80">
                {r.response}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pre-Launch Replacement Checklist & Deployment Guide */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 border-t border-[#98734C]/25 pt-12">
        <div className="lg:col-span-6 rounded-lg bg-[#E8D6B9]/55 dark:bg-[#241A17] border border-[#98734C]/30 p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Pre-Launch Checklist (Replace Before Going Live)
          </h2>
          <ol className="space-y-2 text-sm text-[#241A17]/85 dark:text-[#F3ECE1]/85 list-decimal pl-5">
            {LAUNCH_CHECKLIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 rounded-lg bg-[#E8D6B9]/55 dark:bg-[#241A17] border border-[#98734C]/30 p-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-[#4A2922] dark:text-[#F3ECE1]">
            Deployment &amp; Custom Domain Notes
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#241A17]/85 dark:text-[#F3ECE1]/85">
            <li>
              <strong>Vercel or Netlify (Recommended):</strong> Push the project to GitHub, connect
              to Vercel or Netlify, set build command <code className="font-mono text-xs">npm run build</code>{' '}
              and publish directory <code className="font-mono text-xs">dist</code>. Both serve
              fast HTTPS globally with free SSL.
            </li>
            <li>
              <strong>Connecting a Domain (.com / .com.bd):</strong> In Vercel/Netlify Domain
              Settings, add <code className="font-mono text-xs">khurmaandco.com</code> and point
              your registrar&apos;s A record to the host IP and <code className="font-mono text-xs">www</code>{' '}
              CNAME to the host URL.
            </li>
            <li>
              <strong>Shopify Alternative:</strong> If you later need automated bKash/SSLCommerz
              card gateways and inventory SKUs, migrate the product catalog into Shopify and keep
              the WhatsApp gift-box flow as a custom landing template.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
