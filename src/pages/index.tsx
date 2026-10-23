import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/HomepageSections/Hero';
import StatBar from '@site/src/components/HomepageSections/StatBar';
import QuickstartSteps from '@site/src/components/HomepageSections/QuickstartSteps';
import FeatureGrid from '@site/src/components/HomepageSections/FeatureGrid';
import ExploreCards from '@site/src/components/HomepageSections/ExploreCards';
import FinalCta from '@site/src/components/HomepageSections/FinalCta';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Vali-Valid"
      description="Schema validation for TypeScript — React, Vue, Svelte, Angular & 6 server frameworks"
    >
      <Hero />
      <main>
        <StatBar />
        <QuickstartSteps />
        <FeatureGrid />
        <ExploreCards />
        <FinalCta />
      </main>
    </Layout>
  );
}
