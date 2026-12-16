'use client';

import { FaCode, FaServer, FaChartLine, FaPalette, FaUsers, FaGlobe } from 'react-icons/fa';

const SkillCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="glass-card p-6 animate-fade-in">
    <Icon className="h-8 w-8 mb-4 text-white/80" />
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

export default function About() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-gradient mb-8">About Me</h2>
        <div className="glass-card p-8 mb-8 animate-fade-in">
          <h3 className="text-2xl font-semibold mb-4">Yield Manager at Vend, the Nordic marketplace group</h3>
          <p className="text-gray-300 leading-relaxed mb-6 whitespace-pre-line">
            {`I grow advertising revenue from inventory that already exists. At Vend (formerly Schibsted Marketplaces) I own yield across the Nordic marketplaces FINN, Blocket, Bytbil, Tori, Oikotie, DBA and Bilbasen. That is four countries, web and app, and millions of daily users.

I have worked in ad tech for almost a decade. I started as a front-end developer at Tori building ad slots, and I still write code every day. I helped lead the migration of four markets from Xandr Monetize to one Google Ad Manager and Prebid header bidding stack, and today I work across 1,600+ header bidding placements on 80+ sites.

I am an AI-native engineer. I build AI agents, MCP integrations and internal tools that connect to the ad stack: Google Ad Manager, header bidding data and the data warehouse. Agentic workflows do the analysis a yield team used to do by hand, so I spend my time on the changes that make money.

I am also an employee-elected deputy board member at Vend.`}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <SkillCard
            icon={FaChartLine}
            title="Yield & Pricing"
            description="Floors and pricing rules, SSP roster, header bidding setup and timeouts. Every change tested against a baseline and a control."
          />
          <SkillCard
            icon={FaCode}
            title="Software Development"
            description="Front-end developer by background. I still ship code every day: TypeScript, Node.js, SQL, Cloud Run."
          />
          <SkillCard
            icon={FaUsers}
            title="Cross-Market Work"
            description="Product, commercial and engineering teams in four countries, and mentoring teams on new platforms."
          />
          <SkillCard
            icon={FaServer}
            title="Ad Stack"
            description="Google Ad Manager, Prebid.js, Relevant Yield, Kevel, Adnami, Sourcepoint, AdSense for Search and the SSPs."
          />
          <SkillCard
            icon={FaPalette}
            title="Ad Products"
            description="Placement, format and package decisions with Sales and Product, and new ad formats from prototype to live test."
          />
          <SkillCard
            icon={FaGlobe}
            title="AI Agents in Ads"
            description="AI agents and MCP integrations on top of Google Ad Manager, header bidding data and Snowflake."
          />
        </div>
      </div>
    </section>
  );
} 